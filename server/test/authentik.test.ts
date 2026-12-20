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

test("the house tiers work as groups: household and family up to parent, friends and guests never", async () => {
  assert.equal((await me(gate("blake", "admin"))).json().id, "wizard");
  assert.equal((await me(gate("blake", "household"))).statusCode, 401, "household never opens an admin");
  assert.equal((await me(gate("madi", "household"))).json().id, "madi");
  assert.equal((await me(gate("madi", "family"))).json().id, "madi");
  assert.equal((await me(gate("kid", "family"))).json().id, "kid", "a kid keeps their kid role");
  assert.equal((await me(gate("madi", "friends|guests"))).statusCode, 401);
  assert.equal((await me(gate("kid", "guests"))).statusCode, 401);
  assert.equal((await me(gate("madi", "constructor|toString"))).statusCode, 401, "odd group names count for nothing");
});

test("the session cookie is secure only on https, so the LAN http address doesn't loop", async () => {
  const cfg = parseConfig({
    name: "Faith", model: { base_url: "http://127.0.0.1:9", model: "test" }, public_url: "https://faith.example.test",
    people: [{ id: "madi", name: "Madi", role: "parent" }],
  }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { FAITH_AUTHENTIK_GATE_SECRET: GATE } });
  try {
    const cookie = async (headers: Record<string, string>) =>
      ((await B.app.inject({ url: "/api/me", headers: { ...gate("madi", "family"), ...headers } })).cookies as any[]).find((x) => x.name === "faith_session");
    assert.equal((await cookie({ host: "192.168.1.5:8097" })).secure, undefined, "plain http on the LAN: not secure");
    assert.equal((await cookie({ host: "faith.example.test" })).secure, true, "the public https address: secure");
    assert.equal((await cookie({ host: "192.168.1.5:8097", "x-forwarded-proto": "https" })).secure, true, "https through the proxy: secure");
  } finally { await B.app.close(); }
});
