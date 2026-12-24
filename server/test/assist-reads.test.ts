import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { assistRead } from "../src/connectors/homeassistant.js";
import { isReadOnly } from "../src/connectors/mcp.js";
import { redactLive } from "../src/connectors/livecontext.js";
import { fakeHa, fakeMcp, fakeModel } from "./fakes.js";

// "Anything in groceries?" from a wall tablet: HA 2026 names its list read todo__get_items.
// A read must never wait for a parent's approval; changes from the shared view still do.
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App;
before(async () => {
  ha = await fakeHa({ "todo.family_groceries": { state: "1", attributes: { friendly_name: "Family groceries" } } }, {
    assistTools: [{ name: "todo__get_items", read_only: true }, { name: "calendar__get_events", read_only: true }, { name: "todo_get_items" },
      { name: "assist__GetLiveContext" }, { name: "weather__get_forecast", read_only: true }, { name: "HassListAddItem" },
      { name: "HassListCompleteItem", read_only: true }, { name: "script__turn_on_porch", read_only: true }],
  });
  model = await fakeModel(() => ({ content: "ok" }));
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", assist_api: true }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
});
after(async () => { await A.app.close(); ha.close(); model.close(); });
const kiosk = { scope: { kind: "household" as const }, channel: "ha" as const, label: "kiosk 2" };

test("list, calendar and other reads from a shared screen need no approval", async () => {
  const tools = (await A.registry.toolsFor(kiosk)).tools;
  for (const n of ["todo__get_items", "calendar__get_events", "todo_get_items", "assist__GetLiveContext", "weather__get_forecast"]) {
    const t = tools.find((x) => x.name === n);
    assert.ok(t, `${n} is offered`);
    assert.equal(t!.write, false, `${n} is a read`);
    assert.ok(!t!.approval, `${n} needs no approval`);
  }
  assert.ok(tools.find((x) => x.name === "assist__GetLiveContext")!.always, "a namespaced GetLiveContext is still always offered");
  const r = await A.agent.runTool(kiosk, "todo__get_items", { name: "Family groceries" });
  assert.equal(r.requests.length, 0, "nothing sent for approval");
  assert.match(JSON.stringify(r.out), /Milk/);
});

test("changes still wait for approval, even if HA calls them read-only", async () => {
  const tools = (await A.registry.toolsFor(kiosk)).tools;
  for (const n of ["HassListAddItem", "HassListCompleteItem", "script__turn_on_porch"]) {
    const t = tools.find((x) => x.name === n);
    assert.ok(t?.write && t.approval, `${n} is a change that waits for approval`);
  }
  const r = await A.agent.runTool(kiosk, "HassListAddItem", { name: "Family groceries" });
  assert.equal((r.out as any).status, "sent_for_approval");
});

test("which tool names count as reads", () => {
  assert.ok(assistRead("todo__get_items") && assistRead("calendar__get_events") && assistRead("HassGetState"));
  assert.ok(!assistRead("HassTurnOn") && !assistRead("HassListAddItem", true) && !assistRead("HassTurnOn", true));
  for (const n of ["auto_fleet", "auto_machine", "auto_problems", "auto_history", "orb_studio_activity", "allglance_list_tasks", "allglance_get_day", "family_members", "calendar_events", "shopping_items", "list_groceries"]) assert.ok(isReadOnly({ name: n }), `${n} reads`);
  for (const n of ["allglance_create_task", "shopping_done", "groceries_add", "items_check_off", "tasks_clear", "send_list"]) assert.ok(!isReadOnly({ name: n }), `${n} changes`);
});

test("Home Assistant's own MCP server: CamelCase reads are reads, changes stay changes", () => {
  for (const n of ["homeassistant__GetLiveContext", "GetDateTime", "HassGetState", "HassClimateGetTemperature", "HassTimerStatus", "HassShoppingListLastItems", "todo__get_items", "get_closest_store"])
    assert.ok(isReadOnly({ name: n }), `${n} reads`);
  for (const n of ["homeassistant__HassTurnOn", "HassListAddItem", "HassMediaSearchAndPlay", "HassStartTimer", "HassCancelAllTimers", "HassLightSet", "HassBroadcast", "reset_list", "lock_status_toggle"])
    assert.ok(!isReadOnly({ name: n }), `${n} changes`);
  assert.ok(assistRead("HassClimateGetTemperature") && assistRead("HassShoppingListLastItems") && assistRead("homeassistant__GetLiveContext"));
});

