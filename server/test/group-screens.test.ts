import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { ConfigError, parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { dashboard } from "../src/dashboard.js";
import type { Caller } from "../src/scope.js";
import { fakeHa, fakeModel } from "./fakes.js";

// Two shared screens, two groups: the couple's kitchen (household) and the relatives' tablet (family).
// Each shows its own chores, calendars and waiting requests, never the other's.
const now = new Date(), ymd = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
const items: Record<string, any[]> = { "todo.household_chores": [{ summary: "Fold the laundry", status: "needs_action" }, { summary: "Take out the trash", status: "needs_action" }], "todo.family_chores": [{ summary: "Rake the leaves", status: "needs_action" }, { summary: "Take out the trash", status: "needs_action" }] };
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, cfg: Config;
const raw = (groups: any[]) => ({
  model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }], groups,
  connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", shopping_lists: ["todo.family_groceries", "todo.household_groceries"],
    calendars: [{ entity: "calendar.household", name: "Household", private: true, person: "wizard" }, { entity: "calendar.family", name: "Family" }] }],
});
const GROUPS = [
  { id: "household", members: ["wizard"], shopping_list: "todo.household_groceries", also_lists: ["todo.family_groceries"], calendars: ["calendar.household", "calendar.family"], chore_lists: ["todo.household_chores", "todo.family_chores"] },
  { id: "family", members: ["wizard"], shopping_list: "todo.family_groceries", calendars: ["calendar.family"], chore_lists: ["todo.family_chores"] },
];
const screen = (group?: string): Caller => ({ scope: { kind: "household" }, channel: "ha", deviceId: `ha:${group ?? "hall"}`, group, label: `household on ${group ?? "hall"}` });
const me = (): Caller => ({ scope: { kind: "person", person: cfg.people[0] }, channel: "ha", label: "wizard" });
const added: string[] = [];

