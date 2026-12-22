import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, type Config } from "../src/config.js";
import type { Caller } from "../src/scope.js";
import { buildApp, type App } from "../src/app.js";
import { fakeHa, fakeMcp, fakeModel } from "./fakes.js";

// The family wall calendar (docs/wall.md): the family's calendars, coloured by person, with
// meals, chores, points and countdowns. A private calendar only ever reaches its own person.
let cfg: Config;
let script: (req: any) => any = () => ({ content: "ok" });
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, allg: Awaited<ReturnType<typeof fakeMcp>>, A: App;
const day = (n: number) => new Intl.DateTimeFormat("en-CA").format(new Date(Date.now() + n * 86400_000));
const today = day(0);

before(async () => {
  ha = await fakeHa({ "weather.home": { state: "sunny", attributes: { temperature: 71.6, temperature_unit: "°F" } } }, {
    forecast: [{ datetime: `${today}T12:00:00Z`, condition: "sunny", temperature: 75, templow: 52 }],
    meals: [{ cal: "calendar.mealie_dinner", date: today, summary: "Fish tacos" }],
    events: [
      { cal: "calendar.family", summary: "Robin's swim lesson", start: { dateTime: `${today}T16:30:00` }, end: { dateTime: `${today}T17:30:00` }, location: "Rec centre" },
      { cal: "calendar.family", summary: "Pancake Saturday", start: { date: day(2) }, end: { date: day(3) } },
      { cal: "calendar.sam_work", summary: "Sam's review", start: { dateTime: `${day(1)}T10:00:00` }, end: { dateTime: `${day(1)}T11:00:00` } },
      { cal: "calendar.wizard_private", summary: "Ring pickup", start: { dateTime: `${day(1)}T12:00:00` }, end: { dateTime: `${day(1)}T12:30:00` } },
      { cal: "calendar.birthdays", summary: "Robin's birthday", start: { date: day(12) }, end: { date: day(13) } },
    ],
  });
  model = await fakeModel((req) => script(req));
  allg = await fakeMcp([{ name: "allglance_list_chores", readOnly: true, run: () => ({ chores: [{ title: "Bins out", owner: "Robin" }, { title: "Feed the cat", owner: "Robin", done: true }, { title: "Water the plants", owner: "Sam" }] }) }]);
  cfg = parseConfig({
    rewards: { enabled: true },
    name: "Faith", model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin", ha_user_id: "ha-wiz", color: "#7A4E2D" }, { id: "sam", name: "Sam", role: "adult", ha_user_id: "ha-sam" }, { id: "robin", name: "Robin", role: "child", color: "#C08A2E" }],
    connectors: [
      { id: "allglance", type: "mcp", url: allg.url, household_token_env: "ALLG" },
      { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", meal_calendars: ["calendar.mealie_dinner"], calendars: [
        { entity: "calendar.family", name: "Family", add: true },
        { entity: "calendar.sam_work", person: "sam", name: "Sam's work" },
        { entity: "calendar.wizard_private", person: "wizard", private: true, add: true },
        { entity: "calendar.birthdays", countdown: true },
      ] },
    ],
    board: { weather_entity: "weather.home" },
    wall: { week_starts: "monday" },
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha", ALLG: "a-house" } });
});
after(async () => { await A.app.close(); ha.close(); model.close(); allg.close(); });

test("TestWall: settings are checked", () => {
  const base = { model: { base_url: "http://m" }, people: [{ id: "sam", name: "Sam", role: "adult" }] };
  const conn = (calendars: unknown) => ({ ...base, connectors: [{ id: "homeassistant", type: "homeassistant", url: "http://ha", calendars }] });
  assert.throws(() => parseConfig(conn(["sensor.family"]), {}), /isn't a calendar entity/);
  assert.throws(() => parseConfig(conn([{ entity: "calendar.x", person: "nobody" }]), {}), /no one with the id "nobody"/);
  assert.throws(() => parseConfig(conn([{ entity: "calendar.x", private: true }]), {}), /private calendar needs a person/);
  assert.throws(() => parseConfig(conn([{ entity: "calendar.x", color: "gold" }]), {}), /hex colour/);
  assert.throws(() => parseConfig({ ...base, wall: { week_starts: "friday" } }, {}), /sunday or monday/);
  const ok = parseConfig(conn(["calendar.family"]), {});
  assert.deepEqual((ok.connectors[0] as any).calendars[0], { entity: "calendar.family", name: "family", private: false, countdown: false, add: false });
  assert.equal(ok.wall.week_starts, "sunday");
});

test("TestWall: the shared screen sees the family's week, never a private calendar", async () => {
  const tok = A.auth.addToken("ha", "ha-wall");
  const r = await A.app.inject({ method: "POST", url: "/api/ha/wall", headers: { authorization: `Bearer ${tok}` }, payload: { start: today, days: 7 } });
  assert.equal(r.statusCode, 200, r.body);
  const v = r.json();
  assert.equal(v.viewer, null);
  assert.equal(v.week_starts, "monday");
  const titles = v.events.map((e: any) => e.title);
  assert.ok(titles.includes("Robin's swim lesson") && titles.includes("Sam's review") && titles.includes("Pancake Saturday"));
  assert.ok(!titles.includes("Ring pickup"), "Wizard's private calendar stays off the shared screen");
  assert.ok(!v.calendars.some((c: any) => c.entity === "calendar.wizard_private"));
  const swim = v.events.find((e: any) => e.title === "Robin's swim lesson");
  assert.deepEqual(swim.people, ["robin"], "named in the title: Robin's colour");
  assert.equal(swim.location, "Rec centre");
  assert.deepEqual(v.events.find((e: any) => e.title === "Sam's review").people, ["sam"], "Sam's calendar: Sam's colour");
  assert.equal(v.events[0].all_day, true, "all-day events come first");
  assert.deepEqual(v.meals, [{ date: today, meal: "dinner", what: "Fish tacos" }]);
  assert.deepEqual(v.countdowns.map((c: any) => [c.title, c.days, c.people]), [["Robin's birthday", 12, ["robin"]]]);
  assert.deepEqual(v.weather, { condition: "sunny", temperature: 72, unit: "°F", high: 75, low: 52 });
  assert.deepEqual(v.chores.map((c: any) => [c.title, c.people, c.done]), [["Bins out", ["robin"], false], ["Feed the cat", ["robin"], true], ["Water the plants", ["sam"], false]]);
  assert.equal(v.people.find((p: any) => p.id === "robin").points, 0, "children's points show");
  assert.equal(v.people.find((p: any) => p.id === "sam").points, undefined);
  assert.equal(v.can_add, true);
});

test("TestWall: a private calendar shows to its own person only", async () => {
  const tok = A.auth.addToken("ha", "ha-wall-2");
  const as = async (user: string) => (await A.app.inject({ method: "POST", url: "/api/ha/wall", headers: { authorization: `Bearer ${tok}` }, payload: { start: today, days: 7, user_id: user } })).json();
  const wiz = await as("ha-wiz"), sam = await as("ha-sam");
  assert.equal(wiz.viewer.id, "wizard");
  assert.ok(wiz.events.some((e: any) => e.title === "Ring pickup"));
  assert.ok(!sam.events.some((e: any) => e.title === "Ring pickup"), "Sam (an adult, not the owner) doesn't see it");
  assert.ok(!sam.calendars.some((c: any) => c.entity === "calendar.wizard_private"));
});

test("TestWall: calendar_add adds through HA, and the household's add waits for a grown-up", async () => {
  const me = { scope: { kind: "person", person: cfg.people.find((p) => p.id === "wizard")! }, channel: "ha", deviceId: "ha", label: "wizard in HA" } as Caller;
  const r = await A.agent.runTool(me, "calendar_add", { title: "Dentist", date: day(3), start_time: "15:30", calendar: "Wizard's calendar" });
  assert.deepEqual(r.out, { ok: true, calendar: "wizard private", added: "Dentist", when: `${new Date(`${day(3)}T15:30:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at 3:30 PM` });
  const made = ha.services.filter((s) => s.domain === "calendar" && s.service === "create_event").at(-1)!;
  assert.deepEqual(made.data, { entity_id: "calendar.wizard_private", summary: "Dentist", start_date_time: `${day(3)} 15:30:00`, end_date_time: `${day(3)} 16:30:00` });

  const all = await A.agent.runTool(me, "calendar_add", { title: "Camping", date: day(5), end_date: day(6) });
  assert.equal(all.out.calendar, "Family", "no calendar named: the first one");
  assert.deepEqual(ha.services.at(-1)!.data, { entity_id: "calendar.family", summary: "Camping", start_date: day(5), end_date: day(7) }, "HA's all-day end is the day after the last");

  const house = { scope: { kind: "household" }, channel: "ha", deviceId: "ha:kitchen", label: "household on kitchen" } as any;
  const before = ha.services.length;
  const h = await A.agent.runTool(house, "calendar_add", { title: "Movie night", date: day(4), start_time: "19:00" });
  assert.equal(ha.services.length, before, "nothing added yet");
  assert.equal(h.requests.length, 1, JSON.stringify(h));
  const seen = await A.agent.runTool(house, "calendar_events", { start: today, days: 7 });
  assert.ok(!seen.out.events.some((e: any) => e.title === "Ring pickup"), "the tool keeps private calendars private too");
  assert.equal(seen.out.events.find((e: any) => e.title === "Robin's swim lesson").who[0], "Robin");
});

test("TestWall: Add on the shared screen: the card's words reach FAITH with what they're for, and the change waits for approval", async () => {
  const tok = A.auth.addToken("ha", "ha-wall-3");
  const seen: string[] = [];
  script = (req) => {
    if (!req?.messages) return { content: "ok" };
    const last = req.messages.at(-1);
    if (last.role === "tool") { seen.push(last.content); return { content: "Asked a grown-up." }; }
    seen.push(last.content);
    return { tool_calls: [{ name: "calendar_add", args: { title: "Robin's dentist", date: day(4), start_time: "15:30" } }] };
  };
  const r = await A.app.inject({ method: "POST", url: "/api/ha/chat", headers: { authorization: `Bearer ${tok}` }, payload: { text: "Robin's dentist Tuesday at 3:30", lead: "Add this to the family calendar:" } });
  assert.equal(r.statusCode, 200, r.body);
  assert.match(seen[0], /^Add this to the family calendar: Robin's dentist Tuesday at 3:30/);
  assert.equal(r.json().approvals.length, 1, r.body);
  script = () => ({ content: "ok" });
});
