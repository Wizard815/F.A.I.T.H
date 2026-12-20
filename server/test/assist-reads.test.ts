import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { assistRead } from "../src/connectors/homeassistant.js";
import { isReadOnly } from "../src/connectors/mcp.js";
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
  for (const n of ["allglance_list_tasks", "allglance_get_day", "family_members", "calendar_events", "shopping_items", "list_groceries"]) assert.ok(isReadOnly({ name: n }), `${n} reads`);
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

