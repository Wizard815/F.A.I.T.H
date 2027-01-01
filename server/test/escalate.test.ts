import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { BIGGER } from "../src/harness/agent.js";
import { biggerJob, gaveUp, weekLine, withoutTwins } from "../src/harness/lean.js";
import { words } from "../src/harness/router.js";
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
  const r = await A.agent.turn({ ...ha(), text: "sort out the week's dinners from what's in the freezer" });
  const calls = model.calls.slice(n);
  assert.deepEqual(calls.map((c) => c.model), ["faith-small", "faith-big"]);
  assert.ok(!names(calls[1]).includes(BIGGER), "the big model doesn't hand it back");
  assert.ok(String(calls[1].messages[0].content).length > String(calls[0].messages[0].content).length, "the big model gets the full prompt");
  assert.equal(r.text, "Here's the week: tacos, soup, pasta.");
  const saved = (await A.agent.history(r.conversationId)).map((m) => m.content);
  assert.deepEqual(saved, ["sort out the week's dinners from what's in the freezer", "Here's the week: tacos, soup, pasta."], "the question is kept once");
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

test("a bigger job by its words goes straight to the big model; a change never does", async () => {
  script = () => ({ content: "Friday looks good." });
  const n = model.calls.length;
  const r = await A.agent.turn({ ...ha(), text: "what's the best evening this week for a movie night?" });
  assert.deepEqual(model.calls.slice(n).map((c) => c.model), ["faith-big"]);
  assert.equal(r.text, "Friday looks good.");
  assert.equal(timed.at(-2).handed_over, "a bigger job by its words");
  for (const t of ["help me plan a birthday party", "Plan a trip to the lake", "suggest something for dinner", "write a poem for grandma", "give me my morning update", "Hey Faith, tell me my afternoon update", "catch me up", "what's my daily brief"]) assert.ok(biggerJob(t), t);
  for (const t of ["add plan a party to my tasks", "what's on the meal plan tonight", "what's the plan today", "turn on the best lamp", "what's on the grocery list", "remind me to write a letter", "what temp is it outside", "add morning update to my tasks", "remind me to catch me up on email"]) assert.ok(!biggerJob(t), t);
});

test("the small model gives up: the person sees only the big model's answer", async () => {
  script = (req) => (req.model === "faith-small" ? { content: "I'm sorry, I don't have any information about that. Anything else?" } : { content: "It's 31 degrees." });
  const n = model.calls.length, seen: string[] = [];
  const r = await A.agent.turn({ ...ha(), text: "how chilly is it", onEvent: (e) => { if (e.type === "text") seen.push(e.delta); } });
  assert.deepEqual(model.calls.slice(n).map((c) => c.model), ["faith-small", "faith-big"]);
  assert.equal(r.text, "It's 31 degrees.");
  assert.equal(seen.join(""), "It's 31 degrees.", "the first answer was never shown");
  assert.equal(timed.at(-2).handed_over, "the small model had no answer");
  for (const t of ["You don't have anything on the calendar today.", "Milk and trash bags.", "I didn't find any events, so you're free."]) assert.ok(!gaveUp(t), t);
});

test("giving up after a change stays with the small model: nothing is done twice", async () => {
  script = (req) => (req.model !== "faith-small" ? { content: "big model" } : lastTool(req) ? { content: "I can't find a note called that. It's added anyway." } : { tool_calls: [{ name: "note_add", args: { text: "eggs" } }] });
  const n = model.calls.length, seen: string[] = [];
  const r = await A.agent.turn({ ...ha(), text: "add eggs to the fridge note", onEvent: (e) => { if (e.type === "text") seen.push(e.delta); } });
  assert.ok(model.calls.slice(n).every((c) => c.model === "faith-small"));
  assert.match(r.text, /added anyway/);
  assert.match(seen.join(""), /added anyway/, "and its words still reach the screen");
});

test("a question no tool covers is answered, not refused: both models are told so", async () => {
  script = (req) => (req.model === "faith-small" ? { content: "I can only help with things about the house." } : { content: "Start with one part RumChata to one part chocolate milk." });
  const n = model.calls.length, seen: string[] = [];
  const r = await A.agent.turn({ ...ha(), text: "what is the ratio for rumchata with chocolate milk? 1 parts each?", onEvent: (e) => { if (e.type === "text") seen.push(e.delta); } });
  const asked = model.calls.slice(n);
  assert.deepEqual(asked.map((c) => c.model), ["faith-small", "faith-big"]);
  for (const c of asked) assert.match(String(c.messages[0].content), /from what you know/);
  assert.equal(seen.join(""), r.text, "the refusal was never shown");
  assert.match(r.text, /one part/);
});

