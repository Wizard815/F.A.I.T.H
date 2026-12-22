import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";

// The web app: the family app at /, the admin console at /admin (one page, two views), signed in
// through Authentik's gate or a password. The admin view is only a page: every admin call checks the role.
let A: App;
const dir = mkdtempSync(join(tmpdir(), "faith-web-"));
writeFileSync(join(dir, "index.html"), "<!doctype html><div id=root></div>");
const cfg = parseConfig({ model: { base_url: "http://127.0.0.1:9/v1" }, people: [{ id: "wizard", name: "Wizard", role: "admin", authentik: "blake" }, { id: "madi", name: "Madi", role: "parent" }] }, {});
before(async () => { A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { FAITH_AUTHENTIK_GATE_SECRET: "gate-secret-123" }, webDir: dir }); });
after(async () => { await A.app.close(); });

test("/ and /admin both serve the page; API paths stay JSON 404s", async () => {
  for (const url of ["/", "/admin", "/admin/people"]) {
    const r = await A.app.inject({ url });
    assert.equal(r.statusCode, 200, url);
    assert.match(r.body, /id=root/);
  }
  const api = await A.app.inject({ url: "/api/nothing-here" });
  assert.equal(api.statusCode, 404);
  assert.deepEqual(api.json(), { error: "Not found." });
});

test("Authentik's gate signs a family member in on the web page with their own session; admin calls still check the role", async () => {
  const gate = (user: string, groups: string) => ({ "x-authentik-gate": "gate-secret-123", "x-authentik-username": user, "x-authentik-groups": groups });
  const first = await A.app.inject({ url: "/", headers: gate("madi", "household") });
  const cookie = String(first.headers["set-cookie"] ?? "");
  assert.match(cookie, /=/, "a session cookie comes back with the page");
  const jar = cookie.split(";")[0];
  const s = (await A.app.inject({ url: "/api/session", headers: { cookie: jar } })).json();
  assert.equal(s.person.id, "madi");
  assert.equal((await A.app.inject({ url: "/api/admin/overview", headers: { cookie: jar } })).statusCode, 403, "a parent opens the family app, not the admin console");
  const wiz = String((await A.app.inject({ url: "/admin", headers: gate("blake", "admin") })).headers["set-cookie"] ?? "").split(";")[0];
  assert.equal((await A.app.inject({ url: "/api/session", headers: { cookie: wiz } })).json().person.role, "admin");
});
