import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { missingArgs, runLoop, visible } from "../src/harness/llm.js";

// A model server that's busy or swapping models (Argos/llama-swap) gets two more tries.
test("the model answering 503 for a moment is tried again; a lasting error is reported plainly", async () => {
  process.env.FAITH_RETRY_SCALE = "0";
  let n = 0, fails = 1;
  const s = createServer((req, res) => {
    req.resume(); n++;
    if (n <= fails) { res.statusCode = 503; res.setHeader("content-type", "text/html"); return res.end("<html><body><h1>Service Unavailable</h1></body></html>"); }
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: { role: "assistant", content: "Fish tacos." } }] }));
  });
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  const baseUrl = `http://127.0.0.1:${(s.address() as AddressInfo).port}`;
  try {
    const r = await runLoop({ baseUrl, model: "m", messages: [{ role: "user", content: "dinner?" }], tools: [], maxRounds: 2 });
    assert.equal(r.text, "Fish tacos.");
    assert.equal(n, 2);
    n = 0; fails = 5;
    await assert.rejects(runLoop({ baseUrl, model: "m", messages: [{ role: "user", content: "dinner?" }], tools: [], maxRounds: 2 }), /answered 503: Service Unavailable$/);
    assert.equal(n, 3, "three tries in all");
  } finally { s.close(); delete process.env.FAITH_RETRY_SCALE; }
});

test("a tool the router didn't shortlist still runs when the model names it", async () => {
  let n = 0;
  const s = createServer((req, res) => {
    req.resume(); n++;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: n === 1 ? { role: "assistant", content: null, tool_calls: [{ id: "c1", type: "function", function: { name: "HassClimateSetTemperature", arguments: "{\"temperature\":22}" } }] } : { role: "assistant", content: "Set to 22." } }] }));
  });
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  let ran: any = null;
  try {
    const r = await runLoop({ baseUrl: `http://127.0.0.1:${(s.address() as AddressInfo).port}`, model: "m", messages: [{ role: "user", content: "22 please" }], maxRounds: 3,
      tools: [{ name: "GetLiveContext", description: "", parameters: {}, run: async () => "x" }],
      callable: [{ name: "HassClimateSetTemperature", description: "", parameters: {}, run: async (a: any) => { ran = a; return { ok: true }; } }] });
    assert.deepEqual(ran, { temperature: 22 });
    assert.deepEqual(r.toolsUsed, ["HassClimateSetTemperature"]);
  } finally { s.close(); }
});

test("a model's reasoning in the answer (<think>, </think:id>) isn't shown", () => {
  assert.equal(visible("Let me check the receipt.</think:6124c78e>I didn't change anything."), "I didn't change anything.");
  assert.equal(visible("<think>plan</think>\n\nIt's 15.75."), "\n\nIt's 15.75.");
  assert.equal(visible("Fish tacos."), "Fish tacos.");
  assert.equal(visible("<think>still thinking when it stopped"), "");
  assert.equal(visible("Done. <think>hmm"), "Done. ");
});

test("a call that leaves out a required argument isn't run, and says what's missing", async () => {
  assert.deepEqual(missingArgs({ type: "object", required: ["text"] }, {}), ["text"]);
  assert.deepEqual(missingArgs({ type: "object", required: ["text"] }, { text: "" }), ["text"]);
  assert.deepEqual(missingArgs({ type: "object", required: ["text"] }, { text: "x" }), []);
  assert.deepEqual(missingArgs({}, {}), []);
  let n = 0; const seen: string[] = [];
  const s = createServer(async (req, res) => {
    let body = ""; for await (const ch of req) body += ch; n++;
    const msgs = JSON.parse(body).messages; const last = msgs[msgs.length - 1];
    if (last.role === "tool") seen.push(last.content);
    const call = (args: string) => ({ role: "assistant", content: null, tool_calls: [{ id: `c${n}`, type: "function", function: { name: "memory_log", arguments: args } }] });
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: n === 1 ? call("{}") : n === 2 ? call('{"text":"Volcano project due Friday"}') : { role: "assistant", content: "Saved." } }] }));
  });
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  const ran: any[] = [];
  try {
    const r = await runLoop({ baseUrl: `http://127.0.0.1:${(s.address() as AddressInfo).port}`, model: "m", messages: [{ role: "user", content: "remember my volcano project is due Friday" }], maxRounds: 4,
      tools: [{ name: "memory_log", description: "", parameters: { type: "object", properties: { text: { type: "string" } }, required: ["text"] }, run: async (a: any) => { ran.push(a); return { ok: true }; } }] });
    assert.equal(r.text, "Saved.");
    assert.deepEqual(ran, [{ text: "Volcano project due Friday" }], "only the filled-in call ran");
    assert.match(seen[0], /memory_log needs text/);
  } finally { s.close(); }
});

// Argos's scheduler: every call names FAITH; work nobody reads along with may wait (low).
test("model calls tell Argos it's FAITH, and background turns go low", async () => {
  const seen: { app?: string; prio?: string }[] = [];
  const s = createServer((req, res) => {
    req.resume();
    seen.push({ app: req.headers["x-argos-app"] as string, prio: req.headers["x-argos-priority"] as string });
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: { role: "assistant", content: "ok" } }] }));
  });
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  const baseUrl = `http://127.0.0.1:${(s.address() as AddressInfo).port}`;
  try {
    await runLoop({ baseUrl, model: "m", messages: [{ role: "user", content: "hi" }], tools: [], maxRounds: 1 });
    await runLoop({ baseUrl, model: "m", messages: [{ role: "user", content: "hi" }], tools: [], maxRounds: 1, background: () => true });
    assert.deepEqual(seen, [{ app: "FAITH", prio: undefined }, { app: "FAITH", prio: "low" }]);
  } finally { s.close(); }
});
