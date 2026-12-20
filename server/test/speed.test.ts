import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { parseConfig, ConfigError, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { clockLine, dayLine, systemPrompt } from "../src/harness/prompt.js";
import { leanPrompt } from "../src/harness/lean.js";
import { runLoop } from "../src/harness/llm.js";
import { fakeModel } from "./fakes.js";

// Faster answers: the prompt stays the same between questions (so llama-server reuses its
// prompt cache), thinking can be switched off, and each turn logs where its time went.
let model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config;
const timed: any[] = [];
before(async () => {
  model = await fakeModel(() => ({ content: "Milk and eggs." }));
  cfg = parseConfig({ model: { base_url: model.url, model: "faith" }, people: [{ id: "wizard", name: "Wizard", role: "admin" }] }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  A.agent.timed = (t) => timed.push(t);
});
after(async () => { await A.app.close(); model.close(); });

const wizard = () => cfg.people[0];

test("the system prompt carries the day, not the minute; the clock goes on the newest message", () => {
  const c = { scope: { kind: "household" as const }, channel: "ha" as const, label: "kiosk" };
  const at = (h: number, m: number) => new Date(Date.UTC(2026, 11, 20, h, m));
  assert.equal(systemPrompt(cfg, c, "", { now: at(17, 18) }), systemPrompt(cfg, c, "", { now: at(17, 59) }), "same prompt all day: the model server's cache holds");
  assert.equal(leanPrompt(cfg, c, { now: at(9, 0) }), leanPrompt(cfg, c, { now: at(21, 30) }), "the lean prompt too");
  assert.notEqual(systemPrompt(cfg, c, "", { now: at(17, 18) }), systemPrompt(cfg, c, "", { now: at(17, 18 + 24 * 60) }), "a new day is a new prompt");
  assert.match(dayLine(at(17, 18), "UTC"), /Sunday, 20 December 2026 \(UTC\); today is 2026-12-20/);
  assert.equal(clockLine(at(17, 18), "UTC"), "[It's 17:18 on Sunday, 20 December 2026.]");
});

test("a turn sends the clock with the question, keeps it out of the history, and logs its timing", async () => {
  const n = model.calls.length;
  const caller = { scope: { kind: "person" as const, person: wizard() }, channel: "personal" as const, label: "wizard" };
  const r = await A.agent.turn({ caller, text: "anything in groceries?" });
  await A.agent.turn({ caller, conversationId: r.conversationId, text: "and for dinner?" });
  const [first, second] = model.calls.slice(n);
  assert.match(first.clock, /^\[It's \d\d:\d\d on /, "the clock went with the question");
  assert.equal(first.messages.at(-1).content, "anything in groceries?");
  assert.equal(second.messages[0].content, first.messages[0].content, "the same system prompt for the follow-up");
  assert.deepEqual(second.messages.slice(1, 3).map((m: any) => m.content), ["anything in groceries?", "Milk and eggs."], "the history has no clock lines");
  assert.equal(first.chat_template_kwargs, undefined, "thinking is left to the model server unless set");
  const t = timed.at(-1);
  assert.equal(t.caller, "wizard");
  assert.equal(t.rounds.length, 1);
  assert.ok(t.total_ms >= t.setup_ms && t.prompt_chars > 100);
});

test("model.thinking: off asks the model to answer without thinking first; bad values say what to write", async () => {
  assert.equal(parseConfig({ model: { base_url: "http://x", thinking: "off" } }, {}).model.thinking, false);
  assert.equal(parseConfig({ model: { base_url: "http://x", thinking: false } }, {}).model.thinking, false);
  assert.equal(parseConfig({ model: { base_url: "http://x", thinking: "on" } }, {}).model.thinking, true);
  assert.equal(parseConfig({ model: { base_url: "http://x" } }, {}).model.thinking, undefined);
  assert.throws(() => parseConfig({ model: { base_url: "http://x", thinking: "sometimes" } }, {}), (e: any) => e instanceof ConfigError && /on or off/.test(e.message));
  const was = cfg;
  cfg = parseConfig({ model: { base_url: model.url, model: "faith", thinking: "off" }, people: [{ id: "wizard", name: "Wizard", role: "admin" }] }, {});
  try {
    const n = model.calls.length;
    await A.agent.turn({ caller: { scope: { kind: "household" }, channel: "ha", label: "kiosk" }, text: "what time is it" });
    assert.deepEqual(model.calls[n].chat_template_kwargs, { enable_thinking: false });
  } finally { cfg = was; }
});

test("llama-server's timings are read from the stream: cached and new prompt tokens per call", async () => {
  const s = createServer((req, res) => {
    req.resume();
    res.setHeader("content-type", "text/event-stream");
    res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: "Hi." } }] })}\n\n`);
    res.write(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: "stop" }], timings: { cache_n: 5200, prompt_n: 40, prompt_ms: 120.4, predicted_n: 3, predicted_ms: 60.2 } })}\n\n`);
    res.end("data: [DONE]\n\n");
  });
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  try {
    const out = await runLoop({ baseUrl: `http://127.0.0.1:${(s.address() as AddressInfo).port}/v1`, model: "faith", messages: [{ role: "user", content: "hi" }], tools: [], maxRounds: 1 });
    assert.equal(out.text, "Hi.");
    assert.deepEqual({ ...out.timings[0], ms: 0 }, { ms: 0, cached: 5200, prompt: 40, prompt_ms: 120, wrote: 3, write_ms: 60 });
  } finally { s.close(); }
});
