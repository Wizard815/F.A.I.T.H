import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { fakeHa, fakeModel } from "./fakes.js";

// FAITH's apps (docs/clients.md): Android, desktop and D.A.S.H sign in once as
// one person, count as that person's own screen (so they can say Yes), and
// fetch what FAITH sent them from the inbox.
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App;
let script: (req: any) => any = () => ({ content: "ok" });
before(async () => {
  ha = await fakeHa({ "lock.front_door": { state: "locked", attributes: { friendly_name: "Front door" } } });
  model = await fakeModel((req) => script(req));
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "sam", name: "Sam", role: "adult" }, { id: "robin", name: "Robin", role: "child" }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", expose: { domains: ["lock"] } }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  A.auth.setPassword("sam", "correct horse battery");
});
after(async () => { await A.app.close(); ha.close(); model.close(); });
const sse = (body: string) => body.split("\n\n").filter((l) => l.startsWith("data:")).map((l) => JSON.parse(l.slice(5)));
const as = (token: string) => ({ authorization: `Bearer ${token}` });
let app = "";

test("an app signs in once with a password and gets a client token for that person", async () => {
  assert.equal((await A.app.inject({ method: "POST", url: "/api/auth/client", payload: { person: "sam", password: "wrong", name: "Pixel 8" } })).statusCode, 401);
  const r = (await A.app.inject({ method: "POST", url: "/api/auth/client", payload: { person: "sam", password: "correct horse battery", name: "Pixel 8" } })).json();
  assert.match(r.token, /^fapp_/); assert.match(r.name, /^sam-pixel-8-/);
  app = r.token;
  const me = (await A.app.inject({ url: "/api/me", headers: as(app) })).json();
  assert.equal(me.id, "sam");
  const list = (await A.app.inject({ url: "/api/me/clients", headers: as(app) })).json();
  assert.deepEqual(list.map((c: any) => [c.name, c.this_one]), [[r.name, true]]);
});

test("an app can say Yes to a lock; a plain API token can't", async () => {
  let k = 0;
  script = () => (k++ % 2 === 0 ? { tool_calls: [{ name: "home_control", args: { entity_id: "lock.front_door", service: "unlock" } }] } : { content: "Tap Yes to unlock." });
  const ev = sse((await A.app.inject({ method: "POST", url: "/api/chat", headers: as(app), payload: { text: "unlock the front door" } })).body);
  const confirm = ev.find((e: any) => e.type === "confirm");
  assert.ok(confirm, "held for a Yes on the app");
  assert.equal(ha.states["lock.front_door"].state, "locked");
  const yes = await A.app.inject({ method: "POST", url: `/api/chat/confirm/${confirm.id}`, headers: as(app), payload: { approve: true } });
  assert.equal(yes.statusCode, 200, yes.body);
  assert.deepEqual([ha.services.at(-1)!.domain, ha.services.at(-1)!.service, ha.services.at(-1)!.data.entity_id], ["lock", "unlock", "lock.front_door"], "unlocked after the Yes on the app");
  ha.states["lock.front_door"].state = "locked";
  const n = ha.services.length;
  const api = A.auth.addToken("person", "sam-script", "sam");
  const ev2 = sse((await A.app.inject({ method: "POST", url: "/api/chat", headers: as(api), payload: { text: "unlock the front door" } })).body);
  assert.ok(!ev2.some((e: any) => e.type === "confirm"), "a script's token isn't anyone's screen");
  assert.equal(ha.services.length, n, "and nothing was unlocked");
});

test("the inbox: what FAITH sends a person waits for their apps, and a long poll wakes for new ones", async () => {
  await A.notifier.send("sam", "Your week is planned: tacos on Monday.");
  await A.notifier.send("parents", "The washing is done.");
  await A.notifier.send("robin", "Robin's own note.");
  const first = (await A.app.inject({ url: "/api/inbox", headers: as(app) })).json();
  assert.deepEqual(first.items.map((i: any) => i.text), ["Your week is planned: tacos on Monday.", "The washing is done."], "Sam's and the parents', not Robin's");
  const t0 = Date.now();
  const waiting = A.app.inject({ url: `/api/inbox?after=${first.last}&wait=5`, headers: as(app) });
  setTimeout(() => { void A.notifier.send("sam", "Front door: It's Robin."); }, 600);
  const next = (await waiting).json();
  assert.deepEqual(next.items.map((i: any) => i.text), ["Front door: It's Robin."]);
  assert.ok(Date.now() - t0 < 4000, "woke up when it arrived");
  assert.equal((await A.app.inject({ url: "/api/inbox" })).statusCode, 401);
});

