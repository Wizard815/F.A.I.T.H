import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { wantsRemembering } from "../src/harness/remember.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// "Remember my project is due Friday": in the lab's first month every local
// model said "noted" and never called the wiki. FAITH now offers the save tool
// whatever the router keeps, says so in the prompt, and if the model stops
// without saving, tells it once to save.
let cfg: Config, wiki: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App;
let script: (req: any, n: number) => any = () => ({ content: "ok" });
let calls = 0;
const requests: any[] = [];
const written: { token: string; args: any }[] = [];

before(async () => {
  wiki = await fakeMcp([
    { name: "notes_search", readOnly: true, description: "Search the family wiki's notes.", run: () => ({ results: [{ title: "School project", text: "Volcano model due Friday." }] }) },
    { name: "memory_log", description: "Remember something for a person: a decision, a preference.", run: (a, t) => { written.push({ token: t, args: a }); return { ok: true }; } },
    ...Array.from({ length: 12 }, (_, i) => ({ name: `garden_${i}`, readOnly: true, description: `Garden tool number ${i}`, run: () => null })),
  ]);
  model = await fakeModel((req) => { requests.push(req); return script(req, calls++); });
  cfg = parseConfig({
    model: { base_url: model.url },
    tools: { max: 3 },
    people: [{ id: "casey", name: "Casey", role: "kid-pro" }, { id: "riley", name: "Riley", role: "kid-lite" }],
    connectors: [{ id: "wiki", type: "mcp", url: wiki.url, person_token_env: "W_{ID}" }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { W_CASEY: "w-casey", W_RILEY: "w-riley" } });
});
after(async () => { await A.app.close(); wiki.close(); model.close(); });

const ask = (who: string, text: string) => {
  calls = 0; requests.length = 0;
  return A.agent.turn({ caller: { scope: { kind: "person", person: cfg.people.find((p) => p.id === who)! }, channel: "personal", label: who }, text });
};
const toolNames = (req: any) => (req.tools ?? []).map((t: any) => t.function.name);

test("FAITH spots a request to remember, not a question about it", () => {
  for (const t of ["remember my volcano project is due Friday", "Please remember I prefer the quiet drive", "Hey Faith, remember that football moved to Thursdays",
    "can you remember the wifi is upstairs?", "Don't forget the bins go out Sunday", "make a note that the boiler service is in March", "Faith remember dinner is at 6"])
    assert.ok(wantsRemembering(t), t);
  for (const t of ["do you remember my project?", "what did I ask you to remember?", "remember when we went to the lake?", "I can't remember the wifi password", "turn on the kitchen lights"])
    assert.ok(!wantsRemembering(t), t);
});

test("a model that only says noted is told once to save, and the note lands in the teller's notes", async () => {
  script = (req, n) => (n === 0 ? { content: "Got it, it's already noted." }
    : n === 1 ? { tool_calls: [{ name: "wiki_memory_log", args: { person: "casey", text: "Volcano project due Friday", section: "follow_ups" } }] }
    : { content: "Saved: volcano project due Friday." });
  const before = written.length;
  const r = await ask("casey", "remember my volcano project is due Friday");
  assert.equal(written.length, before + 1, "one write to the wiki");
  assert.equal(written.at(-1)!.token, "w-casey", "with Casey's own token");
  assert.match(JSON.stringify(written.at(-1)!.args), /Friday/);
  assert.deepEqual(r.toolsUsed, ["wiki_memory_log"]);
  assert.equal(calls, 3);
  assert.ok(toolNames(requests[0]).includes("wiki_memory_log"), "the save tool is offered though the router keeps only 3: " + toolNames(requests[0]).join(", "));
  assert.match(requests[0].messages[0].content, /They asked you to remember something\. Save it now with wiki_memory_log/);
  assert.match(requests[1].messages.at(-1).content, /nothing was saved yet\. Call wiki_memory_log now/);
});

test("a model that saves straight away isn't nudged", async () => {
  script = (_req, n) => (n === 0 ? { tool_calls: [{ name: "wiki_memory_log", args: { text: "Quiet drive", section: "decisions" } }] } : { content: "Saved." });
  const r = await ask("casey", "please remember I prefer the quiet drive");
  assert.equal(calls, 2);
  assert.equal(r.text, "Saved.");
});

test("a model that won't save is nudged only once", async () => {
  script = () => ({ content: "Noted!" });
  const before = written.length;
  await ask("casey", "remember the bins go out Sunday");
  assert.equal(calls, 2, "one nudge, then FAITH gives up");
  assert.equal(written.length, before);
});

test("questions and people without the save tool get no nudge", async () => {
  script = () => ({ content: "Your volcano model is due Friday." });
  await ask("casey", "do you remember when my project is due?");
  assert.equal(calls, 1);
  assert.doesNotMatch(requests[0].messages[0].content, /They asked you to remember something/);
  // kid-lite can't write wiki notes: nothing to hold the model to.
  script = () => ({ content: "Ask a grown-up to write that down." });
  await ask("riley", "remember my reading log is on chapter 7");
  assert.equal(calls, 1);
  assert.ok(!toolNames(requests[0]).includes("wiki_memory_log"));
});
