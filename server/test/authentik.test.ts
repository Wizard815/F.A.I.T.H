import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";

const GATE = "gate-secret-0123456789abcdef";
let A: App;
before(async () => {
  const cfg = parseConfig({
    name: "Faith", model: { base_url: "http://127.0.0.1:9", model: "test" },
    people: [{ id: "wizard", name: "Wizard", role: "admin", authentik: "blake" }, { id: "madi", name: "Madi", role: "parent" }, { id: "kid", name: "Kid", role: "kid-lite" }],
    hub: { devices: [{ id: "kitchen", name: "Kitchen" }] },
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { FAITH_AUTHENTIK_GATE_SECRET: GATE } });
});
after(async () => { await A.app.close(); });

const me = (headers: Record<string, string>, cookies?: Record<string, string>) => A.app.inject({ url: "/api/me", headers, cookies });
const gate = (user: string, groups: string) => ({ "x-authentik-gate": GATE, "x-authentik-username": user, "x-authentik-groups": groups });

test("Authentik headers without the gate secret sign nobody in", async () => {
  assert.equal((await me({ "x-authentik-username": "blake", "x-authentik-groups": "admin" })).statusCode, 401);
  assert.equal((await me({ ...gate("blake", "admin"), "x-authentik-gate": "wrong" })).statusCode, 401);
});

test("a person matched by authentik: (or id) gets their own session", async () => {
  const r = await me(gate("blake", "authentik Admins|admin"));
  assert.equal(r.statusCode, 200, r.body);
  assert.equal(r.json().id, "wizard");
  const c = (r.cookies as any[]).find((x) => x.name === "faith_session");
  assert.ok(c?.value, "a session cookie is set");
  assert.equal((await me({}, { faith_session: c.value })).json().id, "wizard", "the cookie works on its own");
  assert.equal((await me(gate("madi", "parent"))).json().id, "madi");
});

test("an Authentik group lower than the FAITH role opens nothing", async () => {
  assert.equal((await me(gate("blake", "kid-pro"))).statusCode, 401);
  assert.equal((await me(gate("madi", "kid-lite"))).statusCode, 401);
  assert.equal((await me(gate("kid", "kid-lite"))).json().id, "kid");
});

test("unknown Authentik users and paired screens are left alone", async () => {
  assert.equal((await me(gate("stranger", "admin"))).statusCode, 401);
  const code = A.auth.pairCode("kitchen");
  const p = await A.app.inject({ method: "POST", url: "/api/pair", payload: { code } });
  const dev = (p.cookies as any[]).find((x) => x.name === "faith_device").value;
  const r = await me(gate("blake", "admin"), { faith_device: dev });
  assert.equal(r.statusCode, 401, "a family screen keeps its own PIN sign-in");
});
