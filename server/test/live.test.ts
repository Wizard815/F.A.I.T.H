import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import WebSocket from "ws";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { Ear } from "../src/live/hearing.js";
import { LiveSession, type Decision, type LiveDeps, type ToDevice } from "../src/live/session.js";
import { isEcho, meant, Sentences, unfinished } from "../src/live/words.js";
import { fakeHa, fakeModel } from "./fakes.js";

const tone = (ms: number, level = 0.3) => { const b = Buffer.alloc(ms * 32); for (let i = 0; i < b.length / 2; i++) b.writeInt16LE(Math.round(level * 32767 * Math.sin(i / 3)), i * 2); return b; };
const quiet = (ms: number) => Buffer.alloc(ms * 32);
const until = async (ok: () => unknown, what: string) => { for (let i = 0; i < 400; i++) { if (ok()) return; await new Promise((r) => setTimeout(r, 5)); } throw new Error(`never: ${what}`); };

test("hearing: speech starts, ends after the quiet, and a click is nothing", () => {
  const ear = new Ear();
  assert.deepEqual(ear.feed(quiet(600), 900), []);
  assert.deepEqual(ear.feed(Buffer.concat([tone(90), quiet(600)]), 900).map((e) => e.type), ["blip"]);
  const said = ear.feed(Buffer.concat([tone(900), quiet(960)]), 900).map((e) => e.type);
  assert.equal(said[0], "start"); assert.equal(said.at(-1), "end");
});

test("what was meant by talking over her", () => {
  for (const [q, m] of [["uh-huh", "backchannel"], ["Yeah, okay.", "backchannel"], ["Stop.", "stop"], ["okay never mind", "stop"], ["stop the music", "question"], ["that's all, thanks", "bye"], ["hold on a second", "wait"],
    ["go ahead", "go_on"], ["No, I said Friday.", "correction"], ["actually make it seven", "correction"], ["and add eggs", "addition"], ["what's the weather", "question"], ["", "backchannel"]] as const) assert.equal(meant(q), m, q);
  const said = "Tomorrow will be sunny with a high of forty one degrees.";
  assert.equal(isEcho("sunny with a high of forty", said), true);
  assert.equal(meant("a high of 41 degrees", "a high of 41 degrees."), "echo");
  assert.equal(isEcho("will it rain tomorrow", said), false);
  assert.equal(meant("when is the dentist", "The second thing is the dentist at nine."), "question");
  assert.equal(unfinished("Can you add milk and"), true); assert.equal(unfinished("Add milk."), false);
});

test("sentences come out one at a time, whole", () => {
  const out: string[] = [], s = new Sentences((x) => out.push(x));
  for (const c of "It's 3.5 miles to Dr. Smith's office today. Want directions? Yes") s.add(c);
  s.end();
  assert.deepEqual(out, ["It's 3.5 miles to Dr. Smith's office today.", "Want directions?", "Yes"]);
});

// ---- the conversation itself, with everything outside it faked
function live(o: { answers?: Record<string, string>; decide?: Decision; slow?: Promise<void> } = {}) {
  const sent: ToDevice[] = [], asked: { text: string; note?: string }[] = [], cut: { text: string; heard: string; saved: boolean }[] = [];
  let next = "";
  const deps: LiveDeps = {
    send: (m) => sent.push(m), transcribe: async () => next, voice: async (t) => ({ audio: Buffer.from(t), mime: "audio/mpeg" }),
    answer: async ({ text, note, onText, signal }) => { asked.push({ text, note }); if (o.slow && asked.length === 1) await Promise.race([o.slow, new Promise((_, no) => signal.addEventListener("abort", () => no(new Error("stopped"))))]); onText(o.answers?.[text] ?? `Answer to ${text} goes here.`); },
    cutOff: (c) => { cut.push(c); }, ...(o.decide ? { decide: async () => o.decide! } : {}),
  };
  const session = new LiveSession(deps, { quietS: 600 });
  const say = async (words: string, ms = 600) => { next = words; const n = sent.filter((m) => m.type === "heard").length; session.audio(Buffer.concat([tone(ms), quiet(960)])); await until(() => !words || sent.filter((m) => m.type === "heard").length > n, `heard ${words}`); await new Promise((r) => setTimeout(r, 20)); };
  const says = () => sent.filter((m) => m.type === "say") as Extract<ToDevice, { type: "say" }>[];
  const types = () => sent.map((m) => m.type);
  return { session, sent, asked, cut, say, says, types };
}
const LONG = "The first thing is the trash goes out. The second thing is the dentist at nine. The third thing is rain after lunch. The last thing is your package.";

test("uh-huh while she talks: she carries on", async () => {
  const t = live({ answers: { "what's today": LONG } });
  await t.say("what's today");
  await until(() => t.says().length === 4, "four sentences");
  t.session.from({ type: "playing", reply: 1, seq: 0 });
  await t.say("uh-huh");
  assert.ok(t.types().includes("duck") && t.types().includes("unduck"));
  assert.ok(!t.types().includes("hush"));
  assert.equal(t.asked.length, 1);
  t.session.close();
});

