import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, ConfigError } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { fakeHa, fakeMcp, fakeModel, fakeVoiceId } from "./fakes.js";

// FAITH's own face ID (face_id:, the voiceid service's /face), screens bound to some of the family
// (people:, group:), and a group screen's shared view using the group's own wiki token.
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, vid: Awaited<ReturnType<typeof fakeVoiceId>>;
let wiki: Awaited<ReturnType<typeof fakeMcp>>, A: App, haTok = "";
const cameras: Record<string, Buffer> = {};
const WHO: Record<string, string> = {
  "w-house": "You are acting for: FAITH (shared, id faith).",
  "w-kitchen": "You are acting for: Kitchen (shared, id kitchen-household).",
  "w-wizard": "You are acting for: Wizard (member, id wizard).",
};
const env: Record<string, string> = { HA: "ha", W_H: "w-house", W_G_HOUSEHOLD: "w-kitchen", W_WIZARD: "w-wizard" };
const raw = (extra: any = {}) => ({
  model: { base_url: "http://127.0.0.1:9/v1" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "jo", name: "Jo", role: "adult" }, { id: "sam", name: "Sam", role: "adult" }, { id: "robin", name: "Robin", role: "child" }],
  groups: [{ id: "household", name: "Household", members: ["wizard", "jo"] }],
  voice_id: { url: "http://127.0.0.1:9" },
  face_id: { threshold: 0.5 },
  hub: { devices: [
    { id: "kiosk1", name: "Kiosk 1", group: "household", face_camera: "card", face_unlock: true },
    { id: "kiosk2", name: "Kiosk 2", face_camera: "card" },
    { id: "door", name: "Front door", face_camera: "camera.front_door", presence_entity: "binary_sensor.door_person" },
  ] },
  ...extra,
});

