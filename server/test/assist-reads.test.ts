import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { assistRead } from "../src/connectors/homeassistant.js";
import { isReadOnly } from "../src/connectors/mcp.js";
import { fakeHa, fakeModel } from "./fakes.js";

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
