import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { directAsk, directSay, listChange, pickItems, trailedOff } from "../src/harness/direct.js";
import { PlainStream, plainSpeech } from "../src/harness/plain.js";
import { speakable } from "../src/speech.js";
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
  for (const q of ["remove everything from the grocery list", "remove milk from the grocery list and add eggs to the grocery list", "add what we need for tacos to the grocery list", "what's on the grocery list", "take milk off my to-do list"]) assert.equal(listChange(q), undefined, q);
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

// Kiosk 2, 2026-12-24: room talk woke FAITH, and "And wonder that..." got a made-up week with Christmas on Saturday.
test("half a sentence that asks nothing gets a short answer, not a model's guess", async () => {
  const today = "2026-12-24";
  for (const q of ["And wonder that...", "And then the…", "so he was like..."]) assert.equal(trailedOff(q, today), true, q);
  for (const q of ["And wonder that", "What about...", "Turn on the...", "Yes...", "Never mind...", "Christmas...", "Friday...", "Milk and eggs and bread and butter...", "Add milk...", "..."]) assert.equal(trailedOff(q, today), false, q);
  const calls = model.calls.length;
  script = () => ({ content: "Which one do you mean?" });
  const r = await A.agent.turn({ caller: wizard(), text: "tell me a riddle about owls" });
  assert.equal(r.text, "Which one do you mean?");
  script = () => ({ content: "The barn owl it is." });
  assert.equal((await A.agent.turn({ caller: wizard(), text: "the barn one...", conversationId: r.conversationId })).text, "The barn owl it is.", "FAITH had just asked: a model reads the answer");
  assert.equal(await ask("And wonder that..."), "Sorry, I didn't catch that.");
  assert.equal(model.calls.length, calls + 2, "no model for that one");
});

// Wizard, 2026-12-23: "Faith says just F instead of Fahrenheit".
test("read aloud: units are words, also while it streams", () => {
  const cases: [string, string][] = [
    ["It's 72°F outside and sunny.", "It's 72 degrees Fahrenheit outside and sunny."],
    ["Tomorrow: a high of **41** °F and a low of -5°F.", "Tomorrow: a high of 41 degrees Fahrenheit and a low of -5 degrees Fahrenheit."],
    ["Set to 68.5F", "Set to 68.5 degrees Fahrenheit"], ["72 degrees F, 1°F, 20℃ or 20 °C", "72 degrees Fahrenheit, 1 degree Fahrenheit, 20 degrees Celsius or 20 degrees Celsius"],
    ["Highs of **70-75**°F, wind 5–10 mph, gusts 1 mph", "Highs of 70 to 75 degrees Fahrenheit, wind 5 to 10 miles per hour, gusts 1 mile per hour"],
    ["15mph or 24 km/h", "15 miles per hour or 24 kilometers per hour"],
    ["Seat 12F, room 3F, 5 fridges, 72 Fridays, 30% on 2026-12-25, 5 minutes, 3 km, 10 kg, F is a letter.", "Seat 12F, room 3F, 5 fridges, 72 Fridays, 30% on 2026-12-25, 5 minutes, 3 km, 10 kg, F is a letter."],
    ["72° now, 58° tonight", "72° now, 58° tonight"],
  ];
  for (const [text, want] of cases) {
    assert.equal(plainSpeech(text), want);
    assert.equal(speakable(text), want);
    assert.equal(speakable(want), want, "written out twice changes nothing");
    for (const n of [1, 2, 3, 7, 500]) { let s = ""; const p = new PlainStream((d) => { s += d; }); for (let i = 0; i < text.length; i += n) p.add(text.slice(i, i + n)); p.end(); assert.equal(s, want, `${n} at a time`); }
  }
});

test("a spoken weather answer says Fahrenheit; a screen still shows °F", () => {
  const today = "2026-12-22", say = directSay(directAsk("how cold is it", today)!, { temperature: 41, unit: "°F", days: [] }, today, true)!;
  assert.match(say, /41°F/);
  assert.match(plainSpeech(say), /41 degrees Fahrenheit outside/);
});

test("the coming week and tomorrow's weather, however they're asked", () => {
  const today = "2026-12-22";
  for (const q of ["What about this coming week?", "what's going on this coming week"]) assert.deepEqual((directAsk(q, today) as any).args, { start: today, days: 7 }, q);
  for (const q of ["What is going to be the weather tomorrow?", "what's the weather going to be tomorrow", "what is the weather going to be like tomorrow"]) assert.equal((directAsk(q, today) as any).day, "2026-12-23", q);
  const events = Array.from({ length: 9 }, (_, i) => ({ title: `Thing ${i + 1}`, start: `2026-12-${23 + Math.floor(i / 2)}`, all_day: true, calendar: "Family" })), week = directAsk("what's on this week", today)!;
  assert.match(directSay(week, { events }, today, true)!, /Thing 5\. And 4 more after that\.$/);
  assert.match(directSay(week, { events }, today)!, /Thing 9\.$/, "on a screen: all of them");
});

