import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import type { Caller } from "../src/scope.js";
import { fakeHa, fakeModel } from "./fakes.js";

// Tonight's Kiosk 1: rings and bees for what FAITH is doing on that screen, a list asked for by name, and money nobody signed in for.
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config, token = "";
let script: (r: any) => any = () => ({ content: "ok" });
const read: string[] = [];
const screen = (group: string): Caller => ({ scope: { kind: "household" }, channel: "ha", deviceId: `ha:${group}`, group, label: `household on ${group}` });
const post = (path: string, payload: object) => A.app.inject({ method: "POST", url: path, headers: { authorization: `Bearer ${token}` }, payload });

before(async () => {
  ha = await fakeHa({}, {});
  model = await fakeModel((r) => script(r));
  cfg = parseConfig({
    model: { base_url: model.url, model: "faith-big" }, lean: { channels: ["ha"], model: "faith-small" },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    groups: [{ id: "household", members: ["wizard"], shopping_list: "todo.household_groceries", also_lists: ["todo.family_groceries"] }, { id: "family", members: ["wizard"], shopping_list: "todo.family_groceries" }],
    hub: { devices: [{ id: "household", name: "Kiosk 1", group: "household", ha_user_id: "kiosk1" }, { id: "family", name: "Kiosk 2", group: "family", ha_user_id: "kiosk2" }] },
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", shopping_lists: ["todo.household_groceries", "todo.family_groceries"] },
      { id: "coinpile", type: "mcp", url: "http://127.0.0.1:9/mcp", person_token_env: "COIN_{ID}" }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  token = A.auth.addToken("ha", "test");
  const h = A.registry.ha as any, orig = h.api.bind(h);
  h.api = async (m: string, path: string, body: any, c: any) => {
    if (path.startsWith("/api/services/todo/get_items")) { read.push(body.entity_id); return { service_response: { [body.entity_id]: { items: body.entity_id === "todo.family_groceries" ? [{ summary: "Milk", status: "needs_action" }, { summary: "Trash bags", status: "needs_action" }] : [] } } }; }
    return orig(m, path, body, c);
  };
});
after(async () => { await A.app.close(); ha.close(); model.close(); });
const ask = (group: string, text: string) => A.agent.turn({ caller: screen(group), text });

test("a list asked for by name is that list, where the screen may use it", async () => {
  assert.equal((await ask("household", "What is in the family groceries?")).text, "On the family grocery list: Milk and Trash bags.");
  assert.equal((await ask("household", "what's on the grocery list")).text, "The grocery list is empty.", "its own, without a name");
  read.length = 0;
  script = () => ({ content: "That list isn't on this screen." });
  assert.equal((await ask("family", "what's in the household groceries")).text, "I can't open the household groceries list on this screen.");
  assert.deepEqual(read, [], "the Family tablet never reads the couple's list");
  const t = (await A.registry.toolsFor(screen("family"))).tools.find((x) => x.name === "shopping_list")!;
  assert.doesNotMatch(t.description, /household/, "and isn't told about it");
});

test("things to take off that are only on the other list this screen may use", async () => {
  const calls = model.calls.length;
  assert.equal((await ask("household", "Can you remove the milk and trash bags from the grocery list?")).text, "I've asked for an OK to take Milk and Trash bags off the family grocery list.");
  assert.equal((await ask("household", "remove the bread from the grocery list")).text, "I don't see bread on the grocery list.");
  assert.equal((await ask("household", "remove the milk from the household grocery list")).text, "I don't see milk on the household grocery list.", "the list was named: no other one is tried");
  assert.equal(model.calls.length, calls);
});

test("money on a shared screen: it says to sign in, and no model guesses", async () => {
  const before = model.calls.length;
  for (const q of ["What subscriptions do I have upcoming this week?", "Check the Money tab, there should be subscriptions upcoming this week or next week."]) assert.match((await ask("household", q)).text, /can't show money on a shared screen\. Sign in/);
  assert.equal(model.calls.length, before);
  script = () => ({ content: "asked the model" });
  assert.equal((await ask("household", "add cancel the subscriptions to my to-dos")).text, "asked the model");
});

test("the rings follow the model at work, and every task sent off is a bee", async () => {
  const doing = () => A.agent.activity!.view(screen("household")), levels: number[] = [], start = doing().jobs;
  assert.deepEqual([doing().busy, doing().level], [false, 1]);
  script = (r) => { levels.push(doing().level); return r.model === "faith-small" ? { tool_calls: [{ name: "ask_bigger_model", args: { why: "hard" } }] } : { content: "Done." }; };
  await ask("household", "how do bees find their way home");
  assert.deepEqual([...new Set(levels)], [2, 3], "small first, then the big one");
  assert.deepEqual([doing().busy, doing().level], [false, 1], "back to one ring");
  assert.equal(doing().jobs, start + 1, "one bee for the hand-over");
  const n = doing().jobs;
  await ask("household", "what's on the grocery list");
  assert.equal(doing().jobs, n + 1, "a look-up without a model is a task too");
  script = async () => { await new Promise((r) => setTimeout(r, 300)); return { content: "too late" }; };
  await assert.rejects(A.agent.turn({ caller: screen("household"), text: "tell me about owls", signal: AbortSignal.timeout(50) }));
  assert.equal(doing().busy, false, "a failed turn doesn't leave it thinking");
});

test("the card hears at once, only about its own screen, and nothing about what was asked", async () => {
  const at = (user_id: string, scr: string, since?: number) => post("/api/ha/activity", { user_id, screen: scr, ...(since === undefined ? {} : { since }) });
  const now = (await at("kiosk1", "household")).json(), other = (await at("kiosk2", "family")).json();
  assert.deepEqual(Object.keys(now).sort(), ["busy", "jobs", "level", "version"]);
  const held = at("kiosk1", "household", now.version), t0 = Date.now();
  await new Promise((r) => setTimeout(r, 50));
  script = () => ({ content: "Hoo." });
  await ask("household", "tell me about owls");
  assert.equal((await held).json().busy, true);
  assert.ok(Date.now() - t0 < 5000);
  assert.equal((await at("kiosk2", "family")).json().version, other.version, "the other tablet saw nothing");
  // A wake word question reaches FAITH through HA's Assist, as the tablet's own account.
  const v = (await at("kiosk1", "household")).json().version;
  await post("/api/ha/conversation", { text: "tell me about owls", user_id: "kiosk1" });
  assert.ok((await at("kiosk1", "household")).json().version > v, "spoken questions move the rings too");
  assert.equal((await post("/api/ha/activity", {})).statusCode, 200);
  assert.equal((await post("/api/ha/activity", { user_id: "kiosk2" })).json().version, other.version, "the tablet's own account is enough");
  assert.equal((await A.app.inject({ method: "POST", url: "/api/ha/activity", payload: {} })).statusCode, 401);
});
