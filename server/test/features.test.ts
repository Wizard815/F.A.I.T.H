import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { localNow, onDay } from "../src/routines.js";
import { fakeHa, fakeMcp, fakeModel, fakeVoiceId } from "./fakes.js";
import { connect } from "node:net";
import { Decoder, encode, WyomingStt } from "../src/wyoming.js";

// Skills, routines, notifications, the HA cards' API, points and rewards, voice ID, the admin API.
let ha: Awaited<ReturnType<typeof fakeHa>>, allg: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, vid: Awaited<ReturnType<typeof fakeVoiceId>>;
let A: App, haTok = "", skillsDir = "", kitchen = "";
let script: (req: any) => any = () => ({ content: "ok" });
const env = { HA: "ha", AG_H: "a-house", AG_WIZARD: "a-wiz" };

before(async () => {
  skillsDir = mkdtempSync(join(tmpdir(), "faith-skills-"));
  ha = await fakeHa({ "light.kitchen": { state: "off", attributes: { friendly_name: "Kitchen light" } }, "person.wizard": { state: "home" }, "person.sam": { state: "Work" } }, { shopping: [], areas: { "assist_satellite.kitchen_sat": "Kitchen" } });
  allg = await fakeMcp([{ name: "allglance_get_day", readOnly: true, run: (_a, t) => ({ blocks: [{ title: t === "a-house" ? "Family dinner" : "Dentist (private)", start: "18:00" }] }) }]);
  model = await fakeModel((req) => script(req));
  vid = await fakeVoiceId();
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [
      { id: "wizard", name: "Wizard", role: "admin", ha_user_id: "ha-wiz", ha_notify: ["mobile_app_wiz"], cards: ["today", "approvals"], speaker: "assist_satellite.kitchen_sat" },
      { id: "sam", name: "Sam", role: "adult", ha_user_id: "ha-sam", ha_notify: ["notify.mobile_app_sam"] },
      { id: "robin", name: "Robin", role: "child", ha_user_id: "ha-robin" },
    ],
    connectors: [
      { id: "allglance", type: "mcp", url: allg.url, household_token_env: "AG_H", person_token_env: "AG_{ID}" },
      { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", shopping_lists: ["todo.shopping"] },
    ],
    skills: { dir: skillsDir },
    voice_id: { url: vid.url, threshold: 0.9 },
    hub: { devices: [{ id: "kitchen", name: "Kitchen" }, { id: "family", name: "Family tablet", ha_user_id: "ha-kiosk2", people: [] }] },
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
  A.rewards.seed();
  A.auth.setPin("wizard", "2468"); A.auth.setPin("robin", "1111"); A.auth.setPassword("wizard", "wizard-password");
  haTok = A.auth.addToken("ha", "homeassistant");
  kitchen = A.auth.pair(A.auth.pairCode("kitchen")).token; // the wall tablet, paired as "kitchen"
});
after(async () => { await A.app.close(); for (const s of [ha, allg, model, vid]) s.close(); });

const H = (url: string, payload: any = {}) => A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${haTok}` }, payload });
const tick = () => new Promise((r) => setTimeout(r, 50));

// ---------------- skills ----------------
test("skills: built-in ones load, a family's own wins on a name clash, and who may use them is respected", async () => {
  const all = A.skills.all();
  assert.deepEqual(all.problems, []);
  assert.ok(all.list.some((s) => s.name === "morning-brief" && s.builtin));
  writeFileSync(join(skillsDir, "morning-brief.md"), "---\nname: morning-brief\ndescription: Our own morning brief.\n---\nSay good morning like a pirate.");
  writeFileSync(join(skillsDir, "broken.md"), "no header here");
  const b = A.skills.get("morning-brief")!;
  assert.equal(b.builtin, false); assert.match(b.body, /pirate/);
  assert.equal(A.skills.all().problems.length, 1);
  assert.ok(!A.skills.forPolicy("kid-pro").some((s) => s.name === "plan-week-dinners"), "parents' skills aren't offered to children");
  assert.ok(A.skills.forPolicy("parent").some((s) => s.name === "plan-week-dinners"));

  script = (req) => {
    const tool = req.messages.findLast((m: any) => m.role === "tool");
    if (tool) return { content: `Following: ${JSON.parse(tool.content).instructions}` };
    return { tool_calls: [{ name: "skill_load", args: { name: "morning-brief" } }] };
  };
  const r = await H("/api/ha/chat", { user_id: "ha-wiz", text: "morning brief please" });
  assert.match(r.json().text, /pirate/);
  const offered = model.calls.at(-1).tools.find((t: any) => t.function.name === "skill_load");
  assert.ok(offered.function.parameters.properties.name.enum.includes("plan-week-dinners"));
});

// ---------------- the HA cards' view ----------------
test("cards: the HA user decides the view; a person's own card list and order are used", async () => {
  const house = (await H("/api/ha/view", { user_id: "ha-unknown", screen: "kitchen", device_token: kitchen })).json();
  assert.equal(house.household, true);
  assert.equal(house.cards.find((c: any) => c.id === "today").items[0].title, "Family dinner");
  assert.equal(house.can_sign_in, true);
  const unpaired = (await H("/api/ha/view", { user_id: "ha-unknown", screen: "kitchen" })).json();
  assert.equal(unpaired.can_sign_in, false, "a tablet only counts as the kitchen once it's paired");
  assert.equal(unpaired.pair_needed, true);
  const wiz = (await H("/api/ha/view", { user_id: "ha-wiz" })).json();
  assert.equal(wiz.person.id, "wizard");
  assert.deepEqual(wiz.cards.map((c: any) => c.id), ["today"], "Wizard's cards: today (approvals only shows when something waits)");
  assert.equal(wiz.cards[0].items[0].title, "Dentist (private)");
  assert.equal(wiz.can_sign_in, false);
  assert.equal((await A.app.inject({ method: "POST", url: "/api/ha/view", payload: {} })).statusCode, 401);
});

test("cards: a screen's own kiosk HA account counts as paired, and only that account", async () => {
  const own = (await H("/api/ha/view", { user_id: "ha-kiosk2", screen: "family" })).json();
  assert.equal(own.pair_needed, false, "the Family tablet's own HA account needs no code");
  assert.equal(own.screen, "family");
  const other = (await H("/api/ha/view", { user_id: "ha-unknown", screen: "family" })).json();
  assert.equal(other.pair_needed, true, "another HA account claiming the Family screen still has to pair");
  const wrong = (await H("/api/ha/view", { user_id: "ha-kiosk2", screen: "kitchen" })).json();
  assert.equal(wrong.pair_needed, true, "the kiosk account only counts for its own screen");
});

test("cards: a screen's people list limits who can sign in there", async () => {
  const fam = (await H("/api/ha/view", { user_id: "ha-kiosk2", screen: "family" })).json();
  assert.equal(fam.can_sign_in, false, "people: [] means nobody signs in on the Family tablet");
  const listed = (await H("/api/ha/hub/people", { user_id: "ha-kiosk2", screen: "family" })).json();
  assert.equal(listed.people.length, 0);
  const r = await H("/api/ha/hub/signin", { user_id: "ha-kiosk2", screen: "family", person: "wizard", pin: "2468" });
  assert.equal(r.statusCode, 404, "and a direct sign-in there is refused");
});

test("cards: a shared tablet signs a person in with their PIN; a personal HA account can't", async () => {
  const K = { user_id: "ha-family", screen: "kitchen", device_token: kitchen };
  const people = (await H("/api/ha/hub/people", K)).json();
  assert.ok(people.people.find((p: any) => p.id === "wizard").pin);
  assert.equal((await H("/api/ha/hub/signin", { ...K, person: "wizard", pin: "0000" })).statusCode, 401);
  const s = (await H("/api/ha/hub/signin", { ...K, person: "wizard", pin: "2468" })).json();
  const v = (await H("/api/ha/view", { ...K, hub_session: s.hub_session })).json();
  assert.equal(v.person.id, "wizard"); assert.ok(v.hub.remaining_seconds > 0);
  // The session only works on its own screen.
  assert.equal((await H("/api/ha/view", { user_id: "ha-family", screen: "hall", hub_session: s.hub_session })).json().household, true);
  await H("/api/ha/hub/signout", { hub_session: s.hub_session });
  assert.equal((await H("/api/ha/view", { ...K, hub_session: s.hub_session })).json().household, true);
  assert.equal((await H("/api/ha/hub/signin", { user_id: "ha-sam", screen: "kitchen", device_token: kitchen, person: "wizard", pin: "2468" })).statusCode, 403);
  // Any other device saying "I'm the kitchen" gets nothing: no people list, no sign-in (PIN or face).
  assert.equal((await H("/api/ha/hub/people", { user_id: "ha-family", screen: "kitchen" })).statusCode, 403);
  assert.equal((await H("/api/ha/hub/signin", { user_id: "ha-family", screen: "kitchen", person: "wizard", pin: "2468" })).statusCode, 403);
  assert.equal((await H("/api/ha/hub/signin", { user_id: "ha-family", screen: "kitchen", device_token: "fdev_guess", person: "wizard", face: true })).statusCode, 403);
});

// ---------------- points, rewards, approvals, pushes ----------------
test("points: a child's claim waits for a parent; the parents' phones get Approve / Deny buttons; approving adds the points", async () => {
  const before = ha.services.length;
  const claim = (await H("/api/ha/rewards/claim", { user_id: "ha-robin", args: { activity: "dishes" } })).json();
  assert.equal(claim.approval, true, JSON.stringify(claim));
  assert.equal(A.rewards.balance("robin"), 0);
  await tick();
  const pushes = ha.services.slice(before).filter((s) => s.domain === "notify");
  assert.deepEqual(pushes.map((p) => p.service).sort(), ["mobile_app_sam", "mobile_app_wiz"]);
  const action = pushes[0].data.data.actions[0].action as string;
  assert.match(action, /^FAITH_APPROVE_/);
  const id = action.replace("FAITH_APPROVE_", "");
  // Robin can't approve his own claim; Sam's tap on the notification does.
  assert.equal((await H(`/api/ha/approvals/${id}`, { user_id: "ha-robin", approve: true })).statusCode, 403);
  const ok = (await H(`/api/ha/approvals/${id}`, { user_id: "ha-sam", approve: true })).json();
  assert.equal(ok.status, "approved", JSON.stringify(ok));
  assert.equal(A.rewards.balance("robin"), 1);
});

test("rewards: a parent gives points; a child redeems with enough points; money rewards are recorded as owed", async () => {
  const give = (await H("/api/ha/rewards/award", { user_id: "ha-wiz", args: { person: "robin", points: 2, reason: "Mowed the lawn" } })).json();
  assert.equal(give.result.balance, 3);
  assert.equal((await H("/api/ha/rewards/award", { user_id: "ha-wiz", args: { person: "robin", points: 3, reason: "x" } })).statusCode, 400, "points come in 0.5, 1, 2");
  assert.equal((await H("/api/ha/rewards/award", { user_id: "ha-robin", args: { person: "robin", points: 2, reason: "me" } })).statusCode, 403, "children can't give themselves points");
  const big = (await H("/api/ha/rewards/redeem", { user_id: "ha-robin", args: { reward: "ice cream" } })).json();
  assert.match(big.error, /Not enough points/);
  const movie = (await H("/api/ha/rewards/redeem", { user_id: "ha-robin", args: { reward: "movie" } })).json();
  assert.equal(movie.approval, true);
  const req = A.approvals.list().find((r) => r.status === "pending" && /movie/.test(r.summary))!;
  await H(`/api/ha/approvals/${req.id}`, { user_id: "ha-wiz", approve: true });
  assert.equal(A.rewards.balance("robin"), 0);
  // A money reward: the card isn't wired yet, so it's owed and the admin marks it paid.
  A.rewards.saveReward({ name: "Five dollars", cost: 1, kind: "money", amount: 5 });
  A.rewards.award("robin", { points: 1, reason: "test" }, "wizard");
  const g = await A.rewards.grant("robin", "Five dollars", "wizard");
  assert.equal(g.payout?.status, "owed");
  assert.equal(A.rewards.payouts("owed").length, 1);
  const view = (await H("/api/ha/rewards", { user_id: "ha-robin" })).json();
  assert.equal(view.me.id, "robin"); assert.equal(view.kids.length, 0);
  assert.equal((await H("/api/ha/rewards", { user_id: "ha-sam" })).json().kids[0].id, "robin");
});

// ---------------- routines ----------------
test("routines: days and times, catch-up after downtime, and delivery to a person's phone", async () => {
  assert.ok(onDay("weekdays", "mon") && !onDay("weekdays", "sat") && onDay("mon,wed", "wed") && onDay("daily", "sun"));
  assert.throws(() => A.routines.save({ name: "x", days: "someday", time: "07:00", prompt: "hi" }), /days is/);
  assert.throws(() => A.routines.save({ name: "x", days: "daily", time: "7am", prompt: "hi" }), /HH:MM/);
  assert.throws(() => A.routines.save({ name: "x", days: "daily", time: "07:00", run_as: "person", person_id: "wizard", deliver: ["family"], prompt: "hi" }), /only goes to them/);
  const now = localNow();
  const hh = String(Math.floor(now.minutes / 60)).padStart(2, "0"), mm = String(now.minutes % 60).padStart(2, "0");
  const r = A.routines.save({ name: "Wizard's brief", skill: "morning-brief", days: "daily", time: `${hh}:${mm}`, run_as: "person", person_id: "wizard", deliver: ["wizard"] });
  assert.equal(A.routines.due().map((x) => x.id).includes(r.id), true);
  script = () => ({ content: "Good morning Wizard: dentist at 9:30." });
  const before = ha.services.length;
  const out = await A.routines.run(r.id);
  assert.equal(out.ok, true, out.status);
  assert.match(out.status, /push:wizard/);
  const push = ha.services.slice(before).find((s) => s.service === "mobile_app_wiz")!;
  assert.match(push.data.message, /dentist/);
  assert.match(model.calls.at(-1).messages.at(-1).content, /morning-brief/);
  assert.equal(A.routines.due().some((x) => x.id === r.id), false, "once a day");
});

test("a routine for each person runs in their own view and goes only to them", async () => {
  const before = ha.services.length, seenBefore = allg.seen.length;
  script = (req) => (req.messages.at(-1).role === "tool" ? { content: "Your day: " + req.messages.at(-1).content } : { tool_calls: [{ name: "allglance_get_day", args: {} }] });
  const r = A.routines.save({ name: "Morning brief", days: "daily", time: "07:00", prompt: "Brief me on today.", run_as: "each", deliver: ["family"] });
  assert.deepEqual(r.deliver, ["each"], "never the family chat: each brief is private");
  const out = await A.routines.run(r.id);
  assert.ok(out.ok, out.status);
  const tokens = allg.seen.slice(seenBefore).filter((x) => x.tool === "allglance_get_day").map((x) => x.token);
  assert.ok(tokens.includes("a-wiz"), "Wizard's brief used Wizard's own token");
  assert.ok(!tokens.includes("a-house") || tokens.filter((t) => t === "a-house").length < tokens.length, "not only the household token");
  const pushes = ha.services.slice(before).filter((x) => x.domain === "notify");
  assert.ok(pushes.some((x) => x.service === "mobile_app_wiz" && /Dentist \(private\)/.test(x.data.message)), "Wizard gets his private day");
  assert.ok(!pushes.some((x) => x.service === "mobile_app_sam" && /Dentist \(private\)/.test(x.data.message)), "Sam doesn't get Wizard's");
  A.routines.remove(r.id);
});

test("a person's routine can be said on their speaker; nothing else can use it", async () => {
  const base = { name: "Afternoon update", skill: "afternoon-update", days: "daily", time: "16:00" };
  assert.throws(() => A.routines.save({ ...base, run_as: "household", deliver: ["speaker"] }), /speaker/);
  assert.throws(() => A.routines.save({ ...base, run_as: "person", person_id: "sam", deliver: ["sam", "speaker"] }), /speaker/);
  const r = A.routines.save({ ...base, run_as: "person", person_id: "wizard", deliver: ["wizard", "speaker"] });
  script = () => ({ content: "**Good afternoon.** All your [services](http://x) are up." });
  const before = ha.services.length;
  const out = await A.routines.run(r.id);
  assert.match(out.status, /speaker:wizard/);
  const said = ha.services.slice(before).find((s) => s.domain === "assist_satellite")!;
  assert.equal(said.service, "announce");
  assert.equal(said.data.entity_id, "assist_satellite.kitchen_sat");
  assert.equal(said.data.message, "Good afternoon. All your services are up.");
  A.routines.remove(r.id);
});

test("a media player speaker needs a voice", () => {
  const make = (p: object) => parseConfig({ model: { base_url: "http://x/v1" }, people: [{ id: "wizard", role: "admin", ...p }] }, {});
  assert.throws(() => make({ speaker: "media_player.tablet" }), /speaker_tts/);
  assert.throws(() => make({ speaker: "light.kitchen" }), /speaker is/);
  assert.equal(make({ speaker: "media_player.tablet", speaker_tts: "tts.piper" }).people[0].speaker_tts, "tts.piper");
});

// ---------------- voice ID ----------------
test("voice ID: enrolled voices are recognised on a shared screen; a parent's change then goes through, an unknown voice's waits", async () => {
  for (let i = 0; i < 3; i++) await A.voices.enroll(A.registry["cfg"]().people[0], Buffer.from("voice:wizard"), "audio/webm");
  await A.voices.enroll(A.registry["cfg"]().people[2], Buffer.from("voice:robin"), "audio/webm");
  assert.equal(A.voices.match((await A.voices.embed(Buffer.from("voice:wizard"), "audio/webm")))!.person.id, "wizard");
  assert.equal(A.voices.match((await A.voices.embed(Buffer.from("voice:stranger"), "audio/webm"))), undefined);

  model.stt.text = "turn on the kitchen light";
  let k = 0;
  script = () => (k++ % 2 === 0 ? { tool_calls: [{ name: "home_control", args: { entity_id: "light.kitchen", service: "turn_on" } }] } : { content: "Done." });
  const r = (await H("/api/ha/chat", { user_id: "ha-family", screen: "kitchen", audio: Buffer.from("voice:wizard").toString("base64") })).json();
  assert.equal(r.speaker.id, "wizard"); assert.equal(r.heard, "turn on the kitchen light");
  assert.equal(ha.states["light.kitchen"].state, "on");
  assert.equal(r.approvals.length, 0);
  ha.states["light.kitchen"].state = "off";
  const u = (await H("/api/ha/chat", { user_id: "ha-family", screen: "kitchen", audio: Buffer.from("voice:stranger").toString("base64") })).json();
  assert.equal(u.speaker, null);
  assert.equal(u.approvals.length, 1, "an unknown voice's change waits for approval");
  assert.equal(ha.states["light.kitchen"].state, "off");
});

test("an AI-sounding voice (voiceid's fake-voice check) counts as nobody, and FAITH won't learn it", async () => {
  const wiz = A.registry["cfg"]().people[0];
  for (let i = 0; i < 3; i++) await A.voices.enroll(wiz, Buffer.from("voice:wizard"), "audio/webm");
  assert.equal(A.registry["cfg"]().voice_id!.fake_above, 0.2, "the default line");
  await assert.rejects(A.voices.enroll(wiz, Buffer.from("voice:wizard ai:0.95"), "audio/webm"), /sounds like an AI voice/);
  await A.voices.enroll(wiz, Buffer.from("voice:wizard ai:0.05"), "audio/webm");
  // Under the line it's just Wizard; over it, nobody, even when the camera sees Wizard's face.
  const clone = await A.voices.voiceprint(Buffer.from("voice:wizard ai:0.9"), "audio/webm");
  assert.equal(clone.ai, 0.9);
  assert.deepEqual(A.voices.decide(clone.embedding, "wizard", [], clone.ai), { fake: 0.9 });
  assert.equal(A.voices.decide(clone.embedding, "wizard", [], 0.1).match?.how, "both");

  model.stt.text = "turn on the kitchen light";
  let k = 0;
  script = () => (k++ % 2 === 0 ? { tool_calls: [{ name: "home_control", args: { entity_id: "light.kitchen", service: "turn_on" } }] } : { content: "Done." });
  ha.states["light.kitchen"].state = "off";
  const r = (await H("/api/ha/chat", { user_id: "ha-family", screen: "kitchen", audio: Buffer.from("voice:wizard ai:0.9").toString("base64") })).json();
  assert.equal(r.speaker, null, "a clone of Wizard's voice isn't Wizard");
  assert.equal(r.approvals.length, 1, "so the change waits for approval");
  assert.equal(ha.states["light.kitchen"].state, "off");
});

// ---------------- the next-meal sensor ----------------
test("next meal skips meals that are over for today", async () => {
  const { nextMeal } = await import("../src/dashboard.js");
  const day = (d: Date) => new Intl.DateTimeFormat("en-CA").format(d);
  const at = (h: number) => { const d = new Date(); d.setHours(h, 0, 0, 0); return d; };
  const t = day(at(12)), tomorrow = day(new Date(at(12).getTime() + 86400000));
  const items = [{ time: t, label: "breakfast", title: "Pancakes" }, { time: t, label: "dinner", title: "Fish tacos" }, { time: tomorrow, label: "breakfast", title: "Oats" }];
  assert.equal(nextMeal(items, at(7))?.title, "Pancakes");
  assert.equal(nextMeal(items, at(13))?.title, "Fish tacos");
  assert.equal(nextMeal(items, at(21))?.title, "Oats");
});

// ---------------- each person arranges their own day card ----------------
test("a person arranges their own card; the shared view can't; a dashboard's fixed list wins", async () => {
  const view = async (body: any) => (await H("/api/ha/view", body)).json();
  let v = await view({ user_id: "ha-wiz" });
  assert.equal(v.layout.can_arrange, true);
  assert.deepEqual(v.layout.order, ["today", "approvals"], "faith.yaml's cards: for Wizard to start with");
  const all = v.layout.available.map((a: any) => a.id);
  assert.ok(all.length > 2);
  const r = (await H("/api/ha/prefs/cards", { user_id: "ha-wiz", order: ["approvals", "nope", "today"], hidden: ["today"] })).json();
  assert.deepEqual(r.order, ["approvals", "today"], "unknown sections are dropped");
  v = await view({ user_id: "ha-wiz" });
  assert.equal(v.layout.order[0], "approvals");
  assert.ok(!v.cards.some((c: any) => c.id === "today"), "hidden");
  assert.equal(v.layout.saved, true);
  assert.equal((await H("/api/ha/prefs/cards", { order: ["today"] })).statusCode, 403, "nobody signed in: no arranging");
  const fixed = await view({ user_id: "ha-wiz", cards: ["today"] });
  assert.equal(fixed.layout.can_arrange, false);
  assert.deepEqual(fixed.cards.map((c: any) => c.id), ["today"], "the dashboard's own list wins");
  await H("/api/ha/prefs/cards", { user_id: "ha-wiz", reset: true });
  assert.deepEqual((await view({ user_id: "ha-wiz" })).layout.order, ["today", "approvals"]);
  assert.deepEqual((await view({ user_id: "ha-sam" })).layout.saved, false, "Sam's card isn't Wizard's");
});

// ---------------- who's home (HA person entities) ----------------
test("who's home: FAITH knows (home or away, never where), 'home' messages reach only them, the hub shows it", async () => {
  await A.presence.pollPeople();
  assert.equal(A.presence.homeLine(), "At home right now: Wizard. Away: Sam.", "Sam's zone (Work) isn't told; Robin has no person entity");
  script = () => ({ content: "ok" });
  await H("/api/ha/conversation", { text: "who's around?" });
  assert.match(model.calls.at(-1).messages[0].content, /At home right now: Wizard\. Away: Sam\./);

  const before = ha.services.length;
  const wiz = { scope: { kind: "person" as const, person: A.registry["cfg"]().people[0] }, channel: "personal" as const, label: "wizard" };
  const r = await A.agent.runTool(wiz, "message_send", { to: "home", text: "Dinner's ready!" });
  assert.deepEqual((r.out as any).sent_to, ["push:wizard"]);
  assert.ok(!ha.services.slice(before).some((x) => x.service === "mobile_app_sam"), "Sam is away: not bothered");

  assert.throws(() => A.routines.save({ name: "Gift ideas", days: "daily", time: "08:00", prompt: "x", run_as: "parents", deliver: ["home"] }), /parents' routine/);
  const v = (await H("/api/ha/view", { user_id: "ha-family", screen: "kitchen" })).json();
  assert.deepEqual(v.home.map((p: any) => p.name), ["Wizard"]);
});

// ---------------- the hub card's voice ----------------
test("the hub card gets FAITH's reply spoken through Argos, and needs an HA token", async () => {
  const r = (await H("/api/ha/speak", { user_id: "ha-family", screen: "kitchen", text: "Dinner is fish tacos." })).json();
  assert.equal(r.mime, "audio/mpeg");
  assert.equal(Buffer.from(r.audio, "base64").toString(), "mp3:Dinner is fish tacos.");
  assert.equal((await H("/api/ha/speak", { text: "" })).statusCode, 400);
  const md = (await H("/api/ha/speak", { text: "Tonight is **fish tacos**.\n- buy *limes*\n- `tortillas`" })).json();
  assert.equal(Buffer.from(md.audio, "base64").toString(), "mp3:Tonight is fish tacos.\nbuy limes\ntortillas", "Markdown marks aren't read aloud");
  const res = await A.app.inject({ method: "POST", url: "/api/ha/speak", payload: { text: "hi" } });
  assert.ok(res.statusCode === 401 || res.statusCode === 403, "no token, no voice");
});

// ---------------- voice satellites: FAITH as HA's speech-to-text (Wyoming) ----------------
/** Talks to the Wyoming server the way HA does, and returns the transcript. */
async function satellite(port: number, audio: string) {
  const sock = connect(port, "127.0.0.1"), dec = new Decoder(), got: any[] = [];
  await new Promise<void>((r) => sock.once("connect", () => r()));
  const next = (type: string) => new Promise<any>((res, rej) => {
    const t = setTimeout(() => rej(new Error(`no ${type}`)), 5000);
    const look = () => { const i = got.findIndex((e) => e.type === type); if (i >= 0) { clearTimeout(t); sock.off("data", on); res(got.splice(i, 1)[0]); return true; } return false; };
    const on = (c: Buffer) => { got.push(...dec.push(c)); look(); };
    if (!look()) sock.on("data", on);
  });
  sock.on("data", () => {});
  sock.write(encode("describe"));
  const info = await next("info");
  const pcm = Buffer.concat([Buffer.from(audio), Buffer.alloc(3200)]);
  sock.write(Buffer.concat([encode("transcribe", { language: "en" }), encode("audio-start", { rate: 16000, width: 2, channels: 1 }),
    encode("audio-chunk", { rate: 16000, width: 2, channels: 1 }, pcm.subarray(0, 10)), encode("audio-chunk", { rate: 16000, width: 2, channels: 1 }, pcm.subarray(10)), encode("audio-stop")]));
  const tr = await next("transcript");
  sock.end();
  return { info: info.data, text: tr.data.text as string };
}

test("voice satellites: FAITH's speech-to-text knows who spoke, and HA's conversation then counts it as them", async () => {
  for (let i = 0; i < 3; i++) await A.voices.enroll(A.registry["cfg"]().people[0], Buffer.from("voice:wizard"), "audio/webm");
  const cfg = () => ({ ...A.registry["cfg"](), wyoming: { port: 0, host: "127.0.0.1", languages: ["en"] } });
  const stt = new WyomingStt({ cfg, env, voices: A.voices, log: { info: () => {}, warn: () => {} } });
  const port = (await stt.listen())!;
  try {
    model.stt.text = "Turn on the kitchen light.";
    const heard = await satellite(port, "voice:wizard");
    assert.equal(heard.text, "Turn on the kitchen light.");
    assert.equal(heard.info.asr[0].name, "faith");
    assert.deepEqual(heard.info.asr[0].models[0].languages, ["en"]);

    let k = 0;
    script = () => (k++ % 2 === 0 ? { tool_calls: [{ name: "home_control", args: { entity_id: "light.kitchen", service: "turn_on" } }] } : { content: "Done." });
    ha.states["light.kitchen"].state = "off";
    // Typed Assist (an HA user, no satellite) never borrows the voice.
    const typed = (await H("/api/ha/conversation", { text: "turn on the kitchen light", conversation_id: "typed", user_id: "ha-family" })).json();
    assert.equal(typed.speaker, null, "and the voice record is still there for the satellite's own request");
    const r = (await H("/api/ha/conversation", { text: "turn on the kitchen light", conversation_id: "sat1", satellite_id: "assist_satellite.kitchen_sat" })).json();
    assert.equal(r.speaker, "wizard", "matched the words heard a moment ago (case and punctuation aside)");
    assert.equal(ha.states["light.kitchen"].state, "on", "a parent's voice: the change goes through");
    assert.equal(r.person, null, "still the household view: a voice never unlocks private things");

    // The record is used once; an unknown voice gets no speaker, so the change waits.
    ha.states["light.kitchen"].state = "off";
    const again = (await H("/api/ha/conversation", { text: "turn on the kitchen light", conversation_id: "sat2", satellite_id: "assist_satellite.kitchen_sat" })).json();
    assert.equal(again.speaker, null);
    const before = A.approvals.pendingCount();
    await satellite(port, "voice:stranger");
    const u = (await H("/api/ha/conversation", { text: "Turn on the kitchen light.", conversation_id: "sat3", satellite_id: "assist_satellite.kitchen_sat" })).json();
    assert.equal(u.speaker, null);
    assert.equal(ha.states["light.kitchen"].state, "off");
    assert.ok(A.approvals.pendingCount() > before, "an unknown voice's change waits for approval");
    assert.equal(A.approvals.list()[0].requested_by, "someone talking to Home Assistant", "newest first: the unknown voice's request");

    // Wizard's voice, but it sounds AI-made (a clone through the satellite): nobody, so it waits.
    const waiting = A.approvals.pendingCount();
    await satellite(port, "voice:wizard ai:0.97");
    const f = (await H("/api/ha/conversation", { text: "Turn on the kitchen light.", conversation_id: "sat4", satellite_id: "assist_satellite.kitchen_sat" })).json();
    assert.equal(f.speaker, null, "an AI-sounding voice gets no speaker");
    assert.equal(ha.states["light.kitchen"].state, "off");
    assert.ok(A.approvals.pendingCount() > waiting);
  } finally { await stt.close(); }
});

test("satellites speak in FAITH's voice (Wyoming text-to-speech through Argos)", async () => {
  const cfg = () => ({ ...A.registry["cfg"](), wyoming: { port: 0, host: "127.0.0.1", languages: ["en"] } });
  const stt = new WyomingStt({ cfg, env, voices: A.voices, log: { info: () => {}, warn: () => {} } });
  const port = (await stt.listen())!;
  try {
    const sock = connect(port, "127.0.0.1"), dec = new Decoder(), got: any[] = [];
    await new Promise<void>((r) => sock.once("connect", () => r()));
    const done = new Promise<void>((res) => sock.on("data", (c) => { got.push(...dec.push(c)); if (got.some((e) => e.type === "audio-stop" || e.type === "error")) res(); }));
    sock.write(Buffer.concat([encode("describe"), encode("synthesize", { text: "Dinner is **ready**.", voice: { name: "faith" } })]));
    await done; sock.end();
    const info = got.find((e) => e.type === "info").data;
    assert.equal(info.tts[0].name, "faith");
    const start = got.find((e) => e.type === "audio-start").data;
    assert.deepEqual([start.rate, start.width, start.channels], [16000, 2, 1], "the WAV's own format");
    const pcm = Buffer.concat(got.filter((e) => e.type === "audio-chunk").map((e) => e.payload));
    assert.ok(pcm.toString().startsWith("Dinner is ready."), "the words, without Markdown marks");
    assert.equal(pcm.length, 5000);
  } finally { await stt.close(); }
});

test("a satellite's room is passed on: 'the lights' means that room", async () => {
  script = () => ({ content: "Done." });
  const r = (await H("/api/ha/conversation", { text: "turn off the lights", satellite_id: "assist_satellite.kitchen_sat", device_id: "abc123" })).json();
  assert.equal(r.room, "Kitchen");
  const sys = model.calls.at(-1).messages[0].content as string;
  assert.match(sys, /voice satellite in the Kitchen/);
  const none = (await H("/api/ha/conversation", { text: "turn off the lights", device_id: "nowhere1" })).json();
  assert.equal(none.room, null);
});

// ---------------- HA → Mattermost / phones ----------------
test("faith.send_message from HA reaches a person's phone", async () => {
  const before = ha.services.length;
  const r = (await H("/api/ha/send", { to: "sam", message: "The washing is done." })).json();
  assert.deepEqual(r.sent_to, ["push:sam"]);
  assert.ok(ha.services.slice(before).some((s) => s.service === "mobile_app_sam" && s.data.message === "The washing is done."));
});

// ---------------- the admin page ----------------
test("admin API: only an admin, and it manages skills, routines and rewards", async () => {
  assert.equal((await A.app.inject({ url: "/api/admin/overview" })).statusCode, 401);
  const robin = await A.app.inject({ method: "POST", url: "/api/auth/password", payload: { person: "wizard", password: "wizard-password" } });
  const cookie = { faith_session: robin.cookies.find((c: any) => c.name === "faith_session")!.value };
  const ov = (await A.app.inject({ url: "/api/admin/overview", cookies: cookie })).json();
  assert.equal(ov.people, 3);
  assert.ok(ov.sources.find((s: any) => s.view === "wizard").sources.includes("faith"));
  const sk = await A.app.inject({ method: "PUT", url: "/api/admin/skills/bedtime", cookies: cookie, payload: { title: "Bedtime", description: "Wind down the house.", body: "Dim the lights." } });
  assert.equal(sk.json().name, "bedtime");
  assert.equal((await A.app.inject({ method: "PUT", url: "/api/admin/skills/Bad Name", cookies: cookie, payload: { description: "x", body: "y" } })).statusCode, 400);
  const rt = await A.app.inject({ method: "POST", url: "/api/admin/routines", cookies: cookie, payload: { name: "Bedtime", skill: "bedtime", days: "daily", time: "20:30", deliver: ["parents"] } });
  assert.equal(rt.statusCode, 200, rt.body);
  const rw = (await A.app.inject({ url: "/api/admin/rewards", cookies: cookie })).json();
  assert.ok(rw.activities.length >= 5 && rw.payout_provider === "manual");
  const owed = rw.payouts.find((p: any) => p.status === "owed");
  assert.equal((await A.app.inject({ method: "POST", url: `/api/admin/rewards/payouts/${owed.id}/paid`, cookies: cookie })).statusCode, 200);
  const sam = await A.app.inject({ method: "POST", url: "/api/auth/pin", payload: {} });
  assert.notEqual(sam.statusCode, 200);
});

test("rewards: the starter jobs fit a family's own point steps (no half points)", async () => {
  const { openDb } = await import("../src/db.js");
  const { Rewards } = await import("../src/rewards.js");
  const cfg = parseConfig({ name: "Faith", model: { base_url: "http://m/v1" }, people: [{ id: "kid", name: "Kid", role: "child" }], rewards: { allowed_points: [1, 2, 5, 10] } }, {});
  const r = new Rewards(openDb(":memory:"), () => cfg);
  r.seed(); // FAITH calls this on start: it must not throw
  assert.deepEqual([...new Set(r.activities().map((a) => a.points))].sort(), [1, 2]);
});

test("HA card: a photo or a video from the phone reaches the vision model; a broken one says what to do", async () => {
  let ffmpeg = true; try { (await import("node:child_process")).execFileSync("ffmpeg", ["-version"], { stdio: "ignore" }); } catch { ffmpeg = false; }
  let seen: any;
  script = (req) => { seen = req.messages.filter((m: any) => m.role === "user").at(-1); return { content: "A test pattern." }; };
  const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
  let r = (await H("/api/ha/chat", { user_id: "ha-wiz", image: png })).json();
  assert.equal(r.text, "A test pattern.");
  assert.equal(seen.content[0].text, "What's in this photo?");
  assert.match(seen.content[1].image_url.url, /^data:image\/(jpeg|png);base64,/);

  const bad = await H("/api/ha/chat", { user_id: "ha-wiz", image: "not a data url" });
  assert.equal(bad.statusCode, 400); assert.match(bad.json().error ?? bad.body, /didn't come through/);

  if (!ffmpeg) return;
  const { mkdtempSync, readFileSync } = await import("node:fs"), { tmpdir } = await import("node:os"), { join } = await import("node:path");
  const f = join(mkdtempSync(join(tmpdir(), "faith-vid-")), "v.mp4");
  (await import("node:child_process")).execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "testsrc=size=640x360:rate=10:duration=6", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-y", f]);
  r = (await H("/api/ha/chat", { user_id: "ha-wiz", text: "is this the right pattern?", video: readFileSync(f).toString("base64"), video_mime: "video/mp4" })).json();
  assert.equal(r.text, "A test pattern.");
  assert.equal(seen.content.filter((p: any) => p.type === "image_url").length, 2, "6 seconds: two frames");
  assert.match(seen.content[0].text, /^is this the right pattern\?\n\n\[A video, 6 s long/);
});

test("a change that comes out of a photo or video waits for the person's own Yes (what's in a picture can read like a request)", async () => {
  const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
  ha.states["light.kitchen"].state = "off";
  let k = 0;
  script = () => (k++ % 2 === 0 ? { tool_calls: [{ name: "home_control", args: { entity_id: "light.kitchen", service: "turn_on" } }] } : { content: "Turn on the kitchen light? Tap Yes." });
  const r = (await H("/api/ha/chat", { user_id: "ha-wiz", text: "do what the note says", image: png })).json();
  assert.equal(r.confirms.length, 1, "held for a Yes");
  assert.equal(ha.states["light.kitchen"].state, "off", "nothing happened yet");
  const ok = (await H(`/api/ha/confirm/${r.confirms[0].id}`, { user_id: "ha-wiz", approve: true })).json();
  assert.match(ok.text, /^Done/);
  assert.equal(ha.states["light.kitchen"].state, "on");

  // The same words without a picture just happen (a light isn't something FAITH asks about).
  ha.states["light.kitchen"].state = "off"; k = 0;
  const t = (await H("/api/ha/chat", { user_id: "ha-wiz", text: "turn on the kitchen light" })).json();
  assert.equal(t.confirms.length, 0);
  assert.equal(ha.states["light.kitchen"].state, "on");
});

test("cards: an item ticked off the shopping list goes through shopping_done; chores aren't tickable", async () => {
  ha.shopping.push("Milk");
  const sam = (await H("/api/ha/view", { user_id: "ha-sam" })).json();
  const shop = sam.cards.find((c: any) => c.id === "shopping");
  assert.equal(shop?.kind, "checklist");
  assert.ok(shop.items.some((i: any) => i.title === "Milk"));
  const chores = sam.cards.find((c: any) => c.id === "chores");
  if (chores) assert.notEqual(chores.kind, "checklist", "chores are logged in lastGLANCE, not here");
  const r = await H("/api/ha/shopping/done", { user_id: "ha-sam", args: { item: "Milk" } });
  assert.equal(r.statusCode, 200, r.body);
  assert.ok(!ha.shopping.includes("Milk"), "ticked off in HA");
});