test("the small model gets the week's dates, and the weather tool for an outside question", () => {
  const week = weekLine(new Date("2026-12-22T03:00:00Z"), "America/Detroit");
  assert.match(week, /^today Monday 2026-12-21, tomorrow Tuesday 2026-12-22, Wednesday 2026-12-23 \(in 2 days\),/);
  assert.match(week, /Monday 2026-12-28 \(in 7 days\)$/);
  assert.match(weekLine(new Date("2026-12-24T17:42:00Z"), "America/Detroit"), /^today Thursday 2026-12-24 \(Christmas Eve\), tomorrow Friday 2026-12-25 \(Christmas Day\), Saturday 2026-12-26 \(in 2 days\), .*Thursday 2026-12-31 \(in 7 days, New Year's Eve\)$/);
  const t = (name: string, description: string) => ({ name, description, connector: "x", write: false, parameters: {}, run: async () => ({}) });
  const q = "what's the temperature outside";
  assert.ok(words(q, t("board_weather", "The weather outside now and the next days.")) > words(q, t("HassClimateGetTemperature", "Gets the temperature of a thermostat.")));
});

test("out of steps, or a promise instead of an answer: the big model takes it", async () => {
  for (const small of [(req: any) => ({ tool_calls: [{ name: "weather_today", args: { n: req.messages.length } }] }), () => ({ content: "I can check the current list for you." })]) {
    script = (req) => (req.model === "faith-small" ? small(req) : { content: "Milk." });
    const seen: string[] = [];
    const r = await A.agent.turn({ ...ha(), text: "what's on the list", onEvent: (e) => { if (e.type === "text") seen.push(e.delta); } });
    assert.equal(r.text, "Milk.");
    assert.equal(seen.join("").trim(), "Milk.", "only the real answer was shown");
  }
  // A promise that is kept stays with the small model.
  script = (req) => (lastTool(req) ? { content: "Sunny." } : { content: "Let me check. ", tool_calls: [{ name: "weather_today", args: {} }] });
  const n = model.calls.length;
  assert.match((await A.agent.turn({ ...ha(), text: "sunny out there" })).text, /Sunny\.$/);
  assert.ok(model.calls.slice(n).every((c) => c.model === "faith-small"));
});

test("the small model isn't offered Home Assistant's twin of a tool FAITH has", () => {
  const all = ["calendar_events", "calendar__get_events", "shopping_list", "todo__get_items"].map((name) => ({ name, description: "", connector: "x", write: false, parameters: {}, run: async () => ({}) }));
  assert.deepEqual(withoutTwins(all, "what's on the shopping list").map((t) => t.name), ["calendar_events", "shopping_list"]);
  assert.ok(withoutTwins(all, "what chores are left").some((t) => t.name === "todo__get_items"), "other lists still need it");
  assert.equal(withoutTwins(all.slice(1, 2), "calendar").length, 1, "kept when FAITH has none");
});

test("\"I've added it\" with nothing added is never shown: handed over, or told once when there's no bigger model", async () => {
  let k = 0;
  const seen: string[] = [], ask = () => A.agent.turn({ ...ha(), text: "stick a note about eggs on the fridge", onEvent: (e) => { if (e.type === "text") seen.push(e.delta); } });
  script = (req) => (req.model === "faith-small" ? { content: "I have added eggs to the note." } : { content: "Which note?" });
  assert.equal((await ask()).text, "Which note?");
  assert.equal(seen.splice(0).join("").trim(), "Which note?");
  const was = cfg;
  try {
    cfg = conf({ channels: ["ha"], model: "faith-small", escalate: false });
    script = (req) => (lastTool(req) ? { content: "I've added eggs." } : ++k === 1 ? { content: "I've added eggs to the note." } : { tool_calls: [{ name: "note_add", args: { text: "eggs" } }] });
    const before = srv.seen.filter((s) => s.tool === "note_add").length;
    assert.equal((await ask()).text, "I've added eggs.");
    assert.equal(srv.seen.filter((s) => s.tool === "note_add").length, before + 1, "this time it really was");
    assert.equal(seen.join("").trim(), "I've added eggs.", "said once");
    seen.length = 0;
    script = () => ({ content: "I've added eggs to the note." });
    assert.match((await ask()).text, /nothing has changed/, "still claiming it: the truth instead");
    assert.match(seen.join(""), /^I didn't manage/);
  } finally { cfg = was; }
});

test("out of steps with no bigger model: one last call without tools says what was found", async () => {
  const was = cfg;
  try {
    cfg = conf({ channels: ["ha"], model: "faith-small", escalate: false, max_rounds: 2 });
    script = (req) => (req.tool_choice === "none" ? { content: "Sunny." } : { tool_calls: [{ name: "weather_today", args: { n: req.messages.length } }] });
    assert.equal((await A.agent.turn({ ...ha(), text: "sunny or not" })).text, "Sunny.");
  } finally { cfg = was; }
});