test("stop: she stops, and only what was heard is remembered", async () => {
  const t = live({ answers: { "what's today": LONG } });
  await t.say("what's today");
  await until(() => t.says().length === 4, "four sentences");
  t.session.from({ type: "playing", reply: 1, seq: 0 }); t.session.from({ type: "played", reply: 1, seq: 0 }); t.session.from({ type: "playing", reply: 1, seq: 1 });
  await t.say("stop");
  assert.ok(t.types().includes("hush"));
  await until(() => t.cut.length === 1, "trimmed");
  assert.deepEqual(t.cut[0], { text: "what's today", heard: "The first thing is the trash goes out. The second thing is the dentist at nine. …", saved: true });
  t.session.close();
});

test("a question while she talks: finish the sentence then answer, or finish it all first", async () => {
  const fold = live({ answers: { "what's today": LONG }, decide: "fold" });
  await fold.say("what's today");
  await until(() => fold.says().length === 4, "four sentences");
  fold.session.from({ type: "playing", reply: 1, seq: 0 });
  await fold.say("when is the dentist");
  assert.deepEqual(fold.sent.find((m) => m.type === "drop_after"), { type: "drop_after", reply: 1, seq: 0 });
  await until(() => fold.asked.length === 2, "second answer");
  assert.match(fold.asked[1].note!, /cut in/);
  assert.equal(fold.cut[0].heard, "The first thing is the trash goes out.", "trimmed before the next answer is asked for");
  fold.session.close();

  const fin = live({ answers: { "what's today": LONG }, decide: "finish" });
  await fin.say("what's today");
  await until(() => fin.says().length === 4, "four sentences");
  fin.session.from({ type: "playing", reply: 1, seq: 0 });
  await fin.say("when is the dentist");
  assert.equal(fin.asked.length, 1, "waits its turn");
  assert.ok(!fin.types().includes("hush"));
  for (let seq = 0; seq < 4; seq++) { fin.session.from({ type: "playing", reply: 1, seq }); fin.session.from({ type: "played", reply: 1, seq }); }
  await until(() => fin.asked.length === 2, "then answers");
  assert.equal(fin.cut.length, 0);
  fin.session.close();
});

test("a correction stops her at once; more words before she starts are answered together", async () => {
  const t = live({ answers: { "remind me monday": LONG } });
  await t.say("remind me monday");
  await until(() => t.says().length === 4, "four sentences");
  t.session.from({ type: "playing", reply: 1, seq: 0 });
  await t.say("no, I said Friday");
  assert.ok(t.types().includes("hush"));
  await until(() => t.asked.length === 2, "redo");
  t.session.close();

  const early = live({ slow: new Promise(() => {}) });
  await early.say("add milk");
  await early.say("and eggs too please");
  await until(() => early.asked.length === 2 && early.says().length > 0, "one answer for both");
  assert.match(early.asked[1].note!, /"add milk"/);
  assert.deepEqual(early.cut, [{ text: "add milk", heard: "", saved: false }]);
  early.session.close();
});

test("her own voice heard back doesn't interrupt her, and bye ends it", async () => {
  const t = live({ answers: { "what's today": LONG } });
  await t.say("what's today");
  await until(() => t.says().length === 4, "four sentences");
  t.session.from({ type: "playing", reply: 1, seq: 3 });
  await t.say("the last thing is your package");
  assert.equal((t.sent.filter((m) => m.type === "heard").at(-1) as any).meant, "echo");
  assert.equal(t.asked.length, 1);
  await t.say("that's all, thanks");
  assert.deepEqual(t.sent.at(-1), { type: "end", reason: "bye" });
});

// ---- the whole route, with the fake model and Home Assistant
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, url: string, token: string;
before(async () => {
  ha = await fakeHa({}, {});
  model = await fakeModel(() => ({ content: "Owls can turn their heads very far. They are quiet fliers too." }));
  const cfg = parseConfig({ model: { base_url: model.url, model: "faith-big" }, people: [{ id: "wizard", name: "Wizard", role: "admin", ha_user_id: "u1" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA" }] }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  token = A.auth.addToken("ha", "ha-live");
  url = (await A.app.listen({ port: 0, host: "127.0.0.1" })).replace("http", "ws");
});
after(async () => { await A.app.close(); ha.close(); model.close(); });

test("the live route wants Home Assistant's token", async () => {
  const code = await new Promise<number>((res) => { const ws = new WebSocket(`${url}/api/ha/live`); ws.on("unexpected-response", (_, r) => { res(r.statusCode!); ws.terminate(); }); ws.on("error", () => {}); ws.on("open", () => res(101)); });
  assert.equal(code, 401);
});

test("sound in, sentences out, and the stopped answer is trimmed in the history", async () => {
  const got: any[] = [];
  const ws = new WebSocket(`${url}/api/ha/live?user_id=u1&conversation_id=kiosk`, { headers: { authorization: `Bearer ${token}` } });
  ws.on("message", (d) => got.push(JSON.parse(String(d))));
  await new Promise((r) => ws.on("open", r));
  model.stt.text = "tell me about owls";
  ws.send(Buffer.concat([tone(600), quiet(1200)]));
  await until(() => got.filter((m) => m.type === "say").length === 2, "two sentences");
  assert.match(JSON.stringify(model.calls.at(-1)), /live spoken conversation/);
  ws.send(JSON.stringify({ type: "playing", reply: 1, seq: 0 }));
  ws.send(JSON.stringify({ type: "stop" }));
  await until(() => got.some((m) => m.type === "hush"), "hush");
  const last = () => (A.db.prepare("SELECT content FROM messages ORDER BY id DESC LIMIT 1").get() as any)?.content;
  await until(() => last() === "Owls can turn their heads very far. …", "trimmed");
  ws.close();
});
