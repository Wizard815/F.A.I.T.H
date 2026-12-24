import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import type { Caller } from "../src/scope.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// Points and rewards are shelved: off unless rewards.enabled. Off hides them and keeps what's recorded; chores carry on.
let model: Awaited<ReturnType<typeof fakeModel>>, allg: Awaited<ReturnType<typeof fakeMcp>>, A: App, haTok = "", on = true;
before(async () => {
  model = await fakeModel(() => ({ content: "ok" }));
  allg = await fakeMcp([{ name: "allglance_list_chores", readOnly: true, run: () => ({ chores: [{ title: "Bins out", owner: "Robin" }] }) }]);
  const raw = { model: { base_url: model.url }, connectors: [{ id: "allglance", type: "mcp", url: allg.url, household_token_env: "AG_H", person_token_env: "AG_{ID}" }],
    people: [{ id: "wizard", name: "Wizard", role: "admin", ha_user_id: "ha-wiz" }, { id: "robin", name: "Robin", role: "child", ha_user_id: "ha-robin" }] };
  const onCfg = parseConfig({ ...raw, rewards: { enabled: true } }, {}), offCfg = parseConfig(raw, {});
  A = await buildApp({ config: () => (on ? onCfg : offCfg), dataFile: ":memory:", env: { AG_H: "h", AG_WIZARD: "w", AG_ROBIN: "r" } });
  A.auth.setPassword("wizard", "wizard-password");
  haTok = A.auth.addToken("ha", "homeassistant");
  A.rewards.seed();
  A.rewards.award("robin", { points: 2, reason: "Bins out" }, "wizard");
  on = false; // the family switches points off
});
after(async () => { await A.app.close(); model.close(); allg.close(); });

const H = (url: string, payload: any = {}) => A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${haTok}` }, payload });
const person = (id: string): Caller => ({ scope: { kind: "person", person: A.registry["cfg"]().people.find((p) => p.id === id)! }, channel: "personal", label: id });
const names = async (id: string) => (await A.registry.toolsFor(person(id))).tools.map((t) => t.name);
const POINTS = /^(points_|rewards?_)/;

test("rewards off is the default", () => {
  assert.equal(parseConfig({ model: { base_url: "http://m/v1" } }, {}).rewards.enabled, false);
});

test("rewards off: no points tools or skill for anyone; chores stay", async () => {
  for (const id of ["wizard", "robin"]) {
    const n = await names(id);
    assert.ok(!n.some((x) => POINTS.test(x)), n.join(", "));
    assert.ok(n.includes("allglance_list_chores") && n.includes("message_send"), n.join(", "));
  }
  assert.equal(A.skills.get("chores-and-points"), undefined);
  assert.ok(A.skills.get("morning-brief"));
});

test("rewards off: the HA card says so, its buttons are refused, and the wall shows chores without points", async () => {
  assert.equal((await H("/api/ha/rewards", { user_id: "ha-robin" })).json().off, true);
  for (const [path, args] of [["claim", { activity: "dishes" }], ["redeem", { reward: "movie" }], ["award", { person: "robin", points: 1, reason: "x" }]] as const) {
    const r = await H(`/api/ha/rewards/${path}`, { user_id: "ha-wiz", args });
    assert.equal(r.statusCode, 409, path); assert.match(r.body, /switched off/);
  }
  const wall = (await H("/api/ha/wall", { user_id: "ha-wiz" })).json();
  assert.ok(wall.people.every((p: any) => p.points === undefined));
  assert.equal(wall.chores[0].title, "Bins out");
});

test("rewards off: the admin console hides them", async () => {
  const s = await A.app.inject({ method: "POST", url: "/api/auth/password", payload: { person: "wizard", password: "wizard-password" } });
  const cookies = { faith_session: s.cookies.find((c: any) => c.name === "faith_session")!.value };
  const get = (url: string) => A.app.inject({ url, cookies });
  assert.equal((await get("/api/session")).json().rewards, false);
  assert.equal((await get("/api/admin/overview")).json().payouts_owed, null);
  assert.ok((await get("/api/admin/people")).json().every((p: any) => p.points === undefined));
  assert.equal((await get("/api/admin/rewards")).statusCode, 409);
  for (const [path, payload] of [["award", { person: "robin", points: 1, reason: "x" }], ["activities", { name: "x", points: 1 }], ["catalog", { name: "x", cost: 1 }], ["payouts/x/paid", {}], ["payouts/x/retry", {}]] as const)
    assert.equal((await A.app.inject({ method: "POST", url: `/api/admin/rewards/${path}`, cookies, payload })).statusCode, 409, path);
});

test("rewards off and on again: the points, jobs and rewards are all still there", async () => {
  on = true;
  try {
    assert.equal(A.rewards.balance("robin"), 2);
    assert.ok(A.rewards.activities().length > 0 && A.rewards.rewards().length > 0);
    assert.ok((await names("robin")).includes("points_claim"));
    assert.ok(A.skills.get("chores-and-points"));
  } finally { on = false; }
});
