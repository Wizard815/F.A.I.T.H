import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { loadConfig, parseConfig, type Config } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { inNets, netList } from "../src/fence.js";
import { fakeHa, fakeImmich, fakeModel } from "./fakes.js";

// The wall's extras from The Burrow's ideas (docs/wall.md): notes, Zone Mode, the idle photo screen,
// the network fence; and each person's goals file (docs/goals.md) and the private roster (docs/config.md).
const P = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
let cfg: Config, A: App;
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, immich: Awaited<ReturnType<typeof fakeImmich>>;
let script: (req: any) => any = () => ({ content: "ok" });
let haTok = "";

before(async () => {
  ha = await fakeHa({});
  model = await fakeModel((req) => script(req));
  immich = await fakeImmich({
    "k-family": { email: "family@example.org", name: "Family", photos: [{ id: P(1), what: "beach", date: "2026-07-04", city: "Ludington" }, { id: P(2), what: "cake", date: "2026-03-01" }, { id: P(3), what: "clip", date: "2026-03-02", video: true }] },
    "k-wiz": { email: "wizard@example.org", name: "Wizard", photos: [{ id: P(9), what: "private", date: "2026-01-01" }] },
  });
  cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin", ha_user_id: "ha-wiz", immich_user: "wizard@example.org", color: "#7A4E2D" }, { id: "robin", name: "Robin", role: "child" }],
    connectors: [
      { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA" },
      { id: "photos", type: "immich", url: `${immich.url}/api`, household_key_env: "IMMICH_FAMILY", person_key_env: "IMMICH_{ID}" },
    ],
    wall: { zone: { minutes: [10, 15], script: "script.zone_mode" }, notes: { max: 3 }, photos: { after_minutes: 5 } },
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha", IMMICH_FAMILY: "k-family", IMMICH_WIZARD: "k-wiz" } });
  haTok = A.auth.addToken("ha", "ha-wall");
});
after(async () => { await A.app.close(); ha.close(); model.close(); immich.close(); });
const call = (url: string, payload: any = {}, headers: Record<string, string> = {}) =>
  A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${haTok}`, ...headers }, payload, remoteAddress: "192.168.1.20" } as any);

test("TestWall: extras settings are checked", () => {
  const base = { model: { base_url: "http://m" }, people: [{ id: "a", name: "A", role: "admin" }] };
  assert.deepEqual(parseConfig(base, {}).wall.nets, ["lan"], "home only by default");
  assert.throws(() => parseConfig({ ...base, wall: { nets: ["the internet"] } }, {}), /isn't an address/);
  assert.throws(() => parseConfig({ ...base, wall: { zone: { minutes: [0] } } }, {}), /1 to 120/);
  assert.throws(() => parseConfig({ ...base, wall: { zone: { script: "light.kitchen" } } }, {}), /script\.\* entity/);
  assert.deepEqual(parseConfig({ ...base, wall: { nets: [] } }, {}).wall.nets, [], "an empty list turns the fence off");
});

test("TestWall: the fence knows home addresses", () => {
  const lan = netList(["lan"]), one = netList(["203.0.113.0/24", "2001:db8::/32"]);
  for (const ip of ["127.0.0.1", "::1", "10.1.2.3", "172.20.0.5", "192.168.1.20", "::ffff:192.168.1.20", "fd00::5"]) assert.ok(inNets(lan, ip), ip);
  for (const ip of ["8.8.8.8", "172.32.0.1", "2606:4700::1", "nonsense"]) assert.ok(!inNets(lan, ip), ip);
  assert.ok(inNets(one, "203.0.113.9") && inNets(one, "2001:db8::1") && !inNets(one, "192.168.1.1"));
});

test("TestWall: the shared screen only works from home; a person's own HA login isn't fenced", async () => {
  assert.equal((await call("/api/ha/wall", {})).statusCode, 200);
  const far = await call("/api/ha/wall", { client_ip: "8.8.8.8" });
  assert.equal(far.statusCode, 403);
  assert.match(far.json().error, /only works at home \(8\.8\.8\.8 isn't on the home network\)/);
  assert.equal((await call("/api/ha/wall", {}, { "x-forwarded-for": "198.51.100.7" })).statusCode, 403, "a reverse proxy's real client counts");
  assert.equal((await call("/api/ha/wall", {}, { "cf-connecting-ip": "192.168.1.5" })).statusCode, 403, "a tunnel is refused");
  assert.equal((await call("/api/ha/wall/note", { client_ip: "8.8.8.8", text: "hi" })).statusCode, 403, "writes too");
  assert.equal((await call("/api/ha/wall", { client_ip: "8.8.8.8", user_id: "ha-wiz" })).statusCode, 200, "Wizard on their own HA account");
});

test("TestWall: notes: anyone at the screen can leave one; a full board drops the oldest; they're logged", async () => {
  for (const t of ["Out of milk", "Robin: practice at 5", "Call Grandma"]) assert.equal((await call("/api/ha/wall/note", { text: t, screen: "kitchen" })).statusCode, 200);
  const r = await call("/api/ha/wall/note", { text: "Bins out tonight" });
  assert.deepEqual(r.json().notes.map((n: any) => n.text), ["Bins out tonight", "Call Grandma", "Robin: practice at 5"], "max 3: the oldest came off");
  assert.equal(r.json().note.by, "the family screen");
  assert.equal((await call("/api/ha/wall/note", { text: "x".repeat(201) })).statusCode, 400);
  const mine = await call("/api/ha/wall/note", { text: "Ring is ready", user_id: "ha-wiz" });
  assert.equal(mine.json().note.by, "Wizard");
  assert.equal(mine.json().note.color, "#7A4E2D", "a person's note in their colour");
  const done = await call("/api/ha/wall/note", { done: mine.json().note.id });
  assert.ok(!done.json().notes.some((n: any) => n.text === "Ring is ready"));
  assert.equal((await call("/api/ha/wall/note", { done: mine.json().note.id })).statusCode, 404);
  const v = (await call("/api/ha/wall", {})).json();
  assert.equal(v.notes.length, 2, "Ring is ready pushed one off, then came off itself");
  assert.ok(A.db.prepare("SELECT 1 FROM audit WHERE tool = 'wall_note' AND summary = 'Out of milk'").get(), "logged");
  // FAITH's own tools see the same board.
  const wiz = { scope: { kind: "person" as const, person: cfg.people[0] }, channel: "personal" as const, label: "wizard" };
  const seen = await A.agent.runTool(wiz, "note_board", {});
  assert.equal(seen.out.notes.length, 2);
});

test("TestWall: Zone Mode tells HA's script when a chore timer starts and ends", async () => {
  const v = (await call("/api/ha/wall", {})).json();
  assert.deepEqual(v.zone, { minutes: [10, 15], script: true });
  assert.equal((await call("/api/ha/wall/zone", { phase: "start", minutes: 7, chore: "Bins out" })).statusCode, 400, "only the set lengths");
  const r = await call("/api/ha/wall/zone", { phase: "start", minutes: 15, chore: "Bins out", person: "robin" });
  assert.deepEqual(r.json(), { ok: true, script: true });
  const s = ha.services.filter((x) => x.domain === "script").at(-1)!;
  assert.deepEqual(s.data, { entity_id: "script.zone_mode", variables: { phase: "start", chore: "Bins out", minutes: 15, person: "robin" } });
  await call("/api/ha/wall/zone", { phase: "end", chore: "Bins out", person: "robin" });
  assert.equal(ha.services.filter((x) => x.domain === "script").at(-1)!.data.variables.phase, "end");
});

test("TestWall: the idle photo screen shows the family account's pictures, never a person's own library", async () => {
  const r = (await call("/api/ha/wall/photos", {})).json();
  assert.deepEqual(r.photos.map((p: any) => p.id).sort(), [P(1), P(2)], "pictures, not videos");
  assert.equal(r.after_minutes, 5);
  assert.ok(immich.seen.filter((s) => s.path === "POST /search/random").every((s) => s.key === "k-family"));
  const one = (await call("/api/ha/wall/photo", { id: P(1) })).json();
  assert.equal(one.data, `data:image/jpeg;base64,${Buffer.from(`jpeg:${P(1)}`).toString("base64")}`);
  assert.equal((await call("/api/ha/wall/photo", { id: P(9) })).statusCode, 404, "Wizard's own photo isn't the family account's");
  assert.equal((await call("/api/ha/wall/photos", { client_ip: "8.8.8.8" })).statusCode, 403, "the photos are behind the fence too");
});

test("TestGoals: a person's goals file is theirs alone", async () => {
  const wiz = { scope: { kind: "person" as const, person: cfg.people[0] }, channel: "personal" as const, label: "wizard" };
  const house = { scope: { kind: "household" as const }, channel: "hub" as const, label: "kitchen" };
  const names = async (c: any) => (await A.registry.toolsFor(c)).tools.map((t) => t.name);
  assert.ok((await names(wiz)).includes("goals_update"));
  assert.ok(!(await names(house)).some((n) => n.startsWith("goals_")), "the shared screen has no goals tools");
  assert.ok(!(await names({ ...house, speaker: cfg.people[0], audience: "family" })).some((n) => n.startsWith("goals_")), "nor someone speaking at it");
  await A.agent.runTool(wiz, "goals_update", { section: "mission", text: "Build one homelab the whole family trusts." });
  await A.agent.runTool(wiz, "goals_update", { section: "goals", text: "Get Immich running again by January", mode: "add" });
  await A.agent.runTool(wiz, "goals_update", { section: "goals", text: "Teach Robin to solder", mode: "add" });
  const g = (await A.agent.runTool(wiz, "goals_read", {})).out;
  assert.equal(g.goals, "- Get Immich running again by January\n- Teach Robin to solder");
  const bad = await A.agent.runTool(wiz, "goals_update", { section: "secrets", text: "x" });
  assert.match(bad.out.error, /parts are mission/);
  // It reaches Wizard's own chat, short, and not the household's.
  const sys: string[] = [];
  script = (req) => { sys.push(String(req.messages[0].content)); return { content: "ok" }; };
  await A.agent.turn({ caller: wiz, text: "what should I work on tonight?" });
  await A.agent.turn({ caller: house, text: "what's for dinner?" });
  assert.match(sys[0], /working toward[\s\S]*Build one homelab/);
  assert.ok(!sys[1].includes("Build one homelab"));
  // Their own app reads and writes it with their own sign-in only.
  const tok = A.auth.addToken("client", "wiz-app", "wizard"), houseTok = A.auth.addToken("household", "house-app");
  const get = await A.app.inject({ method: "GET", url: "/api/me/goals", headers: { authorization: `Bearer ${tok}` } });
  assert.equal(get.json().mission, "Build one homelab the whole family trusts.");
  assert.equal((await A.app.inject({ method: "GET", url: "/api/me/goals", headers: { authorization: `Bearer ${houseTok}` } })).statusCode, 401);
  const put = await A.app.inject({ method: "PUT", url: "/api/me/goals", headers: { authorization: `Bearer ${tok}` }, payload: { challenges: "Too many projects" } });
  assert.equal(put.json().challenges, "Too many projects");
  script = () => ({ content: "ok" });
});

test("TestConfig: the private roster keeps the family's names out of faith.yaml", () => {
  const dir = mkdtempSync(join(tmpdir(), "faith-roster-"));
  writeFileSync(join(dir, "faith.yaml"), "model: { base_url: http://m }\npeople_file: family.yaml\n");
  writeFileSync(join(dir, "family.yaml"), "- id: wizard\n  name: Wizard\n  role: admin\n");
  assert.deepEqual(loadConfig(join(dir, "faith.yaml"), {}).people.map((p) => p.name), ["Wizard"]);
  // people.local.yaml next to faith.yaml is picked up without a line.
  const d2 = mkdtempSync(join(tmpdir(), "faith-roster-"));
  writeFileSync(join(d2, "faith.yaml"), "model: { base_url: http://m }\n");
  writeFileSync(join(d2, "people.local.yaml"), "people:\n  - { id: sam, name: Sam, role: parent }\n");
  assert.deepEqual(loadConfig(join(d2, "faith.yaml"), {}).people.map((p) => p.id), ["sam"]);
  // FAITH_PEOPLE names it too; two places is a mistake.
  writeFileSync(join(d2, "faith.yaml"), "model: { base_url: http://m }\npeople: [{ id: a, name: A, role: admin }]\n");
  assert.throws(() => loadConfig(join(d2, "faith.yaml"), {}), /The family is in two places/);
  writeFileSync(join(dir, "faith.yaml"), "model: { base_url: http://m }\npeople_file: nope.yaml\n");
  assert.throws(() => loadConfig(join(dir, "faith.yaml"), {}), /there's no .*nope\.yaml/);
});