test("a message to someone with an app signed in counts as reaching them; without one it doesn't", async () => {
  assert.deepEqual(await A.notifier.send("sam", "Dinner's ready."), ["app:sam"], "Sam's phone reads the inbox");
  assert.deepEqual(await A.notifier.send("robin", "Bath time."), [], "Robin has no app, chat or phone: not reached");
  // Home Assistant's notify through FAITH: no error for a person whose phone has the app.
  const haTok = A.auth.addToken("ha", "test-ha");
  const ok = await A.app.inject({ method: "POST", url: "/api/ha/send", headers: as(haTok), payload: { to: "sam", message: "Front door: the courier." } });
  assert.equal(ok.statusCode, 200);
  assert.deepEqual(ok.json().sent_to, ["app:sam"]);
  const no = await A.app.inject({ method: "POST", url: "/api/ha/send", headers: as(haTok), payload: { to: "robin", message: "Bath time." } });
  assert.equal(no.statusCode, 400);
  assert.match(no.json().error, /Couldn't reach Robin|Couldn't reach robin/);
  // By name, to the parents' chat (no chat set up: Sam's app still counts), and after the app is removed.
  assert.equal((await A.app.inject({ method: "POST", url: "/api/ha/send", headers: as(haTok), payload: { to: "Sam", message: "By name." } })).statusCode, 200);
  assert.deepEqual(await A.notifier.send("parents", "The washing is done."), ["app:sam"]);
  const extra = A.auth.addToken("client", "sam-old-tablet", "sam");
  A.auth.revokeToken("sam-old-tablet");
  assert.ok(extra);
  const names = A.auth.tokens().filter((t: any) => t.kind === "client" && t.person_id === "sam").map((t: any) => t.name);
  for (const n of names) A.auth.revokeToken(n);
  assert.deepEqual(await A.notifier.send("sam", "Nobody to read this."), [], "no app left: not reached");
  app = A.auth.addToken("client", "sam-pixel-again", "sam"); // later tests sign in as Sam's app
});

test("a voice layout asks for a spoken answer: a few plain sentences", async () => {
  let seen: any;
  script = (req) => { seen = req; return { content: "Tacos tonight." }; };
  await A.app.inject({ method: "POST", url: "/api/chat", headers: as(app), payload: { text: "what's for dinner?", spoken: true } });
  assert.match(seen.messages[0].content, /read aloud to them.*one to three plain sentences/);
  await A.app.inject({ method: "POST", url: "/api/chat", headers: as(app), payload: { text: "what's for dinner?" } });
  assert.doesNotMatch(seen.messages[0].content, /read aloud to them/);
});

test("removing an app ends its token", async () => {
  const name = (await A.app.inject({ url: "/api/me/clients", headers: as(app) })).json()[0].name;
  assert.equal((await A.app.inject({ method: "DELETE", url: `/api/me/clients/${name}`, headers: as(app) })).json().ok, true);
  assert.equal((await A.app.inject({ url: "/api/me", headers: as(app) })).statusCode, 401);
  const dash = A.auth.addToken("client", "wizard-dash", "wizard");
  assert.equal((await A.app.inject({ url: "/api/me", headers: as(dash) })).json().id, "wizard", "D.A.S.H: a client token made with the CLI");
});

test("Overseer reads the action log with an admin's person token; nobody else's token does, and it can't change anything", async () => {
  const admin = A.auth.addToken("person", "overseer", "wizard");
  const r = await A.app.inject({ url: "/api/admin/audit", headers: as(admin) });
  assert.equal(r.statusCode, 200, r.body);
  assert.ok(Array.isArray(r.json()));
  const notAdmin = A.auth.addToken("person", "sam-reader", "sam");
  assert.equal((await A.app.inject({ url: "/api/admin/audit", headers: as(notAdmin) })).statusCode, 403);
  const house = A.auth.addToken("household", "kitchen-script");
  assert.equal((await A.app.inject({ url: "/api/admin/audit", headers: as(house) })).statusCode, 401);
  assert.equal((await A.app.inject({ url: "/api/admin/devices", headers: as(admin) })).statusCode, 401, "the token reads the log, not the rest of the admin console");
});

test("an action-log token reads the action log and nothing else: no /mcp, no faith_ask, no chat, no admin", async () => {
  const log = A.auth.addToken("audit", "overseer-log");
  assert.match(log, /^faudit_/);
  const r = await A.app.inject({ url: "/api/admin/audit", headers: as(log) });
  assert.equal(r.statusCode, 200, r.body);
  assert.ok(Array.isArray(r.json()));
  const mcp = (body: any) => A.app.inject({ method: "POST", url: "/mcp", headers: { ...as(log), accept: "application/json, text/event-stream" }, payload: body });
  assert.equal((await mcp({ jsonrpc: "2.0", id: 1, method: "tools/list" })).statusCode, 401, "no tools at all");
  assert.equal((await mcp({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "faith_ask", arguments: { question: "what's in my bank account?" } } })).statusCode, 401, "can't ask FAITH");
  assert.equal((await A.app.inject({ method: "POST", url: "/v1/chat/completions", headers: as(log), payload: { model: "faith", messages: [{ role: "user", content: "balances?" }] } })).statusCode, 401, "can't chat");
  assert.equal((await A.app.inject({ url: "/v1/models", headers: as(log) })).statusCode, 401);
  for (const url of ["/api/me", "/api/admin/tokens", "/api/admin/devices"]) assert.equal((await A.app.inject({ url, headers: as(log) })).statusCode, 401, url);
  assert.equal((await A.app.inject({ method: "POST", url: "/api/chat", headers: as(log), payload: { text: "balances?" } })).statusCode, 401);
  assert.equal(A.auth.tokens().find((t: any) => t.name === "overseer-log").kind, "audit");
  assert.ok(A.auth.revokeToken("overseer-log"));
  assert.equal((await A.app.inject({ url: "/api/admin/audit", headers: as(log) })).statusCode, 401, "revoked");
  assert.throws(() => A.auth.addToken("bogus" as any, "x"), /Token kinds/);
});
