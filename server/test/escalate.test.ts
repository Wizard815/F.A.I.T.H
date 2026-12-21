import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { BIGGER } from "../src/harness/agent.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// A small model first, the big one when it's needed (lean.escalate): the tablets' quick questions
// stay quick, and a bigger job still gets the big model. Never twice for a change.
let srv: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config;
let script: (req: any) => any = () => ({ content: "ok" });
const timed: any[] = [];
const conf = (lean: any) => parseConfig({
  model: { base_url: model.url, model: "faith-big" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }],
  connectors: [{ id: "house", type: "mcp", url_env: "HOUSE_URL", auth: "none", roles: ["admin"], prefix: "" }],
  lean,
}, {});

before(async () => {
  srv = await fakeMcp([
    { name: "weather_today", readOnly: true, description: "Today's weather forecast for home.", run: () => ({ sky: "sunny" }) },
    { name: "note_add", description: "Add a note to the fridge.", run: (a) => ({ added: a?.text }) },
  ]);
  model = await fakeModel((req) => script(req));
  cfg = conf({ channels: ["ha"], model: "faith-small" });
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HOUSE_URL: `${srv.url}/s3cret` } });
  A.agent.timed = (t) => timed.push(t);
});
after(async () => { await A.app.close(); srv.close(); model.close(); });

const ha = () => ({ caller: { scope: { kind: "person" as const, person: cfg.people[0] }, channel: "ha" as const, label: "wizard via HA" } });
const names = (call: any) => (call.tools ?? []).map((t: any) => t.function.name);
const lastTool = (req: any) => req.messages.at(-1)?.role === "tool";

test("a quick question: the small model answers, the big one is never asked", async () => {
  script = (req) => (lastTool(req) ? { content: "Sunny today." } : { tool_calls: [{ name: "weather_today", args: {} }] });
  const n = model.calls.length;
  const r = await A.agent.turn({ ...ha(), text: "what's the weather today" });
  const calls = model.calls.slice(n);
  assert.equal(r.text, "Sunny today.");
  assert.ok(calls.every((c) => c.model === "faith-small"));
  assert.ok(names(calls[0]).includes(BIGGER), "the small model can hand it over");
});

test("a bigger job: the small model hands it over and the big model answers with its full turn", async () => {
  script = (req) => req.model === "faith-small"
    ? { tool_calls: [{ name: BIGGER, args: { why: "planning a week" } }] }
    : { content: "Here's the week: tacos, soup, pasta." };
  const n = model.calls.length;
  const r = await A.agent.turn({ ...ha(), text: "plan the week's dinners around what's in the freezer" });
  const calls = model.calls.slice(n);
  assert.deepEqual(calls.map((c) => c.model), ["faith-small", "faith-big"]);
  assert.ok(!names(calls[1]).includes(BIGGER), "the big model doesn't hand it back");
  assert.ok(String(calls[1].messages[0].content).length > String(calls[0].messages[0].content).length, "the big model gets the full prompt");
  assert.equal(r.text, "Here's the week: tacos, soup, pasta.");
  const saved = (await A.agent.history(r.conversationId)).map((m) => m.content);
  assert.deepEqual(saved, ["plan the week's dinners around what's in the freezer", "Here's the week: tacos, soup, pasta."], "the question is kept once");
  assert.equal(timed.at(-2).handed_over, "planning a week", "the log says why");
});

test("after a change the small model can't hand over: nothing is done twice", async () => {
  let k = 0;
  script = (req) => {
    if (req.model !== "faith-small") return { content: "big model" };
    k++;
    if (k === 1) return { tool_calls: [{ name: "note_add", args: { text: "milk" } }] };
    if (k === 2) return { tool_calls: [{ name: BIGGER, args: {} }] };
    return { content: "Added milk." };
  };
  const n = model.calls.length, adds = srv.seen.filter((s) => s.tool === "note_add").length;
  const r = await A.agent.turn({ ...ha(), text: "add milk to the fridge note" });
  assert.equal(r.text, "Added milk.");
  assert.ok(model.calls.slice(n).every((c) => c.model === "faith-small"), "the big model never ran");
  assert.equal(srv.seen.filter((s) => s.tool === "note_add").length, adds + 1, "the note was added once");
  const refused = model.calls.at(-1).messages.find((m: any) => m.role === "tool" && /already started/.test(m.content));
  assert.ok(refused, "the small model was told to finish it itself");
});

test("other channels, escalate off, or no small model: no hand-over tool", async () => {
  script = () => ({ content: "ok" });
  const n = model.calls.length;
  await A.agent.turn({ caller: { scope: { kind: "person", person: cfg.people[0] }, channel: "personal", label: "wizard" }, text: "hi" });
  assert.equal(model.calls[n].model, "faith-big");
  assert.ok(!names(model.calls[n]).includes(BIGGER));
  const was = cfg;
  try {
    cfg = conf({ channels: ["ha"], model: "faith-small", escalate: false });
    await A.agent.turn({ ...ha(), text: "hello" });
    assert.ok(!names(model.calls.at(-1)).includes(BIGGER));
    cfg = conf({ channels: ["ha"] });
    await A.agent.turn({ ...ha(), text: "hello again" });
    assert.equal(model.calls.at(-1).model, "faith-big");
    assert.ok(!names(model.calls.at(-1)).includes(BIGGER), "lean rules on the big model: nothing to hand over to");
  } finally { cfg = was; }
});