// What HA's automations used to answer on every screen: FAITH does, per screen, without a model.
test("the everyday ways to ask for a list, the calendar and the weather", () => {
  const today = "2026-12-22", kind = (q: string) => directAsk(q, today) as any;
  for (const q of ["what's on the task list?", "what is on our to-do list", "read the tasks", "check the to do list", "show me the chores", "what tasks are left", "what tasks do we have left", "what chores are there", "any chores left today"]) { assert.equal(kind(q)?.kind, "tasks", q); assert.equal(kind(q).name, undefined, q); }
  assert.deepEqual(kind("What's on the household tasks list?").args, { list: "household tasks" });
  for (const q of ["what's on my to-do list", "what's on the to-do list and the calendar", "read the task list to Madi later"]) assert.equal(kind(q), undefined, q);
  for (const q of ["anything on the grocery list", "check the grocery list", "show the grocery list", "is there anything on the grocery list"]) assert.deepEqual([kind(q)?.kind, kind(q)?.name], ["groceries", undefined], q);
  for (const q of ["anything in the family groceries", "anything on the family grocery list"]) assert.equal(kind(q)?.name, "family", q);
  for (const q of ["what's on the schedule tomorrow", "what do I have tomorrow", "what's happening on the calendar tomorrow", "what's coming up tomorrow"]) assert.deepEqual(kind(q)?.args, { start: "2026-12-23", days: 1 }, q);
  for (const q of ["what's coming up", "what's on the calendar", "what's on the schedule for the week", "what do we have this week"]) assert.deepEqual(kind(q)?.args, { start: today, days: 7 }, q);
  for (const q of ["what's tomorrow's weather", "what is tomorrow's forecast", "how cold will it be tomorrow"]) assert.equal(kind(q)?.day, "2026-12-23", q);
  for (const q of ["how cold is it", "how cold outside", "how warm is it outside"]) assert.equal(kind(q)?.kind, "weather", q);
  const events = [{ title: "Earlier", start: "2026-12-22T09:00:00-05:00", all_day: false, calendar: "x" }, { title: "Dentist", start: "2026-12-23T14:30:00-05:00", all_day: false, calendar: "x" }, { title: "Later", start: "2026-12-26", all_day: true, calendar: "x" }];
  assert.equal(directSay(kind("what's next"), { events }, today, true, Date.parse("2026-12-22T20:00:00-05:00")), "Next up is Dentist, tomorrow, Wednesday, December 23 at 2:30 PM.");
});

test("we need milk; a task is added whole", () => {
  assert.deepEqual(listChange("We need milk and eggs."), { op: "add", whole: "milk and eggs", items: ["milk", "eggs"] });
  assert.deepEqual(listChange("we're out of trash bags")?.items, ["trash bags"]);
  assert.deepEqual(listChange("we need to get some paper towels from the store")?.items, ["paper towels"]);
  for (const q of ["we're out of town", "we need a break", "we need the plumber", "we're out of patience", "we need to talk", "we need to leave by six", "we need help", "we need the lights on", "we need a new plan", "do we need milk", "we need to clean the kitchen", "add milk to my to-do list", "add it to the task list", "what's on the task list"]) assert.equal(listChange(q), undefined, q);
  assert.deepEqual(listChange("Add wash and fold Sam's towels to the to-do list"), { op: "add", whole: "wash and fold sam's towels", items: ["Wash and fold Sam's towels"], tasks: true });
  assert.deepEqual(listChange("mark the vacuum as done on the household tasks list"), { op: "done", whole: "vacuum", items: ["vacuum"], tasks: true, list: "household tasks" });
});