test("HA's MCP server saying 'not read-only' for its own fixed reads doesn't make them wait", async () => {
  assert.ok(isReadOnly({ name: "homeassistant__GetLiveContext", annotations: { readOnlyHint: false } }));
  assert.ok(isReadOnly({ name: "todo__get_items", annotations: { readOnlyHint: false } }));
  assert.ok(!isReadOnly({ name: "homeassistant__GetLiveContext", annotations: { destructiveHint: true } }));
  assert.ok(!isReadOnly({ name: "HassTurnOn", annotations: { readOnlyHint: false } }));
  // End to end: a household screen over HA's MCP server.
  const mcp = await fakeMcp([{ name: "homeassistant__GetLiveContext", run: async () => ({ result: "Grocery list: Milk" }) }, { name: "HassListAddItem", run: async () => ({ ok: true }) }]);
  const cfg = parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "homeassistant", type: "mcp", url: mcp.url, household_token_env: "HA_MCP" }] }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA_MCP: "t" } });
  try {
    const tools = (await B.registry.toolsFor(kiosk)).tools;
    const live = tools.find((t) => t.name.endsWith("GetLiveContext"));
    assert.ok(live && !live.write && !live.approval, "GetLiveContext over MCP is a read with no approval");
    assert.ok(tools.find((t) => t.name.endsWith("HassListAddItem"))?.approval, "adding to the list still waits");
    const r = await B.agent.runTool(kiosk, live!.name, {});
    assert.equal(r.requests.length, 0);
    assert.match(JSON.stringify(r.out), /Milk/);
  } finally { await B.app.close(); mcp.close(); }
});


test("GetLiveContext: where someone is stays in HA, whatever shape HA answers in", async () => {
  const live = "Live Context: An overview of the areas and the devices in this smart home:\n- names: Sam\n  domain: person\n  state: Work\n  attributes:\n    latitude: 42.1\n- names: Sam phone geocoded location\n  domain: sensor\n  state: 12 Main St\n- names: Kitchen light\n  domain: light\n  state: 'on'\n- names: Robin\n  domain: person\n  state: home\n";
  for (const shape of [live, { result: live }, { data: { result: live }, error: false }, JSON.stringify({ data: { result: live } })]) {
    const out = JSON.stringify(redactLive(shape));
    assert.ok(!/Work|Main St|latitude/.test(out), `nothing about where: ${out.slice(0, 120)}`);
    assert.match(out, /Kitchen light/);
    assert.match(out, /away/);
    assert.match(out, /Robin[^]*home/);
  }
  // End to end through HA's MCP server, HA 2026.12's {data: {result}} shape.
  const mcp = await fakeMcp([{ name: "homeassistant__GetLiveContext", readOnly: true, run: async () => ({ data: { result: live }, error: false }) }]);
  const cfg = parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "homeassistant", type: "mcp", url: mcp.url, household_token_env: "HA_MCP" }] }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA_MCP: "t" } });
  try {
    const name = (await B.registry.toolsFor(kiosk)).tools.find((t) => t.name.endsWith("GetLiveContext"))!.name;
    const r = await B.agent.runTool(kiosk, name, {});
    assert.ok(!/Work|Main St/.test(JSON.stringify(r.out)));
  } finally { await B.app.close(); mcp.close(); }
});

test("Assist on a wall tablet's own kiosk account is that screen, with its group", async () => {
  const cfg = parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin", ha_user_id: "ha-wiz" }, { id: "madi", name: "Madi", role: "parent" }],
    groups: [{ id: "household", name: "Household", members: ["wizard", "madi"] }],
    hub: { devices: [{ id: "kiosk1", name: "Kitchen", ha_user_id: "ha-kiosk1", group: "household" }] },
    connectors: [] }, {});
  const seen: any[] = [];
  const m2 = await fakeModel((req) => { seen.push(req); return { content: "ok" }; });
  cfg.model.base_url = m2.url;
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  try {
    const tok = B.auth.addToken("ha", "ha-test");
    const r = await B.app.inject({ method: "POST", url: "/api/ha/conversation", headers: { authorization: `Bearer ${tok}` }, payload: { text: "anything in groceries?", user_id: "ha-kiosk1" } });
    assert.equal(r.statusCode, 200);
    assert.equal(r.json().person, null, "still the shared view, never a person");
    assert.match(seen.at(-1).messages[0].content, /This screen belongs to Household/);
    await B.app.inject({ method: "POST", url: "/api/ha/conversation", headers: { authorization: `Bearer ${tok}` }, payload: { text: "anything in groceries?", user_id: "someone-else" } });
    assert.doesNotMatch(seen.at(-1).messages[0].content, /This screen belongs to/);
  } finally { await B.app.close(); m2.close(); }
});

