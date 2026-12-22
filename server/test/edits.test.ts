import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// Lists and chores (ALLGlance): ticking something off just happens, and FAITH says what it ticked.
// An edit is worded first and waits for a yes; a no asks what to do differently.
let srv: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config;
let script: (req: any) => any = () => ({ content: "ok" });
const done: { tool: string; args: any }[] = [];
let asks = 0;
const did = (tool: string) => (args: any) => { done.push({ tool, args }); return { ok: true }; };

before(async () => {
  srv = await fakeMcp([
    { name: "allglance_tick_chore", run: did("tick") },
    { name: "allglance_edit_chore", run: did("edit") },
    { name: "allglance_update_item", run: did("item") },
    { name: "front_unlock", destructive: true, run: did("unlock") },
    { name: "preview_change", readOnly: true, run: (a) => a.arguments?.chore === "gone" ? { error: 'Nothing called "gone" on the chores list.' }
      : { what: `change the chore "Mop": every (days) 14 to ${a.arguments?.every_days}` } },
  ]);
  model = await fakeModel((req) => { asks++; return script(req); });
  cfg = parseConfig({ model: { base_url: model.url }, checker: { enabled: false },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "allglance", type: "mcp", url: srv.url, person_token_env: "T_{ID}" }] }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { T_WIZARD: "t" } });
});
after(async () => { await A.app.close(); srv.close(); model.close(); });
beforeEach(() => { done.length = 0; asks = 0; });

const who = (channel: "personal" | "voice" | "routine" = "personal") => ({ scope: { kind: "person" as const, person: cfg.people[0] }, channel, label: "wizard" });
const results = (req: any) => req.messages.filter((m: any) => m.role === "tool").map((m: any) => String(m.content)).join("\n");
/** The model calls one tool, then answers. */
const calls = (name: string, args: any, seen: string[] = []) => { let k = 0; script = (req) => (k++ === 0 ? { tool_calls: [{ name, args }] } : (seen.push(results(req)), { content: "Shall I?" })); };
const weekly = { chore: "Mop", every_days: 7 };

test("TestEdits: a tick is done at once, and FAITH is told to name it and take silence as right", async () => {
  const seen: string[] = [];
  calls("allglance_tick_chore", { chore: "Mop" }, seen);
  const r = await A.agent.turn({ caller: who(), text: "I mopped" });
  assert.equal(r.pending.length, 0);
  assert.deepEqual(done, [{ tool: "tick", args: { chore: "Mop" } }]);
  assert.match(seen[0], /exactly what you ticked or unticked.*No answer means it's right/s);
  calls("allglance_update_item", { list: "Family", item: "Milk", done: true });
  assert.equal((await A.agent.turn({ caller: who(), text: "got milk" })).pending.length, 0, "ticking a list item is a tick too");
});

test("TestEdits: an edit is worded and waits; a typed or spoken yes does it, without the model", async () => {
  for (const channel of ["personal", "voice"] as const) {
    done.length = 0;
    const seen: string[] = [];
    calls("allglance_edit_chore", weekly, seen);
    const r = await A.agent.turn({ caller: who(channel), text: "make mopping weekly" });
    assert.equal(r.pending[0].summary, 'change the chore "Mop": every (days) 14 to 7');
    assert.equal(done.length, 0, "nothing before the yes");
    assert.match(seen[0], /yes, or no and what to do differently/);
    asks = 0;
    const y = await A.agent.turn({ caller: who(channel), text: "Yes, please.", conversationId: r.conversationId });
    assert.match(y.text, /^Done: change the chore "Mop"/);
    assert.deepEqual([done.length, asks], [1, 0]);
    script = () => ({ content: "Anything else?" });
    await A.agent.turn({ caller: who(channel), text: "yes", conversationId: r.conversationId });
    assert.equal(done.length, 1, "a second yes does nothing more");
  }
});

test("TestEdits: a no changes nothing and asks what to do differently; a no with words goes to the model", async () => {
  calls("allglance_edit_chore", weekly);
  const r = await A.agent.turn({ caller: who(), text: "make mopping weekly" });
  const n = await A.agent.turn({ caller: who(), text: "No", conversationId: r.conversationId });
  assert.match(n.text, /What should I do differently\?$/);
  calls("allglance_edit_chore", weekly);
  const r2 = await A.agent.turn({ caller: who(), text: "make mopping weekly", conversationId: r.conversationId });
  calls("allglance_edit_chore", { chore: "Mop", every_days: 10 });
  const r3 = await A.agent.turn({ caller: who(), text: "no, every 10 days", conversationId: r.conversationId });
  assert.match(r3.pending[0].summary, /14 to 10/);
  await assert.rejects(A.agent.confirm(who(), r2.pending[0].id, true), /expired or was already answered/, "the edit they turned down can't be tapped later");
  assert.equal(done.length, 0);
  await A.agent.confirm(who(), r3.pending[0].id, true);
  assert.deepEqual(done.map((d) => d.args.every_days), [10]);
});

test("TestEdits: a late yes, after talking about something else, does nothing", async () => {
  calls("allglance_edit_chore", weekly);
  const r = await A.agent.turn({ caller: who(), text: "make mopping weekly" });
  script = () => ({ content: "Sunny." });
  await A.agent.turn({ caller: who(), text: "what's the weather?", conversationId: r.conversationId });
  await A.agent.turn({ caller: who(), text: "yes", conversationId: r.conversationId });
  assert.equal(done.length, 0);
});

test("TestEdits: a yes in words never answers a lock or anything destructive", async () => {
  calls("allglance_front_unlock", {});
  const r = await A.agent.turn({ caller: who(), text: "unlock the front" });
  assert.equal(r.pending.length, 1);
  script = () => ({ content: "Tap Yes." });
  await A.agent.turn({ caller: who(), text: "yes", conversationId: r.conversationId });
  assert.equal(done.length, 0);
});

test("TestEdits: what ALLGlance would refuse is refused before asking; a routine isn't asked; the setting turns it off", async () => {
  const seen: string[] = [];
  calls("allglance_edit_chore", { chore: "gone", every_days: 7 }, seen);
  assert.equal((await A.agent.turn({ caller: who(), text: "edit it" })).pending.length, 0);
  assert.match(seen[0], /Nothing called/);
  calls("allglance_edit_chore", weekly);
  await A.agent.turn({ caller: who("routine"), text: "weekly" });
  assert.equal(done.length, 1);
  const c = (extra: object) => (parseConfig({ model: { base_url: "http://m" }, people: [], connectors: [{ id: "a", type: "mcp", url: "http://a", household_token_env: "T", ...extra }] }, {}).connectors[0] as any).confirm_edits;
  assert.deepEqual(c({}), ["allglance_edit_*", "allglance_update_*"]);
  assert.deepEqual(c({ confirm_edits: [] }), []);
});
