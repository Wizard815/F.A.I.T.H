/** Face and voice ID end to end, with the real voiceid service and real photos.
 *
 *  1. Start voiceid (with its face models): cd voiceid && python server.py
 *  2. Put photos in a folder, one subfolder per person (its name is their id), 10 or more each.
 *     Subfolders starting with "guest" are people FAITH never learns: it should never name them.
 *  3. From the repo root:
 *       VOICEID_URL=http://127.0.0.1:8099 FACES=/path/to/people node --import tsx server/scripts/demo-faces.ts
 *     Optional: TWO=<a photo with two people side by side>, VOICES=1 (needs espeak-ng: synthetic voices).
 *
 *  It teaches each person's first ENROLL (4) photos through the tablet card's "Teach FAITH me",
 *  matches the rest, then walks the kitchen tablet: who's there, sign in by face, a stranger,
 *  two people, voice and face together. Home Assistant and the model are fakes; faces and voices are real. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { parseConfig } from "../src/config.js";
import { buildApp } from "../src/app.js";
import { fakeHa, fakeModel } from "../test/fakes.js";

const DIR = process.env.FACES, VID = process.env.VOICEID_URL || "http://127.0.0.1:8099", ENROLL = Number(process.env.ENROLL || 4);
if (!DIR) { console.error("Set FACES to a folder of people (one subfolder each)."); process.exit(2); }
const folders = readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const known = folders.filter((f) => !f.startsWith("guest")), guests = folders.filter((f) => f.startsWith("guest"));
if (known.length < 2) { console.error("Need at least two people (subfolders not starting with guest)."); process.exit(2); }
const photos = (f: string) => readdirSync(join(DIR, f)).filter((x) => /\.(jpe?g|png|webp)$/i.test(x)).sort().map((x) => join(DIR, f, x));
const dataUrl = (file: string) => `data:image/${/\.png$/i.test(file) ? "png" : /\.webp$/i.test(file) ? "webp" : "jpeg"};base64,${readFileSync(file).toString("base64")}`;
const [p1, p2] = known;

const ha = await fakeHa({ "lock.front_door": { state: "locked", attributes: { friendly_name: "Front door" } } });
const model = await fakeModel(() => ({ content: "Okay." }));
const cfg = parseConfig({
  model: { base_url: model.url },
  people: known.map((id, i) => ({ id, name: id[0].toUpperCase() + id.slice(1), role: i === 0 ? "admin" : i === 1 ? "parent" : "kid-pro" })),
  groups: [{ id: "household", name: "Household", members: [p1, p2] }],
  voice_id: { url: VID },
  face_id: {},
  connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", fast_path: false }],
  hub: { devices: [
    { id: "kitchen", name: "Kitchen", ha_user_id: "kiosk-1", group: "household", face_camera: "card", face_unlock: true, voice_and_face: true },
    { id: "hall", name: "Hall", ha_user_id: "kiosk-hall", face_camera: "card" },
  ] },
}, {});
const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
const tok = A.auth.addToken("ha", "homeassistant");
const H = async (path: string, body: any) => { const r = await A.app.inject({ method: "POST", url: path, headers: { authorization: `Bearer ${tok}` }, payload: body }); return { status: r.statusCode, ...(r.json() as any) }; };
const kitchen = { user_id: "kiosk-1", screen: "kitchen" }, hall = { user_id: "kiosk-hall", screen: "hall" };
const pause = () => new Promise((r) => setTimeout(r, 1600)); // the card's one frame at a time
let fails = 0;
const check = (ok: boolean, what: string) => { console.log(`${ok ? "  ok  " : "  FAIL"} ${what}`); if (!ok) fails++; };

console.log(`\nTeaching ${known.length} people (${ENROLL} photos each) on the hall tablet, signed in with their PIN:`);
for (const id of known) {
  A.auth.setPin(id, "2468");
  const s = await H("/api/ha/hub/signin", { ...hall, person: id, pin: "2468" });
  for (const f of photos(id).slice(0, ENROLL)) {
    const r = await H("/api/ha/hub/teach", { ...hall, hub_session: s.hub_session, kind: "face", image: dataUrl(f) });
    if (r.status !== 200) console.log(`    ${id}: ${f.split("/").pop()}: ${r.error}`);
  }
  await H("/api/ha/hub/signout", { hub_session: s.hub_session });
  console.log(`  ${id}: ${A.faces.count(id)} face prints`);
}

console.log("\nMatching the other photos (everyone the hall knows):");
const rows: string[] = [];
let right = 0, wrong = 0, unsure = 0, noface = 0, strangerNamed = 0, strangers = 0;
for (const id of folders) {
  const test = photos(id).slice(id.startsWith("guest") ? 0 : ENROLL);
  let r = 0, w = 0, u = 0, n = 0;
  for (const f of test) {
    const seen = await A.faces.identify(readFileSync(f), "image/jpeg");
    const top = seen[0];
    if (!top) n++; else if (!top.person) u++; else if (top.person.id === id) r++; else w++;
  }
  if (id.startsWith("guest")) { strangers += test.length - n; strangerNamed += w; rows.push(`  ${id.padEnd(8)} stranger: named as someone ${w}/${test.length - n}, "don't know" ${u}, no face ${n}`); }
  else { right += r; wrong += w; unsure += u; noface += n; rows.push(`  ${id.padEnd(8)} right ${r}/${test.length}, wrong ${w}, "don't know" ${u}, no face ${n}`); }
}
console.log(rows.join("\n"));
const seenTotal = right + wrong + unsure;
console.log(`  overall: right ${right}/${seenTotal} (${Math.round((100 * right) / Math.max(1, seenTotal))}%), wrong ${wrong}, "don't know" ${unsure}; strangers named ${strangerNamed}/${strangers}`);
check(wrong <= Math.ceil(seenTotal * 0.02), "wrong names stay at 2% or less");
check(strangerNamed <= Math.ceil(strangers * 0.03), "strangers are almost never named");

console.log(`\nThe kitchen tablet (group household: ${p1}, ${p2}):`);
const people = await H("/api/ha/hub/people", kitchen);
check(JSON.stringify(people.people.map((p: any) => p.id)) === JSON.stringify([p1, p2]), `shows only ${p1} and ${p2}`);
check(people.face_scan === true, "the card is told to use its camera");
const p1test = photos(p1)[ENROLL + 1], p2test = photos(p2)[ENROLL + 1];
let r = await H("/api/ha/hub/face", { ...kitchen, image: dataUrl(p1test) });
check(r.suggested === p1, `a frame of ${p1}: lights up ${p1} (${r.suggested})`);
const si = await H("/api/ha/hub/signin", { ...kitchen, person: p1, face: true });
check(si.status === 200, `${p1} signs in by face (face_unlock on)`);
await H("/api/ha/hub/signout", { hub_session: si.hub_session });
check((await H("/api/ha/hub/signin", { ...kitchen, person: p2, face: true })).status === 401, `${p2} can't sign in while the camera sees ${p1}`);
await pause();
const other = known[2] ?? guests[0];
if (other) {
  r = await H("/api/ha/hub/face", { ...kitchen, image: dataUrl(photos(other)[ENROLL + 1]) });
  check(r.suggested === null, `${other} isn't one of the kitchen's people: nobody lit up (${r.suggested})`);
  check((await H("/api/ha/hub/signin", { ...kitchen, person: p1, face: true })).status === 401, `and ${p1}'s earlier sighting stops counting`);
  await pause();
}
if (process.env.TWO) {
  r = await H("/api/ha/hub/face", { ...kitchen, image: dataUrl(process.env.TWO) });
  check(r.faces === 2 && r.suggested === null, `two people the same size in view: ${r.faces} faces, nobody counts (${r.suggested})`);
  await pause();
}
r = await H("/api/ha/hub/face", { ...kitchen, image: dataUrl(p2test) });
check(r.suggested === p2, `a frame of ${p2}: lights up ${p2} (${r.suggested})`);

if (process.env.VOICES) {
  console.log("\nVoices (synthetic espeak-ng voices stand in for two people):");
  const tmp = mkdtempSync(join(tmpdir(), "faith-voices-"));
  const say = (voice: string[], text: string, n: number) => { const f = join(tmp, `${n}.wav`); execFileSync("espeak-ng", [...voice, "-w", f, text]); return readFileSync(f); };
  const V1 = ["-v", "en-us+m3", "-p", "25", "-s", "150"], V2 = ["-v", "en-gb+f4", "-p", "85", "-s", "165"];
  const lines = ["The quick brown fox jumps over the lazy dog near the river bank this morning.", "Please remember to buy milk, bread and some fresh apples on the way home.", "We are going to visit grandma on Sunday afternoon if the weather is nice.", "Turn off the kitchen lights and lock the back door before you go to bed."];
  let n = 0;
  // voiceid with its fake-voice model hears espeak-ng for what it is: a machine. Check that first,
  // then let these robot voices stand in for people (fake_above: 1) for the rest.
  const fakeCheck = !!(await (await fetch(`${VID}/health`)).json()).fakevoice;
  if (fakeCheck) {
    A.auth.setPin(p1, "2468");
    const s = await H("/api/ha/hub/signin", { ...kitchen, person: p1, pin: "2468" });
    const r = await H("/api/ha/hub/teach", { ...kitchen, hub_session: s.hub_session, kind: "voice", audio: say(V1, lines[0], n++).toString("base64"), mime: "audio/wav" });
    await H("/api/ha/hub/signout", { hub_session: s.hub_session });
    check(/AI voice/.test(String(r.error || r.message || "")), `teaching a synthetic voice is refused: "${r.error || r.message || JSON.stringify(r)}"`);
    cfg.voice_id!.fake_above = 1;
  } else console.log("  (voiceid has no fake-voice model: skipping the AI-voice checks)");
  for (const [id, v] of [[p1, V1], [p2, V2]] as const) {
    A.auth.setPin(id, "2468");
    const s = await H("/api/ha/hub/signin", { ...kitchen, person: id, pin: "2468" });
    for (const t of lines.slice(0, 3)) await H("/api/ha/hub/teach", { ...kitchen, hub_session: s.hub_session, kind: "voice", audio: say(v, t, n++).toString("base64"), mime: "audio/wav" });
    await H("/api/ha/hub/signout", { hub_session: s.hub_session });
  }
  model.stt.text = "what's on the shopping list";
  const talk = (v: string[]) => H("/api/ha/chat", { ...kitchen, audio: say(v, lines[3], n++).toString("base64"), mime: "audio/wav" });
  await pause();
  await H("/api/ha/hub/face", { ...kitchen, image: dataUrl(p2test) });
  let c = await talk(V2);
  check(c.speaker?.id === p2 && c.own_view === true, `${p2}'s voice while the camera sees ${p2}: ${c.speaker?.id}, own view ${c.own_view} (voice_and_face)`);
  c = await talk(V1);
  check(c.speaker === null && c.own_view === false, `${p1}'s voice while the camera sees ${p2}: they disagree, nobody counts (${c.speaker?.id ?? "nobody"})`);
  if (fakeCheck) {
    cfg.voice_id!.fake_above = 0.2;
    c = await talk(V2);
    check(c.speaker === null && c.own_view === false, `fake-voice check back on: the same synthetic "${p2}" voice, with ${p2}'s face in view, counts as nobody (${c.speaker?.id ?? "nobody"})`);
  }
}

console.log(fails ? `\n${fails} check(s) failed.` : "\nEvery check passed.");
await A.app.close(); ha.close(); model.close();
process.exit(fails ? 1 : 0);