before(async () => {
  ha = await fakeHa({ "binary_sensor.door_person": { state: "off" } }, { cameras });
  model = await fakeModel(() => ({ content: "ok" }));
  vid = await fakeVoiceId();
  wiki = await fakeMcp([
    { name: "whoami", readOnly: true, run: (_a, t) => WHO[t] ?? "who?" },
    { name: "notes_search", readOnly: true, run: () => ({ results: [] }) },
  ]);
  const r = raw({ connectors: [
    { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", fast_path: false },
    { id: "wiki", type: "mcp", url: wiki.url, household_token_env: "W_H", person_token_env: "W_{ID}", group_token_env: "W_G_{ID}" },
  ] });
  r.model.base_url = model.url; r.voice_id.url = vid.url;
  const cfg = parseConfig(r, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
  haTok = A.auth.addToken("ha", "homeassistant");
});
after(async () => { await A.app.close(); ha.close(); model.close(); vid.close(); wiki.close(); });

const H = (url: string, payload: any) => A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${haTok}` }, payload });
const screen = (id: string) => ({ user_id: "ha-family", screen: id, device_token: A.auth.pair(A.auth.pairCode(id)).token });
const pic = (text: string) => `data:image/jpeg;base64,${Buffer.from(text).toString("base64")}`;
const person = (id: string) => A.registry["cfg"]().people.find((p: any) => p.id === id)!;
const wait = () => new Promise((r) => setTimeout(r, 1600)); // the card's one-frame-at-a-time limit

test("config: face_id needs voice_id, face_camera needs face_id, groups are checked", () => {
  assert.throws(() => parseConfig({ ...raw(), voice_id: undefined }, {}), (e: any) => e instanceof ConfigError && /face_id needs voice_id.url/.test(e.message));
  assert.throws(() => parseConfig({ ...raw(), face_id: undefined }, {}), (e: any) => e instanceof ConfigError && /face_camera needs face_id/.test(e.message));
  assert.throws(() => parseConfig(raw({ hub: { devices: [{ id: "k", face_camera: "rtsp://x" }] } }), {}), /must be card .* or a camera entity/);
  assert.throws(() => parseConfig(raw({ groups: [{ id: "us", members: ["wizard", "nobody"] }] }), {}), /groups.us.members: no one with the id "nobody"/);
  assert.throws(() => parseConfig(raw({ groups: [{ id: "sam", members: ["wizard"] }] }), {}), /a person has that id too/);
  assert.throws(() => parseConfig(raw({ hub: { devices: [{ id: "k", group: "nope" }] } }), {}), /no group "nope"/);
  assert.throws(() => parseConfig(raw({ hub: { devices: [{ id: "k", people: ["ghost"] }] } }), {}), /hub.devices.k.people: no one with the id "ghost"/);
  const c = parseConfig(raw(), {});
  assert.deepEqual(c.hub.devices[0].people, ["wizard", "jo"], "a group screen knows the group's members");
  assert.equal(c.hub.devices[1].people, undefined, "no people: everyone");
  assert.deepEqual(parseConfig(raw({ hub: { devices: [{ id: "k", group: "household", people: [] }] } }), {}).hub.devices[0].people, [], "people: [] wins over the group: nobody signs in");
  // voice_and_face works with FAITH's own face ID too (it used to need face_entity).
  assert.doesNotThrow(() => parseConfig(raw({ hub: { devices: [{ id: "k", face_camera: "card", face_unlock: true, voice_and_face: true }] } }), {}));
});

test("teaching a face: one face per picture, a few kept per person, only numbers stored", async () => {
  for (const id of ["wizard", "jo", "sam", "robin"]) await A.faces.enroll(person(id), Buffer.from(`face:${id}`), "image/jpeg");
  await assert.rejects(A.faces.enroll(person("sam"), Buffer.from("nobody here"), "image/jpeg"), /No face in that picture/);
  await assert.rejects(A.faces.enroll(person("sam"), Buffer.from("face:sam face:robin"), "image/jpeg"), /2 faces.*only Sam in view/);
  for (let i = 0; i < 15; i++) await A.faces.enroll(person("robin"), Buffer.from("face:robin"), "image/jpeg");
  assert.equal(A.faces.count("robin"), 12, "keeps the newest 12 (face_id.keep)");
  const row = A.db.prepare("SELECT print FROM faceprints LIMIT 1").get() as any;
  assert.ok(Array.isArray(JSON.parse(row.print)), "a list of numbers, never the picture");
});

test("the tablet's camera: the card's frame suggests who's there, among the screen's people only", async () => {
  const K = screen("kiosk1");
  const people = (await H("/api/ha/hub/people", K)).json();
  assert.deepEqual(people.people.map((p: any) => p.id), ["wizard", "jo"], "Kiosk 1 shows only the Household");
  assert.equal(people.face_scan, true);
  let r = await H("/api/ha/hub/face", { ...K, image: pic("face:jo") });
  assert.equal(r.statusCode, 200, r.body);
  assert.equal(r.json().suggested, "jo");
  assert.equal((await H("/api/ha/hub/people", K)).json().suggested, "jo");
  // Sam isn't one of Kiosk 1's people: their face doesn't count there, and an earlier sighting stops counting.
  await wait();
  r = await H("/api/ha/hub/face", { ...K, image: pic("face:sam") });
  assert.equal(r.json().suggested, null);
  assert.equal((await H("/api/ha/hub/people", K)).json().suggested, null);
  // Two people the same size in view: nobody (a passer-by can't speak for the person at the screen).
  await wait();
  assert.equal((await H("/api/ha/hub/face", { ...K, image: pic("face:wizard@200 face:jo@190") })).json().suggested, null);
  // The one close to the screen is clearly bigger: them.
  await wait();
  assert.equal((await H("/api/ha/hub/face", { ...K, image: pic("face:wizard@300 face:sam@80") })).json().suggested, "wizard");
  // Too fast: one frame at a time.
  assert.equal((await H("/api/ha/hub/face", { ...K, image: pic("face:wizard") })).statusCode, 429);
});

test("face sign-in on a face_unlock screen uses FAITH's own match; others need a PIN", async () => {
  const K = screen("kiosk1");
  await wait();
  await H("/api/ha/hub/face", { ...K, image: pic("face:wizard") });
  const ok = await H("/api/ha/hub/signin", { ...K, person: "wizard", face: true });
  assert.equal(ok.statusCode, 200, ok.body);
  assert.equal((await H("/api/ha/hub/signin", { ...K, person: "jo", face: true })).statusCode, 401, "the camera sees Wizard, not Jo");
  // Sam isn't bound to Kiosk 1: no sign-in there at all.
  A.auth.setPin("sam", "4321");
  const sam = await H("/api/ha/hub/signin", { ...K, person: "sam", pin: "4321" });
  assert.equal(sam.statusCode, 404, "not one of this screen's people");
});

test("the card's camera only where face_camera is card, and only on a paired screen", async () => {
  const unpaired = await H("/api/ha/hub/face", { user_id: "ha-family", screen: "kiosk2", image: pic("face:sam") });
  assert.equal(unpaired.statusCode, 403);
  assert.match(unpaired.json().error, /isn't paired/);
  const door = screen("door");
  assert.equal((await H("/api/ha/hub/face", { ...door, image: pic("face:sam") })).statusCode, 403, "the door uses its HA camera, not the card");
  const bad = await H("/api/ha/hub/face", { ...screen("kiosk2"), image: "not a picture" });
  assert.equal(bad.statusCode, 400);
});

test("FAITH's web app on a paired screen: the browser's frames suggest who's there; someone else's face signs the person out", async () => {
  const P = (url: string, cookie: Record<string, string>, payload: any = {}) => A.app.inject({ method: "POST", url, cookies: cookie, payload });
  assert.equal((await P("/api/hub/face", {}, { image: pic("face:jo") })).statusCode, 403, "not a paired screen");
  const pair = await A.app.inject({ method: "POST", url: "/api/pair", payload: { code: A.auth.pairCode("kiosk1") } });
  const dev = { faith_device: String(pair.cookies.find((c: any) => c.name === "faith_device")!.value) };
  const ses0 = (await A.app.inject({ url: "/api/session", cookies: dev })).json();
  assert.equal(ses0.face_scan, true);
  assert.equal(ses0.household, true);
  await wait();
  const r = await P("/api/hub/face", dev, { image: pic("face:wizard") });
  assert.equal(r.statusCode, 200, r.body);
  assert.equal(r.json().suggested, "wizard");
  const inn = await P("/api/auth/face", dev, { person: "wizard" });
  assert.equal(inn.statusCode, 200, inn.body);
  const both = { ...dev, faith_session: String(inn.cookies.find((c: any) => c.name === "faith_session")!.value) };
  assert.equal((await A.app.inject({ url: "/api/session", cookies: both })).json().person.id, "wizard");
  await wait();
  await P("/api/hub/face", both, { image: pic("face:jo") });
  const after = (await A.app.inject({ url: "/api/session", cookies: both })).json();
  assert.equal(after.person, null, "Jo stepped up: Wizard is signed out");
  assert.equal(after.household, true);
});

test("an HA camera (face_camera: camera.*): snapshots only while someone's there", async () => {
  cameras["camera.front_door"] = Buffer.from("face:robin");
  const before = vid.faces.calls;
  await A.presence.poll();
  assert.equal(vid.faces.calls, before, "nobody there: no snapshot");
  assert.equal(A.presence.face("door"), undefined);
  // The presence sensor says someone's there: FAITH looks.
  A.presence.set("door", true);
  await A.presence.scanCameras();
  assert.equal(vid.faces.calls, before + 1);
  assert.equal(A.presence.face("door"), "robin");
  // A second poll right away doesn't take another picture (face_id.every_s).
  await A.presence.scanCameras();
  assert.equal(vid.faces.calls, before + 1);
});

test("teach my face and voice: only the person signed in on that screen, for themselves", async () => {
  const K = screen("kiosk2");
  const no = await H("/api/ha/hub/teach", { ...K, kind: "face", image: pic("face:sam") });
  assert.equal(no.statusCode, 403);
  assert.match(no.json().error, /Sign in on this screen first/);
  A.auth.setPin("sam", "4321");
  const s = (await H("/api/ha/hub/signin", { ...K, person: "sam", pin: "4321" })).json();
  const n = A.faces.count("sam");
  const r = await H("/api/ha/hub/teach", { ...K, hub_session: s.hub_session, kind: "face", image: pic("face:sam") });
  assert.equal(r.statusCode, 200, r.body);
  assert.equal(r.json().person, "sam");
  assert.equal(A.faces.count("sam"), n + 1);
  const v = await H("/api/ha/hub/teach", { ...K, hub_session: s.hub_session, kind: "voice", audio: Buffer.from("voice:sam").toString("base64"), mime: "audio/webm" });
  assert.equal(v.statusCode, 200, v.body);
  assert.equal(v.json().kind, "voice");
  assert.equal(A.voices.status().find((x) => x.person === "sam")?.samples, 1);
});

test("voice ID on a group screen only picks among that screen's people", async () => {
  await A.voices.enroll(person("sam"), Buffer.from("voice:sam"), "audio/webm");
  const print = await A.voices.embed(Buffer.from("voice:sam"), "audio/webm");
  assert.equal(A.voices.match(print)?.person.id, "sam");
  assert.equal(A.voices.match(print, ["wizard", "jo"]), undefined, "Sam isn't one of Kiosk 1's people");
});

test("a group screen's shared view uses the group's token; other screens and people keep theirs", async () => {
  const tokens = async (caller: any) => {
    wiki.seen.length = 0;
    const t = (await A.registry.toolsFor(caller)).tools.filter((x) => x.name.startsWith("wiki_"));
    return { n: t.length, tokens: [...new Set(wiki.seen.map((s) => s.token))] };
  };
  const kiosk1 = { scope: { kind: "household" as const }, channel: "ha" as const, deviceId: "ha:kiosk1", group: "household", label: "kiosk1" };
  const kiosk2 = { scope: { kind: "household" as const }, channel: "ha" as const, deviceId: "ha:kiosk2", label: "kiosk2" };
  const wizard = { scope: { kind: "person" as const, person: person("wizard") }, channel: "ha" as const, label: "wizard" };
  const g = await tokens(kiosk1);
  assert.ok(g.n > 0); assert.deepEqual(g.tokens, ["w-kitchen"]);
  const h = await tokens(kiosk2);
  assert.ok(h.n > 0); assert.deepEqual(h.tokens, ["w-house"]);
  assert.deepEqual((await tokens(wizard)).tokens, ["w-wizard"]);
  // The screen's caller really carries the group (the HA card's view).
  const view = await H("/api/ha/view", screen("kiosk1"));
  assert.equal(view.statusCode, 200, view.body);
  // A group token that's someone's own would show private notes on a shared screen: no wiki at all.
  env.W_G_HOUSEHOLD = "w-wizard";
  try {
    const bad = await tokens({ ...kiosk1, deviceId: "ha:kiosk1b" });
    assert.equal(bad.n, 0);
  } finally { env.W_G_HOUSEHOLD = "w-kitchen"; }
});

test("faces off in the service: a plain error that says what to do", async () => {
  vid.faces.on = false;
  try {
    await assert.rejects(A.faces.enroll(person("sam"), Buffer.from("face:sam"), "image/jpeg"), /no face models.*Rebuild its image/);
  } finally { vid.faces.on = true; }
});