before(async () => {
  ha = await fakeHa({ "todo.household_chores": { state: "1", attributes: { friendly_name: "Household chores" } }, "todo.family_chores": { state: "1", attributes: { friendly_name: "Family chores" } } },
    { events: [{ cal: "calendar.household", summary: "Date night", start: { date: ymd } }, { cal: "calendar.family", summary: "Christmas at Grandma's", start: { date: ymd } }] });
  model = await fakeModel(() => ({ content: "ok" }));
  cfg = parseConfig(raw(GROUPS), {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  const h = A.registry.ha as any, orig = h.api.bind(h);
  h.api = async (m: string, path: string, body: any, c: any) => {
    if (path.startsWith("/api/services/todo/get_items") && items[body.entity_id]) return { service_response: { [body.entity_id]: { items: items[body.entity_id] } } };
    if (path === "/api/services/todo/add_item") { added.push(`${body.entity_id}: ${body.item}`); return []; }
    return orig(m, path, body, c);
  };
});
after(async () => { await A.app.close(); ha.close(); model.close(); });

const card = async (c: Caller, id: string) => (await dashboard(cfg, A.registry, c, { approvals: A.approvals })).cards.find((k) => k.id === id);

test("chores: each screen shows its group's own lists", async () => {
  assert.deepEqual((await card(screen("household"), "chores"))?.items?.map((i) => i.title), ["Fold the laundry", "Take out the trash", "Rake the leaves"], "one on both lists shows once");
  assert.deepEqual((await card(screen("family"), "chores"))?.items?.map((i) => i.title), ["Rake the leaves", "Take out the trash"]);
});

test("today: events from Home Assistant's calendars, and only the group's own on its screen", async () => {
  assert.deepEqual((await card(screen("family"), "today"))?.items?.map((i) => i.title), ["Christmas at Grandma's"]);
  assert.deepEqual((await card(screen("household"), "today"))?.items?.map((i) => i.title).sort(), ["Christmas at Grandma's", "Date night"], "a private calendar the group names");
  assert.deepEqual((await card(screen(), "today"))?.items?.map((i) => i.title), ["Christmas at Grandma's"], "and it stays private on every other screen");
  const tools = (await A.registry.toolsFor(screen("family"))).tools;
  const seen: any = await tools.find((t) => t.name === "calendar_events")!.run({ days: 1 });
  assert.deepEqual(seen.events.map((e: any) => e.title), ["Christmas at Grandma's"], "the calendar tool keeps to it too");
  assert.match(seen.events[0].day, /day$/, "with the weekday, so a small model needn't work it out");
});

test("a waiting request shows only on its own group's screen; someone signed in sees them all", async () => {
  const tool = (await A.registry.toolsFor(screen("household"))).tools.find((t) => t.name === "shopping_add")!;
  const { id } = A.approvals.create(screen("household"), tool, { item: "surprise gift wrap" });
  assert.equal(await card(screen("family"), "approvals"), undefined);
  assert.equal(A.approvals.pendingCount(screen("family")), 0, "and it isn't counted there");
  assert.equal(A.approvals.pendingCount(screen()), 0, "a screen with no group doesn't get it either");
  assert.equal((await card(screen("household"), "approvals"))?.approvals?.length, 1);
  assert.equal(A.approvals.pendingCount(me()), 1);
  assert.equal((await A.approvals.decide(me(), id, true)).ok, true);
  assert.deepEqual(added, ["todo.household_groceries: surprise gift wrap"], "approved, it lands on the list of the screen that asked");
});

test("\"grocery list\" means the screen's own list, whatever the model writes in `list`", async () => {
  for (const list of ["Grocery List", "groceries", "the shopping list", "list"]) {
    const r = await A.agent.runTool(screen("household"), "shopping_list", { list });
    assert.equal((r.out as any).list, "todo.household_groceries", list);
  }
  const named = await A.agent.runTool(screen("household"), "shopping_list", { list: "family groceries" });
  assert.equal((named.out as any).list, "todo.family_groceries", "a real name still picks that list, where also_lists allows it");
});

test("a lean question gets what's coming up on the screen's own calendars, both models", async () => {
  const was = cfg;
  try {
    cfg = parseConfig({ ...raw(GROUPS), model: { base_url: model.url, model: "big" }, lean: { channels: ["ha"], model: "small" } }, {});
    for (const [text, m] of [["is Grandma hosting Christmas?", "small"], ["what's the best evening for a movie?", "big"]]) {
      await A.agent.turn({ caller: screen("family"), text });
      const call = model.calls.at(-1), sys = String(call.messages[0].content);
      assert.equal(call.model, m);
      assert.match(sys, new RegExp(`day ${ymd}: Christmas at Grandma's`));
      assert.doesNotMatch(sys, /Date night/, "never the other group's");
    }
  } finally { cfg = was; }
});

test("a plain look-up is answered from the screen's own data, with no model", async () => {
  const was = cfg;
  try {
    cfg = parseConfig({ ...raw(GROUPS), model: { base_url: model.url, model: "big" }, lean: { channels: ["ha"], model: "small" } }, {});
    items["todo.household_groceries"] = [{ summary: "Eggs", status: "needs_action" }, { summary: "Old bread", status: "completed" }];
    items["todo.family_groceries"] = [{ summary: "Milk", status: "needs_action" }];
    const n = model.calls.length;
    assert.equal((await A.agent.turn({ caller: screen("household"), text: "What is on the grocery list?" })).text, "On the grocery list: Eggs.", "ticked-off things aren't on it");
    assert.equal((await A.agent.turn({ caller: screen("family"), text: "What is on the grocery list?" })).text, "On the grocery list: Milk.");
    const fam = (await A.agent.turn({ caller: screen("family"), text: "what's happening today?" })).text;
    assert.match(fam, /^Today, .*: Christmas at Grandma's\.$/);
    assert.equal(model.calls.length, n, "no model was asked");
    // Worded another way: the small model. If it answers about a list without looking, the big one does.
    await A.agent.turn({ caller: screen("family"), text: "anything left on the grocery list for me" });
    assert.deepEqual(model.calls.slice(n).map((c) => c.model), ["small", "big"]);
    cfg = parseConfig({ ...raw(GROUPS), model: { base_url: model.url, model: "big" }, lean: { channels: ["ha"], model: "small", direct: false } }, {});
    await A.agent.turn({ caller: screen("family"), text: "what's happening today?" });
    assert.equal(model.calls.at(-1).model, "small", "lean.direct: false");
  } finally { cfg = was; }
});

test("a group's calendars and chore lists are checked when FAITH starts", () => {
  assert.throws(() => parseConfig(raw([{ ...GROUPS[1], calendars: ["calendar.nope"] }]), {}), ConfigError);
  assert.throws(() => parseConfig(raw([{ ...GROUPS[1], chore_lists: ["chores"] }]), {}), ConfigError);
});
