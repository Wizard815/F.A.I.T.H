import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { parseConfig, ConfigError } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { fakeModel, fakeVoiceId } from "./fakes.js";

// Coinpile on a shared tablet: a signed-in person, their own face right now, and a page that closes with the sign-in.
let vid: Awaited<ReturnType<typeof fakeVoiceId>>, model: Awaited<ReturnType<typeof fakeModel>>, coin: Server, coinUrl = "", A: App, haTok = "";
let calls: { path: string; key?: string; body: any }[] = [], state = { open: true, waiting: false, idle_seconds: 1 }, answer: { status: number; body: any } | undefined;
const env: Record<string, string> = { COINPILE_SCREEN_KEY: "the-shared-key" };
const raw = (extra: any = {}) => ({
  model: { base_url: model?.url ?? "http://127.0.0.1:9/v1" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "jo", name: "Jo", role: "adult" }, { id: "robin", name: "Robin", role: "child" }],
  voice_id: { url: vid?.url ?? "http://127.0.0.1:9" }, face_id: {},
  hub: { devices: [
    { id: "kiosk1", name: "Kiosk 1", face_camera: "card", face_unlock: true },
    { id: "hall", name: "Hall", face_camera: "card" },
    { id: "door", name: "Door", face_camera: "camera.door" },
    { id: "family", name: "Family", face_camera: "card", people: [] },
    { id: "blind", name: "No camera" },
  ] },
  coinpile: { url: "https://coins.example.com", internal_url: coinUrl || "http://127.0.0.1:9", screens: ["kiosk1", "door"], people: ["wizard", "robin"] },
  ...extra,
});
before(async () => {
  vid = await fakeVoiceId(); model = await fakeModel(() => ({ content: "ok" }));
  coin = createServer((req, res) => {
    let s = ""; req.on("data", (d) => (s += d)); req.on("end", () => {
      const path = req.url!.replace("/screen/api/", "");
      if (path !== "status") /* FAITH's own check every 5 s asks this too */ calls.push({ path, key: req.headers.authorization, body: JSON.parse(s || "{}") });
      res.setHeader("content-type", "application/json");
      if (answer) { res.statusCode = answer.status; return res.end(JSON.stringify(answer.body)); }
      res.end(JSON.stringify(path === "ticket" ? { ticket: "one+use", view: `v${calls.length}` } : path === "status" ? state : { ended: true }));
    });
  });
  await new Promise<void>((r) => coin.listen(0, "127.0.0.1", r));
  coinUrl = `http://127.0.0.1:${(coin.address() as AddressInfo).port}`;
  const cfg = parseConfig(raw(), {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
  haTok = A.auth.addToken("ha", "homeassistant");
  for (const p of cfg.people) { await A.faces.enroll(p, Buffer.from(`face:${p.id}`), "image/jpeg"); A.auth.setPin(p.id, "4821"); }
});
after(async () => { await A.app.close(); vid.close(); model.close(); coin.close(); });
beforeEach(() => { calls = []; answer = undefined; state = { open: true, waiting: false, idle_seconds: 1 }; });

const H = (url: string, payload: any) => A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${haTok}` }, payload });
const pic = (text: string) => `data:image/jpeg;base64,${Buffer.from(text).toString("base64")}`;
const wait = () => new Promise((r) => setTimeout(r, 1550)); // one picture at a time
const tablet = (id: string) => ({ user_id: "ha-family", screen: id, device_token: A.auth.pair(A.auth.pairCode(id)).token });
const signIn = async (id: string, person: string) => {
  const t = tablet(id), r = await H("/api/ha/hub/signin", { ...t, person, pin: "4821" });
  assert.equal(r.statusCode, 200, r.body);
  return { ...t, hub_session: r.json().hub_session };
};
const money = (who: any, image?: string) => H("/api/ha/money", { ...who, ...(image ? { image } : {}) });

test("signed out: no Money button, and no link even with the right face", async () => {
  const t = tablet("kiosk1");
  assert.equal((await H("/api/ha/view", t)).json().hub, null);
  const r = await money(t, pic("face:wizard"));
  assert.equal(r.statusCode, 403); assert.match(r.body, /Sign in on this screen first/);
  assert.equal((await money({ user_id: "ha-family", screen: "kiosk1" }, pic("face:wizard"))).statusCode, 403, "not a paired tablet");
  assert.equal(calls.length, 0, "Coinpile was never asked");
});

test("signed in and seen: a one-use link; the wrong face, no face, or two faces: nothing", async () => {
  await wait();
  const me = await signIn("kiosk1", "wizard");
  assert.deepEqual((await H("/api/ha/view", me)).json().hub.money, { camera: true });
  assert.equal((await money(me)).statusCode, 400, "no picture"); await wait();
  assert.equal((await money(me, pic("nobody"))).statusCode, 403); await wait();
  assert.equal((await money(me, pic("face:wizard@200 face:jo@190"))).statusCode, 403); await wait();
  assert.equal(calls.length, 0);
  const r = await money(me, pic("face:wizard"));
  assert.equal(r.statusCode, 200, r.body);
  assert.deepEqual(r.json(), { url: "https://coins.example.com/screen#t=one%2Buse" });
  assert.deepEqual(calls, [{ path: "ticket", key: "Bearer the-shared-key", body: { person: "wizard", limited: false } }]);
  // Having been seen a moment ago doesn't count: every time is a new look.
  await wait();
  assert.equal((await money(me, pic("nobody"))).statusCode, 403);
  // Someone else's face: refused, and it signs the person out.
  await wait();
  assert.equal((await money(me, pic("face:jo"))).statusCode, 403);
  assert.equal((await H("/api/ha/view", me)).json().hub, null);
});

test("a card's steady look doesn't use up the check's turn", async () => {
  await wait();
  const me = await signIn("kiosk1", "wizard");
  await H("/api/ha/hub/face", { ...me, image: pic("face:wizard") });
  assert.equal((await money(me, pic("face:wizard"))).statusCode, 200);
});

test("only the people and screens listed; a kid's link is asked for as limited", async () => {
  await wait();
  const jo = await signIn("kiosk1", "jo");
  assert.equal((await H("/api/ha/view", jo)).json().hub.money, undefined);
  assert.equal((await money(jo, pic("face:jo"))).statusCode, 403);
  const hall = await signIn("hall", "wizard");
  assert.equal((await H("/api/ha/view", hall)).json().hub.money, undefined);
  assert.equal((await money(hall, pic("face:wizard"))).statusCode, 403);
  assert.equal(calls.length, 0);
  const kid = await signIn("kiosk1", "robin");
  assert.equal((await money(kid, pic("face:robin"))).statusCode, 200);
  assert.deepEqual(calls[0].body, { person: "robin", limited: true });
});

test("a screen with an HA camera: that camera must have seen them in the last seconds", async () => {
  const me = await signIn("door", "wizard");
  assert.deepEqual((await H("/api/ha/view", me)).json().hub.money, { camera: false });
  assert.equal((await money(me, pic("face:wizard"))).statusCode, 403, "a picture from the card doesn't count there");
  A.presence.saw("door", "wizard");
  assert.equal((await money(me)).statusCode, 200);
  (A.presence as any).states.get("door").faceAt -= 11_000;
  assert.equal((await money(me)).statusCode, 403);
});

test("signing out closes Coinpile; taps there keep the sign-in; a closed page is forgotten", async () => {
  for (let i = 0; i < 20 && A.coinpile.watching; i++) { state = { open: false, waiting: false, idle_seconds: 0 }; await A.coinpile.check(); }
  await wait(); state = { open: true, waiting: false, idle_seconds: 1 };
  const me = await signIn("kiosk1", "wizard");
  await money(me, pic("face:wizard"));
  const last = () => (A.db.prepare("SELECT last_activity FROM sessions WHERE device_id = 'ha:kiosk1'").get() as any)?.last_activity;
  const quiet = () => A.db.prepare("UPDATE sessions SET last_activity = last_activity - 60000 WHERE device_id = 'ha:kiosk1'").run();
  quiet(); const before = last();
  await A.coinpile.check(); assert.ok(last() > before, "a tap in Coinpile counts");
  state.idle_seconds = 40; quiet(); const still = last();
  await A.coinpile.check(); assert.equal(last(), still, "looking at it without tapping doesn't");
  calls = [];
  await H("/api/ha/hub/signout", me);
  await new Promise((r) => setTimeout(r, 100));
  assert.deepEqual(calls.map((c) => c.path), ["end"]);
  assert.equal(A.coinpile.watching, 0);
  // Idle past the limit ends it the same way.
  await wait();
  const again = await signIn("kiosk1", "wizard"); await money(again, pic("face:wizard"));
  A.db.prepare("UPDATE sessions SET last_activity = 0 WHERE device_id = 'ha:kiosk1'").run(); calls = [];
  await A.coinpile.check(); assert.deepEqual(calls.map((c) => c.path), ["end"]);
});

test("Coinpile's refusals come back in plain words, without its key", async () => {
  await wait();
  const me = await signIn("kiosk1", "wizard");
  answer = { status: 401, body: { detail: "wrong screen key" } };
  let r = await money(me, pic("face:wizard"));
  assert.equal(r.statusCode, 502); assert.match(r.body, /COINPILE_SCREEN_KEY has to be the same/); assert.doesNotMatch(r.body, /the-shared-key/);
  answer = { status: 409, body: { detail: "that person has to sign in to Coinpile again on their own device first" } };
  await wait(); r = await money(me, pic("face:wizard"));
  assert.equal(r.statusCode, 403); assert.match(r.body, /sign in to Coinpile again/);
});

test("config: screens need a face and people who sign in; nobody is assumed; off without the block", () => {
  const c = (x: any) => () => parseConfig(raw({ coinpile: { url: "https://c.example.com", screens: ["kiosk1"], people: ["wizard"], ...x } }), {});
  assert.doesNotThrow(c({}));
  for (const [x, m] of [[{ screens: ["blind"] }, /can't see faces/], [{ screens: ["family"] }, /nobody signs in/], [{ screens: ["nope"] }, /no screen/], [{ people: [] }, /Nobody is assumed/], [{ people: ["x"] }, /no one with the id/], [{ url: "coins" }, /coinpile.url/], [{ url: "https://c.example.com/x" }, /nothing after it/]] as [any, RegExp][])
    assert.throws(c(x), (e: any) => e instanceof ConfigError && m.test(e.message), JSON.stringify(x));
  assert.equal(parseConfig(raw({ coinpile: undefined }), {}).coinpile, undefined);
});
