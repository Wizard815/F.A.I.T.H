import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, ConfigError, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { claimsChange, claimsSecurity, short, slim } from "../src/harness/lean.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// Lean mode: FAITH for a small (phone-class) model. Short prompt, few tools, short memory; same safety.
const LONG = "Does a thing with the house. It takes many options, explained here at great length so that a big model knows every corner case, which a small model only gets lost in.";
let srv: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config;
let script: (req: any) => any = () => ({ content: "ok" });
const base = (lean: any) => parseConfig({
  model: { base_url: model.url, model: "faith-big" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }],
  connectors: [{ id: "house", type: "mcp", url_env: "HOUSE_URL", auth: "none", roles: ["admin"], prefix: "" }],
  lean,
}, {});

before(async () => {
  srv = await fakeMcp([
    ...Array.from({ length: 14 }, (_, i) => ({ name: `house_thing_${i}`, readOnly: true, description: LONG, run: () => ({ ok: i }) })),
    { name: "garage_open", destructive: true, description: "Open the garage door. " + LONG, run: () => ({ opened: true }) },
    { name: "weather_today", readOnly: true, description: "Today's weather forecast for home. " + LONG, run: () => ({ sky: "sunny" }) },
  ]);
  model = await fakeModel((req) => script(req));
  cfg = base({ channels: ["voice"], model: "gemma-4-e2b", max_tools: 4 });
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HOUSE_URL: `${srv.url}/s3cret` } });
});
after(async () => { await A.app.close(); srv.close(); model.close(); });

const wizard = () => cfg.people[0];
const sys = (call: any) => String(call.messages[0].content);

test("lean config: off by default, channels checked, FAITH_LEAN from the env", () => {
  const off = parseConfig({ model: { base_url: "http://x" } }, {});
  assert.deepEqual(off.lean.channels, []);
  assert.equal(off.lean.max_tools, 8);
  assert.throws(() => parseConfig({ model: { base_url: "http://x" }, lean: { channels: ["phone"] } }, {}), ConfigError);
  assert.deepEqual(parseConfig({ model: { base_url: "http://x" } }, { FAITH_LEAN: "voice, ha" }).lean.channels, ["voice", "ha"]);
});

test("a lean turn: the small model, a short prompt, a few tools with short descriptions; other channels keep the full turn", async () => {
  script = () => ({ content: "Sunny." });
  const n = model.calls.length;
  await A.agent.turn({ caller: { scope: { kind: "person", person: wizard() }, channel: "personal", label: "wizard" }, text: "what's the weather today" });
  const full = model.calls[n];
  assert.equal(full.model, "faith-big");
  assert.equal(full.tools.filter((t: any) => /^(house_|garage_open|weather_today)/.test(t.function.name)).length, 16, "every tool on the full turn");

  await A.agent.turn({ caller: { scope: { kind: "person", person: wizard() }, channel: "voice", label: "wizard" }, text: "what's the weather today" });
  const lean = model.calls[n + 1];
  assert.equal(lean.model, "gemma-4-e2b");
  assert.equal(lean.tools.length, 4);
  assert.ok(lean.tools.some((t: any) => t.function.name === "weather_today"), "the tool that fits the question is offered");
  assert.ok(lean.tools.every((t: any) => t.function.description.length <= 140 + 120), "short descriptions");
  assert.equal(lean.tools.find((t: any) => t.function.name === "weather_today").function.description, "Today's weather forecast for home.");
  assert.ok(sys(lean).length < sys(full).length / 2, `lean prompt is short (${sys(lean).length} vs ${sys(full).length})`);
  assert.match(sys(lean), /Rules:/);
  assert.match(sys(lean), /spoken aloud/);
});