test("each screen has its own task list, and can't reach the other's; a copy of a list isn't a second match", async () => {
  const names: Record<string, string> = { "todo.household_groceries": "Household groceries", "todo.family_groceries": "Family groceries", "todo.mealie_maingrocery": "Main grocery", "todo.household_tasks": "Household tasks", "todo.family_tasks": "Family tasks" };
  const on: Record<string, string[]> = { "todo.household_groceries": ["Bread"], "todo.family_groceries": ["Milk", "Trash bags"], "todo.mealie_maingrocery": ["Milk", "Trash bags"], "todo.household_tasks": ["Vacuum", "Pay rent"], "todo.family_tasks": ["Dishes"] };
  const h = await fakeHa(Object.fromEntries(Object.entries(names).map(([k, v]) => [k, { state: "1", attributes: { friendly_name: v } }])), {});
  const raw = (skip: string[]) => parseConfig({
    model: { base_url: model.url, model: "faith-big" }, lean: { channels: ["voice"] }, people: [{ id: "wizard", name: "Wizard", role: "admin" }], roles: { household: { approve_skip: skip } },
    groups: [{ id: "household", members: ["wizard"], shopping_list: "todo.household_groceries", also_lists: ["todo.family_groceries"], task_list: "todo.household_tasks", own_lists: ["todo.family_tasks"] },
      { id: "family", members: ["wizard"], shopping_list: "todo.family_groceries", task_list: "todo.family_tasks" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: h.url, token_env: "HA", shopping_lists: ["todo.family_groceries", "todo.household_groceries", "todo.mealie_maingrocery"] }],
  }, {});
  let cfg = raw(["*shopping_done*", "*task_add*", "*task_done*"]);
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } }), x = B.registry.ha as any, orig = x.api.bind(x), did: string[] = [];
  x.api = async (m: string, path: string, body: any, c: any) => {
    if (path.startsWith("/api/services/todo/get_items")) return { service_response: { [body.entity_id]: { items: on[body.entity_id].map((summary) => ({ summary, status: "needs_action" })) } } };
    if (path.startsWith("/api/services/todo/")) { did.push(`${path.split("/").pop()} ${body.entity_id} ${body.item}`); return []; }
    return orig(m, path, body, c);
  };
  const calls = model.calls.length, say = async (group: string | undefined, text: string) => (await B.agent.turn({ caller: { scope: { kind: "household" }, channel: "voice", label: "kiosk", group } as any, text })).text;
  try {
    assert.equal(await say("household", "Can you remove the milk and trash bags from the grocery list?"), "Took Milk and Trash bags off the family grocery list.");
    assert.deepEqual(did.splice(0), ["update_item todo.family_groceries Milk", "update_item todo.family_groceries Trash bags"]);
    assert.equal(await say("household", "what's on the task list?"), "On the task list: Vacuum and Pay rent.");
    assert.equal(await say("family", "what's on the task list?"), "On the task list: Dishes.");
    assert.equal(await say("household", "what's on the family tasks list?"), "On the family task list: Dishes.");
    assert.match(await say("family", "what's on the household tasks list?"), /can't open the household tasks list/);
    assert.match(await say("family", "add vacuum to the household tasks list"), /can't open/);
    assert.match(await say("family", "add vacuum to the household to-do list"), /can't open a household task list/);
    for (const q of ["put vacuum in the household tasks", "complete vacuum on the household tasks", "remove vacuum in the household tasks"]) assert.match(await say("family", q), /can't open/, q);
    for (const q of ["add milk to the household grocery list", "remove bread from the household grocery list"]) assert.equal(await say("family", q), "I can't open a household grocery list on this screen.", q);
    assert.deepEqual(did, []);
    assert.equal(await say("family", "add sweep to the task list"), "Added Sweep to the task list.");
    assert.equal(await say("family", "check off dishes on the to-do list"), "Took Dishes off the task list.");
    assert.equal(await say("family", "remove vacuum from the task list"), "I don't see vacuum on the task list.");
    assert.deepEqual(did.splice(0), ["add_item todo.family_tasks Sweep", "update_item todo.family_tasks Dishes"]);
    cfg = raw([]);
    assert.match(await say("family", "add mop to the task list"), /^I've asked for an OK to add Mop/);
    assert.deepEqual(did, [], "without approve_skip a shared screen's change waits");
    assert.equal(model.calls.length, calls, "no model");
    const has = async (c: any) => (await B.registry.toolsFor({ channel: "voice", label: "x", ...c })).tools.some((t) => t.name.startsWith("task_"));
    assert.equal(await has({ scope: { kind: "household" } }), false, "no group, no task list");
    assert.throws(() => parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }], groups: [{ id: "g", members: ["wizard"], task_list: "tasks" }] }, {}), /task_list/);
  } finally { await B.app.close(); h.close(); }
});

test("\"put paper towels on the list\" goes on the grocery list; a task on \"the list\" goes to a model", () => {
  assert.deepEqual(listChange("Put paper towels on the list."), { op: "add", whole: "paper towels", items: ["paper towels"] });
  assert.deepEqual(listChange("add milk and eggs to our list"), { op: "add", whole: "milk and eggs", items: ["milk", "eggs"] });
  for (const q of ["put call the plumber on the list", "add pay the water bill to the list", "put it on the list", "add something to the list"]) assert.equal(listChange(q), undefined, q);
});
