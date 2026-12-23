import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { directAsk, directSay, listChange, pickItems } from "../src/harness/direct.js";
import { PlainStream, plainSpeech } from "../src/harness/plain.js";
import type { Caller } from "../src/scope.js";
import { fakeHa, fakeModel } from "./fakes.js";

// The voice test on Kiosk 1, 2026-12-22 9:05 PM: two things to take off the list, and a week read out with asterisks.
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App;
let script: (r: any) => any = () => ({ content: "asked the model" });
let family = ["Milk", "Trash bags", "Eggs", "Oat milk"];
const wrote: string[] = [];
before(async () => {
  ha = await fakeHa({}, {});
  model = await fakeModel((r) => script(r));
  const cfg = parseConfig({
    model: { base_url: model.url, model: "faith-big" }, lean: { channels: ["voice"] }, approvals: { household_writes: ["shopping_add", "shopping_done"] },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", shopping_lists: ["todo.family_groceries"] }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  const h = A.registry.ha as any, orig = h.api.bind(h);
  h.api = async (m: string, path: string, body: any, c: any) => {
    if (path.startsWith("/api/services/todo/get_items")) return { service_response: { [body.entity_id]: { items: family.map((summary) => ({ summary, status: "needs_action" })) } } };
    if (path === "/api/services/todo/update_item") { wrote.push(`done ${body.item}`); family = family.filter((x) => x !== body.item); return []; }
    if (path === "/api/services/todo/add_item") { wrote.push(`add ${body.item}`); family.push(body.item); return []; }
    return orig(m, path, body, c);
  };
});
after(async () => { await A.app.close(); ha.close(); model.close(); });
const wizard = (): Caller => ({ scope: { kind: "person", person: { id: "wizard", name: "Wizard", role: "admin" } as any }, channel: "voice", label: "wizard" });
const ask = async (text: string) => { let heard = ""; const r = await A.agent.turn({ caller: wizard(), text, onEvent: (e) => { if (e.type === "text") heard += e.delta; } }); assert.equal(heard.trim(), r.text, "what's said is what's kept"); return r.text; };

test("two things off the list in one go, without a model", async () => {
  const calls = model.calls.length;
  assert.equal(await ask("Can you remove the oat milk and trash bags from the grocery list?"), "Took Oat milk and Trash bags off the grocery list.");
  assert.deepEqual(wrote.splice(0), ["done Oat milk", "done Trash bags"]);
  assert.equal(await ask("Remove the trash bags and milk from the family grocery list."), "Took Milk off the family grocery list. I don't see trash bags on the family grocery list.");
  assert.equal(await ask("add bread, butter and mac and cheese to the grocery list"), "asked the model", "a pair inside a longer list is read by a model");
  wrote.length = 0;
  assert.equal(await ask("add bread and butter to the grocery list"), "Added bread and butter to the grocery list.");
  assert.deepEqual(wrote.splice(0), ["add bread", "add butter"]);
  assert.equal(model.calls.length, calls + 1);
});

test("a name that fits two things, or a sentence in there, isn't guessed", () => {
  assert.equal(pickItems(listChange("take the milk off the grocery list")!, ["Oat milk", "Almond milk"]), undefined);
  assert.deepEqual(pickItems(listChange("take the milk off the grocery list")!, ["Oat milk", "Milk"]), { hits: ["Milk"], missing: [] });
  assert.deepEqual(listChange("put mac and cheese on the family grocery list"), { op: "add", whole: "mac and cheese", items: ["mac and cheese"], list: "family" });
  for (const q of ["remove everything from the grocery list", "remove milk from the grocery list and add eggs to the grocery list", "add what we need for tacos to the grocery list", "what's on the grocery list", "take milk off the to-do list"]) assert.equal(listChange(q), undefined, q);
});

test("read aloud: no bullets, no asterisks, also while it streams", async () => {
  const md = "Here's the week:\n\n* **Tuesday:** Trash day at 7\n* **Friday, December 25:** Christmas\n1. See [the plan](https://x.y/z) now\n\nThat's 2 - 3 things, 5 * 2.";
  const want = "Here's the week: Tuesday: Trash day at 7. Friday, December 25: Christmas. See the plan now. That's 2 - 3 things, 5 2.";
  for (const n of [1, 2, 3, 7, 500]) { let s = ""; const p = new PlainStream((d) => { s += d; }); for (let i = 0; i < md.length; i += n) p.add(md.slice(i, i + n)); p.end(); assert.equal(s, want, `${n} at a time`); }
  assert.equal(plainSpeech(md), want);
  script = () => ({ content: "Sure:\n- **One**\n- Two" });
  assert.equal(await ask("tell me two things about owls"), "Sure: One. Two");
  assert.match(JSON.stringify(model.calls.at(-1)), /Read aloud: answer in one or two short sentences/);
});

test("the coming week and tomorrow's weather, however they're asked", () => {
  const today = "2026-12-22";
  for (const q of ["What about this coming week?", "what's going on this coming week"]) assert.deepEqual((directAsk(q, today) as any).args, { start: today, days: 7 }, q);
  for (const q of ["What is going to be the weather tomorrow?", "what's the weather going to be tomorrow", "what is the weather going to be like tomorrow"]) assert.equal((directAsk(q, today) as any).day, "2026-12-23", q);
  const events = Array.from({ length: 9 }, (_, i) => ({ title: `Thing ${i + 1}`, start: `2026-12-${23 + Math.floor(i / 2)}`, all_day: true, calendar: "Family" })), week = directAsk("what's on this week", today)!;
  assert.match(directSay(week, { events }, today, true)!, /Thing 5\. And 4 more after that\.$/);
  assert.match(directSay(week, { events }, today)!, /Thing 9\.$/, "on a screen: all of them");
});