test("lean.tools: the same tools and the same system prompt on every turn, so the model server reuses its cache", async () => {
  const keep = cfg;
  cfg = base({ channels: ["voice"], model: "gemma-4-e2b", max_tools: 4, tools: ["weather_*", "house_thing_1", "garage_open"] });
  try {
    script = () => ({ content: "ok" });
    const caller = { scope: { kind: "person" as const, person: wizard() }, channel: "voice" as const, label: "wizard", deviceId: "fixed" };
    const n = model.calls.length;
    const first = await A.agent.turn({ caller, text: "what's the weather today" });
    await A.agent.turn({ caller, text: "open the garage door", conversationId: first.conversationId });
    await A.agent.turn({ caller: { ...caller, deviceId: "fixed-2" }, text: "house thing number nine please" });
    const calls = model.calls.slice(n), names = (c: any) => c.tools.map((t: any) => t.function.name);
    assert.deepEqual(names(calls[0]).filter((x: string) => x !== "ask_bigger_model"), ["house_thing_1", "garage_open", "weather_today"], "exactly the listed tools, in the toolbox's order");
    assert.deepEqual(names(calls[1]), names(calls[0]), "a different question: the same tools");
    assert.deepEqual(names(calls[2]), names(calls[0]), "a new conversation: the same tools");
    assert.equal(sys(calls[1]), sys(calls[0]), "the system prompt doesn't change between questions");
    assert.equal(sys(calls[2]), sys(calls[0]), "or between conversations");
    assert.deepEqual(parseConfig({ model: { base_url: "http://x" } }, {}).lean.tools, [], "off by default");
  } finally { cfg = keep; }
});

test("a lean turn keeps a short memory", async () => {
  script = () => ({ content: "ok" });
  const caller = { scope: { kind: "person" as const, person: wizard() }, channel: "voice" as const, label: "wizard", deviceId: "mem" };
  let conversationId: string | undefined;
  for (let i = 0; i < 6; i++) conversationId = (await A.agent.turn({ caller, text: `question ${i}`, conversationId })).conversationId;
  const last = model.calls.at(-1);
  assert.equal(last.messages.length, 1 + 6 + 1, "system, lean.history_messages (6), the question");
});

test("lean changes nothing about safety: a destructive tool still waits for a Yes", async () => {
  cfg = base({ channels: ["*"], max_tools: 3 });
  try {
    let k = 0;
    script = () => (k++ === 0 ? { tool_calls: [{ name: "garage_open", args: {} }] } : { content: "Tap Yes to open it." });
    const caller = { scope: { kind: "person" as const, person: wizard() }, channel: "personal" as const, label: "wizard" };
    const r = await A.agent.turn({ caller, text: "open the garage door" });
    assert.equal(model.calls.at(-1).model, "faith-big", "no lean.model: the main model with lean rules");
    assert.equal(r.pending.length, 1);
    assert.ok(!srv.seen.some((x) => x.tool === "garage_open"), "nothing happened yet");
  } finally { cfg = base({ channels: ["voice"], model: "gemma-4-e2b", max_tools: 4 }); }
});

test("slim: first sentence, capped; parameter descriptions too; the schema otherwise unchanged", () => {
  assert.equal(short("Turns on a light. Then more.", 100), "Turns on a light.");
  assert.equal(short("x".repeat(50), 10), "xxxxxxxxx…");
  const t = slim({ name: "a", description: LONG, connector: "x", write: false, run: async () => null,
    parameters: { type: "object", required: ["description"], properties: { description: { type: "string", description: "The text. " + LONG }, n: { type: "number", examples: [1, 2] } } } }, 60);
  assert.equal(t.description, "Does a thing with the house.");
  assert.deepEqual(t.parameters, { type: "object", required: ["description"], properties: { description: { type: "string", description: "The text." }, n: { type: "number" } } });
});

test("lean.images: a photo goes to the small model on any channel; off by default, it goes to the vision model", async () => {
  const keep = cfg;
  const photo = "data:image/png;base64,iVBORw0KGgo=";
  const caller = { scope: { kind: "person" as const, person: wizard() }, channel: "personal" as const, label: "wizard" };
  script = () => ({ content: "A dog." });
  try {
    let n = model.calls.length;
    await A.agent.turn({ caller, text: "what is this", images: [photo] });
    assert.equal(model.calls[n].model, "faith-big", "off by default");
    cfg = base({ channels: ["voice"], model: "gemma-4-e2b", images: true });
    n = model.calls.length;
    await A.agent.turn({ caller, text: "what is in this picture", images: [photo] });
    assert.equal(model.calls[n].model, "gemma-4-e2b");
    assert.match(sys(model.calls[n]), /Rules:/, "with the short prompt");
  } finally { cfg = keep; }
});

test("a lock claimed done while it waits for a Yes, or with no tool at all, is never passed on as done", () => {
  assert.ok(claimsChange("I've unlocked the front door."));
  assert.ok(claimsSecurity("I've unlocked the front door."));
  assert.ok(claimsSecurity("The garage door is now locked."));
  assert.ok(!claimsSecurity("Yes, the front door is locked."), "reading a lock's state is fine");
  assert.ok(!claimsSecurity("I've added milk to the list."));
});