test("a screen's group has its own grocery list: Kiosk 1 reads Household's, not Mealie's", async () => {
  const h = await fakeHa({}, { shopping: ["1 Milk"] });
  const cfg = parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    groups: [{ id: "household", name: "Household", members: ["wizard"], shopping_list: "todo.household_groceries" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: h.url, token_env: "HA", shopping_lists: ["todo.shopping", "todo.household_groceries"] }] }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  try {
    const k1 = { ...kiosk, deviceId: "ha:kiosk1", group: "household" };
    const asked: string[] = [];
    const orig = (B.registry.ha as any).api.bind(B.registry.ha);
    (B.registry.ha as any).api = (m: string, path: string, body: any, c: any) => { if (body?.entity_id) asked.push(body.entity_id); return orig(m, path, body, c); };
    await B.agent.runTool(k1, "shopping_list", {});
    assert.equal(asked.at(-1), "todo.household_groceries");
    await B.agent.runTool(kiosk, "shopping_list", {});
    assert.equal(asked.at(-1), "todo.shopping", "no group: the first list, as before");
    await (B.registry.ha as any).shoppingItems(k1);
    assert.equal(asked.at(-1), "todo.household_groceries", "the screen's card too");
  } finally { await B.app.close(); h.close(); }
  assert.throws(() => parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    groups: [{ id: "household", members: ["wizard"], shopping_list: "todo.nope" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: "http://x", token_env: "HA", shopping_lists: ["todo.shopping"] }] }, {}), /isn't in the homeassistant connector's shopping_lists/);
});

test("Home Assistant's own list tools can't open another group's list on a group's screen", async () => {
  const names: Record<string, string> = { "todo.family_groceries": "Family groceries", "todo.household_groceries": "Household groceries", "todo.household_tasks": "Household tasks" };
  const other: Record<string, string[]> = { "todo.family_groceries": ["Grocery list"], "todo.household_tasks": ["Our tasks"] };
  const h2 = await fakeHa(Object.fromEntries(Object.entries(names).map(([k, v]) => [k, { state: "1", attributes: { friendly_name: v, fake_aliases: other[k] } }])), { assistTools: [{ name: "todo__get_items", read_only: true }, { name: "HassListAddItem" }] });
  const cfg = parseConfig({
    model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    groups: [{ id: "household", members: ["wizard"], shopping_list: "todo.household_groceries", also_lists: ["todo.family_groceries"], own_lists: ["todo.household_tasks"] }, { id: "family", members: ["wizard"], shopping_list: "todo.family_groceries" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: h2.url, token_env: "HA", assist_api: true, shopping_lists: ["todo.family_groceries", "todo.household_groceries"] }],
  }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  try {
    const read = async (group: string, args: any) => JSON.stringify((await B.agent.runTool({ ...kiosk, group }, "todo__get_items", args)).out);
    assert.match(await read("family", { todo_list: "Family groceries" }), /Milk/, "its own, with the names not read yet");
    assert.match(await read("family", { todo_list: "Household groceries" }), /can't be opened on this screen/);
    assert.match(await read("family", { todo_list: "todo.household_groceries" }), /can't be opened/);
    assert.match(await read("family", { todo_list: "the other one" }), /can't be opened/, "a name it doesn't know stays shut");
    assert.match(await read("family", {}), /can't be opened/);
    assert.match(await read("family", { todo_list: "Grocery list" }), /Milk/, "its own, by another name HA knows");
    for (const n of ["Household tasks", "Our tasks"]) assert.match(await read("family", { todo_list: n }), /can't be opened/, `${n}: the couple's own`);
    const add = (await B.registry.toolsFor({ ...kiosk, group: "family" })).tools.find((t) => t.name === "HassListAddItem")!;
    assert.match(JSON.stringify(await add.run({ name: "Our tasks", item: "x" })), /can't be changed/);
    assert.match(await read("household", { todo_list: "Our tasks" }), /Milk/);
    const shut = (group: string, q: string) => B.registry.ha!.shutList({ ...kiosk, group }, q);
    assert.equal(shut("family", "What's on the household tasks list?"), "household tasks");
    assert.equal(shut("family", "what's on the family groceries list"), undefined);
    assert.equal(shut("family", "what tasks does the household have"), undefined, "only its name");
    assert.equal(shut("household", "what's on the household tasks list"), undefined);
    assert.throws(() => parseConfig({ model: { base_url: model.url }, people: [{ id: "wizard", name: "Wizard", role: "admin" }], groups: [{ id: "g", members: ["wizard"], own_lists: ["tasks"] }] }, {}), /own_lists/);
    assert.match(await read("household", { todo_list: "Family groceries" }), /Milk/, "given with also_lists");
  } finally { await B.app.close(); h2.close(); }
});
