import type { FastifyInstance, FastifyRequest } from "fastify";
import type { Config, HubDevice, Person } from "../config.js";
import type { Db } from "../db.js";
import type { Auth } from "../auth/sessions.js";
import { AuthError } from "../auth/sessions.js";
import type { Presence } from "../auth/presence.js";
import type { Agent, AgentEvent } from "../harness/agent.js";
import type { Approvals } from "../approvals.js";
import type { Registry } from "../connectors/registry.js";
import type { Rewards } from "../rewards.js";
import { VoiceError, type Decision, type Voices } from "../voice.js";
import { hasFace, oneAt, peopleAt, type Faces } from "../faces.js";
import { envValue, isKid } from "../config.js";
import { dashboard } from "../dashboard.js";
import { wallView } from "../wall.js";
import { ModelError } from "../harness/llm.js";
import { speakable, synthesize, transcribe } from "../speech.js";
import { MediaError, photo, video } from "../media.js";
import { groupOf, policyOf, type Caller } from "../scope.js";
import { NoteError, type Notes } from "../notes.js";
import { outside } from "../fence.js";
import type { CoinpileScreens } from "../coinpile.js";
import type { Whiteboards } from "../whiteboard.js";
import type { Activity } from "../activity.js";

export type HaCtx = {
  cfg: () => Config; db: Db; env: NodeJS.ProcessEnv; auth: Auth; agent: Agent; approvals: Approvals; registry: Registry; rewards: Rewards;
  voices: Voices; faces: Faces; presence: Presence; apiCaller: (req: FastifyRequest) => Caller & { apiKind?: string }; notes: Notes;
  /** The browser's own caller (session and paired-screen cookies), for FAITH's web app on a shared screen. */
  caller?: (req: FastifyRequest) => Caller | null | undefined;
  whiteboards?: Whiteboards;
  coinpile?: CoinpileScreens;
  activity?: Activity;
};

const SCREEN = /^[a-z0-9][a-z0-9_-]{0,31}$/;

/** The API the Home Assistant integration (and its cards) use. Every call
 *  carries the HA user who is looking (from HA's own login), and optionally a
 *  screen id and that screen's sign-in, for shared wall tablets. FAITH decides
 *  the view: a person signed in on that screen, else a person mapped to the
 *  HA user, else the household. HA never sees a person's private data unless
 *  that person is the one looking. */
export function registerHaRoutes(app: FastifyInstance, x: HaCtx) {
  const { cfg, auth, agent, approvals, rewards, voices, faces, presence } = x;

  type Who = { caller: Caller; user?: string; screen?: string; asked?: string; hub?: { person: Person; remaining: number }; shared: boolean };
  const who = (req: FastifyRequest): Who => {
    const base = x.apiCaller(req);
    if (base.apiKind !== "ha") throw new AuthError(403, "Use a Home Assistant token (`faith token add ha <name>`).");
    const b: any = req.body || {};
    const user = b.user_id ? String(b.user_id) : undefined;
    const asked = b.screen && SCREEN.test(String(b.screen)) ? String(b.screen) : undefined;
    // A screen only counts once this tablet is paired (faith pair <screen>, typed into the card):
    // otherwise any HA account on any device could claim to be the kitchen tablet.
    // A screen's own kiosk HA account (hub.devices[].ha_user_id) also counts: no code to type on that tablet.
    const byAccount = asked && user ? cfg().hub.devices.find((d) => d.id === asked && d.ha_user_id === user) : undefined;
    const screen = asked && (byAccount || auth.device(b.device_token ? String(b.device_token) : undefined)?.id === asked) ? asked : undefined;
    const ha = cfg().connectors.find((c) => c.type === "homeassistant") as any;
    const mapped = user && ha?.trust_ha_users !== false ? cfg().people.find((p) => p.ha_user_id === user) : undefined;
    if (screen && !mapped) {
      const h = auth.haHub(b.hub_session ? String(b.hub_session) : undefined, screen);
      if (h) return { caller: { scope: { kind: "person", person: h.person }, channel: "ha", deviceId: `ha:${screen}`, sessionHash: h.hash, label: `${h.person.id} on ${screen}` }, user, screen, asked, hub: { person: h.person, remaining: auth.remaining(h.row) }, shared: true };
    }
    if (mapped) return { caller: { scope: { kind: "person", person: mapped }, channel: "ha", deviceId: "ha", label: `${mapped.id} in HA` }, user, screen, asked, shared: false };
    // A paired screen bound to a group (a couple's kitchen) shows that group's shared things.
    const group = screen ? cfg().hub.devices.find((d) => d.id === screen)?.group : undefined;
    return { caller: { scope: { kind: "household" }, channel: "ha", deviceId: `ha:${screen || "default"}`, ...groupOf(cfg(), group), label: `household on ${screen || "HA"}${group ? ` (${group})` : ""}` }, user, screen, asked, shared: true };
  };
  // Who may sign in on a screen: hub.devices[].people, else everyone.
  const allowedOn = (screen?: string) => {
    const dev = cfg().hub.devices.find((d) => d.id === screen);
    return dev?.people ? cfg().people.filter((p) => dev.people!.includes(p.id)) : cfg().people;
  };
  const pub = (p: Person) => ({ id: p.id, name: p.name, role: p.role, color: p.color });

  // Each person's own arrangement of the day card (order and hidden sections), saved in FAITH.
  x.db.exec("CREATE TABLE IF NOT EXISTS person_prefs (person_id TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (person_id, key))");
  const layoutOf = (id: string): { order: string[]; hidden: string[] } | undefined => {
    const r = x.db.prepare("SELECT value FROM person_prefs WHERE person_id = ? AND key = 'cards'").get(id) as any;
    try { return r ? JSON.parse(r.value) : undefined; } catch { return undefined; }
  };

  // ---- the dashboard cards ----
  app.post("/api/ha/view", async (req) => {
    const w = who(req), c = w.caller, b: any = req.body || {};
    const p = c.scope.kind === "person" ? c.scope.person : undefined;
    let { cards } = await dashboard(cfg(), x.registry, c, { approvals });
    const available = cards.map((k) => ({ id: k.id, title: k.title }));
    // The card's own list (set by whoever made the dashboard) wins; then the person's arrangement; then faith.yaml.
    const fixed = Array.isArray(b.cards) && b.cards.length ? (b.cards.map(String) as string[]) : undefined;
    const mine = !fixed && p ? layoutOf(p.id) : undefined;
    const order = fixed ?? (mine ? [...mine.order, ...cards.map((k) => k.id).filter((id) => !mine.order.includes(id))] : p?.cards);
    if (order) cards = order.map((id) => cards.find((k) => k.id === id)).filter(Boolean) as typeof cards;
    if (mine) cards = cards.filter((k) => !mine.hidden.includes(k.id));
    const role = p?.role ?? policyOf(c);
    const apps = cfg().apps.filter((a) => (a.who === "anyone" || p) && (a.roles ? a.roles.includes(role) : role !== "guest") && (!a.people || (p && a.people.includes(p.id)))).map(({ id, name, url, icon }) => ({ id, name, url, icon }));
    return {
      name: cfg().name, person: p ? pub(p) : null, household: !p, screen: w.screen ?? null,
      hub: w.hub ? { person: pub(w.hub.person), remaining_seconds: w.hub.remaining,
        // Signed in on this screen: they may teach FAITH their own face (its camera) and voice.
        teach: { face: faces.enabled() && cfg().hub.devices.find((d) => d.id === w.screen)?.face_camera === "card", voice: voices.enabled() },
        // Coinpile's look-only page, after one more look at their face (camera: the card takes that picture).
        ...(x.coinpile?.offers(w.hub.person, w.screen) ? { money: { camera: cfg().hub.devices.find((d) => d.id === w.screen)?.face_camera === "card" } } : {}) } : null,
      can_sign_in: !!w.screen && w.shared && !w.hub && allowedOn(w.screen).length > 0,
      pair_needed: !!w.asked && !w.screen && w.shared,
      can_approve: approvals.canApprove(c), pending_approvals: approvals.pendingCount(c),
      cards, apps, home: presence.whoIsHome().home.map(pub),
      layout: { can_arrange: !!p && !fixed, available, order: cards.map((k) => k.id), hidden: mine?.hidden ?? [], saved: !!mine },
    };
  });
  // What FAITH is doing on this screen, for the emblem (activity.ts). Held open until something changes.
  app.post("/api/ha/activity", async (req, reply) => {
    const b: any = req.body || {}, gone = new AbortController();
    // The tablet's app knows its HA account but not its screen's name: the account is enough (hub.devices[].ha_user_id).
    if (!b.screen && b.user_id) { const d = cfg().hub.devices.find((x) => x.ha_user_id === String(b.user_id)); if (d) b.screen = d.id; }
    const c = who(req).caller;
    reply.raw.on("close", () => gone.abort());
    return x.activity!.wait(c, typeof b.since === "number" ? b.since : undefined, 20_000, gone.signal);
  });
  // ---- the family whiteboard (faith-home-card); whiteboard.ts picks the board from the screen or person ----
  app.post("/api/ha/whiteboard", async (req) => {
    const b: any = req.body || {}, wb = x.whiteboards!;
    return wb.view(who(req).caller, b.board ? String(b.board) : undefined, b.since !== undefined && b.since !== null ? Number(b.since) : undefined);
  });
  for (const op of ["strokes", "undo", "clear", "restore"] as const) {
    app.post(`/api/ha/whiteboard/${op}`, { bodyLimit: 200_000 }, async (req) => {
      const w = who(req), c = w.caller, b: any = req.body || {}, wb = x.whiteboards!;
      auth.touch(c.sessionHash);
      const by = c.scope.kind === "person" ? c.scope.person.id : "everyone";
      if (op === "strokes") return wb.add(c, String(b.board || ""), b.stroke, by);
      app.log.info({ board: b.board, by: c.label }, `whiteboard ${op}`);
      return wb[op](c, String(b.board || ""), by);
    });
  }
  // ---- the family wall calendar (faith-wall-card) ----
  // The shared screen needs no sign-in, so it only works from home (wall.nets, fence.ts).
  // Someone on their own HA account is signed in as themselves, so the fence isn't for them.
  const wallWho = (req: FastifyRequest) => {
    const w = who(req), b: any = req.body || {};
    if (w.shared) {
      const why = outside(cfg().wall.nets, req, b.client_ip ? String(b.client_ip) : undefined);
      if (why) throw new AuthError(403, `The family screen only works at home (${why}). Sign in to Home Assistant as yourself, or add the network to wall.nets.`);
    }
    return w;
  };
  const byName = (w: Who) => w.caller.scope.kind === "person" ? w.caller.scope.person.name : w.screen ? `the ${w.screen} screen` : "the family screen";
  app.post("/api/ha/wall", async (req) => {
    const w = wallWho(req), b: any = req.body || {};
    const v = await wallView(cfg(), x.registry, w.caller, rewards, { start: b.start, days: b.days }, { notes: x.notes });
    return { ...v, name: cfg().name, viewer: w.caller.scope.kind === "person" ? pub(w.caller.scope.person) : null, hub: w.hub ? { person: pub(w.hub.person), remaining_seconds: w.hub.remaining } : null };
  });
  // Notes on the wall: anyone at the screen may leave one or tick one off. They're logged like any change.
  app.post("/api/ha/wall/note", async (req) => {
    const w = wallWho(req), b: any = req.body || {};
    try {
      if (b.done != null) { const r = x.notes.done(Number(b.done)); agent.audit(w.caller, "wall_note_done", String(b.done), true); return { ...r, notes: x.notes.list() }; }
      const author = w.caller.scope.kind === "person" ? w.caller.scope.person : undefined;
      const n = x.notes.add(String(b.text || ""), byName(w), author?.color);
      agent.audit(w.caller, "wall_note", n.text, true);
      return { ok: true, note: n, notes: x.notes.list() };
    } catch (e: any) { if (e instanceof NoteError) throw new AuthError(e.status, e.message); throw e; }
  });
  // Zone Mode: a chore timer on the wall. FAITH tells HA's script (wall.zone.script) when it starts and ends,
  // so the house can join in (music on, lights up). The script is the admin's, named in the config.
  app.post("/api/ha/wall/zone", async (req) => {
    const w = wallWho(req), b: any = req.body || {};
    const z = cfg().wall.zone, phase = b.phase === "end" ? "end" : b.phase === "stop" ? "stop" : "start";
    const minutes = Number(b.minutes);
    if (phase === "start" && !z.minutes.includes(minutes)) throw new AuthError(400, `Zone Mode runs for ${z.minutes.join(", ")} minutes.`);
    const chore = String(b.chore || "").slice(0, 100), person = cfg().people.find((p) => p.id === b.person)?.id;
    agent.audit(w.caller, "wall_zone", `${phase} ${chore}${person ? ` (${person})` : ""}${phase === "start" ? `, ${minutes} min` : ""}`, true);
    if (!z.script || !x.registry.ha) return { ok: true, script: false };
    try {
      await x.registry.ha.callService("script", "turn_on", { entity_id: z.script, variables: { phase, chore, minutes: phase === "start" ? minutes : 0, person: person ?? "" } });
      return { ok: true, script: true };
    } catch (e: any) { return { ok: true, script: false, note: `The timer runs, but HA's ${z.script} didn't start: ${e.message}` }; }
  });
  // The idle photo screen: Immich photos with the screen's own key (the household's, or the signed-in person's).
  app.post("/api/ha/wall/photos", async (req) => {
    const w = wallWho(req), p = cfg().wall.photos;
    const im = x.registry.connectors.find((c: any) => typeof c.wallPhotos === "function") as any;
    if (!p.enabled || !im || !x.registry.allowedConnector(w.caller, im.id)) return { photos: [], seconds: p.seconds, after_minutes: p.after_minutes };
    try { return { photos: await im.wallPhotos(w.caller, p.album), seconds: p.seconds, after_minutes: p.after_minutes }; }
    catch (e: any) { return { photos: [], seconds: p.seconds, after_minutes: p.after_minutes, error: `Photos: ${e.message}` }; }
  });
  app.post("/api/ha/wall/photo", async (req) => {
    const w = wallWho(req), b: any = req.body || {};
    const im = x.registry.connectors.find((c: any) => typeof c.wallPhotos === "function") as any;
    if (!cfg().wall.photos.enabled || !im) throw new AuthError(404, "Photos aren't set up.");
    const r = await agent.photo(w.caller, im.id, String(b.id || ""));
    return { data: `data:${r.mime};base64,${r.bytes.toString("base64")}` };
  });
  app.post("/api/ha/prefs/cards", async (req) => {
    const c = who(req).caller, b: any = req.body || {};
    if (c.scope.kind !== "person") throw new AuthError(403, "Sign in to arrange your own cards.");
    const id = c.scope.person.id;
    if (b.reset) { x.db.prepare("DELETE FROM person_prefs WHERE person_id = ? AND key = 'cards'").run(id); return { ok: true }; }
    const known = new Set(cfg().dashboard.cards.map((k) => k.id));
    const clean = (v: unknown) => (Array.isArray(v) ? [...new Set(v.map(String).filter((k) => known.has(k)))] : []);
    const layout = { order: clean(b.order), hidden: clean(b.hidden) };
    x.db.prepare("INSERT OR REPLACE INTO person_prefs (person_id, key, value) VALUES (?, 'cards', ?)").run(id, JSON.stringify(layout));
    return { ok: true, ...layout };
  });

  // ---- chat (text, or a recording the card made) ----
  // A phone video is big: up to about 30 MB once it's base64.
  app.post("/api/ha/chat", { bodyLimit: 40_000_000 }, async (req) => {
    const w = who(req), b: any = req.body || {};
    let caller = w.caller, text = String(b.text || "").trim(), heard: string | undefined, speaker: Person | undefined;
    if (b.audio) {
      const audio = Buffer.from(String(b.audio), "base64"), mime = String(b.mime || "audio/webm");
      heard = await transcribe(x.cfg(), x.env, audio, mime); text = heard;
      // On a shared screen, a known voice says who's talking, checked against the face its camera sees.
      if ((caller.scope.kind === "household" || w.hub) && voices.enabled()) {
        const dev = w.screen ? cfg().hub.devices.find((d) => d.id === w.screen) : undefined;
        const d = await voices.identifyAt(audio, mime, hasFace(dev) ? presence.face(dev!.id) : undefined, peopleAt(dev)).catch(() => ({}) as Decision);
        const m = d.match;
        if (caller.scope.kind === "household") {
          // Voice and face agree on a screen that allows it: that person's own view, for this question only.
          if (m?.how === "both" && dev?.voice_and_face) {
            speaker = m.person;
            caller = { scope: { kind: "person", person: m.person }, channel: "ha", deviceId: `ha:${w.screen}`, byVoiceAndFace: true, label: `${m.person.id} (voice and face) on ${w.screen}` };
          } else if (d.fake !== undefined) { caller = { ...caller, label: `an AI-sounding voice on ${w.screen || "HA"}` }; }
          else if (m) { speaker = m.person; if (cfg().voice_id?.trust_for_changes !== false) caller = { ...caller, speaker: m.person, audience: "family", label: `${m.person.id} (voice${m.how === "voice" ? "" : " and face"}) on ${w.screen || "HA"}` }; }
        }
        // Signed in as Sam, but that's Robin talking (or the camera and the voice disagree): the family's view, never Sam's things.
        // An AI-sounding voice there counts the same: it could be a clone of the person signed in.
        else if (w.hub && (d.conflict || d.fake !== undefined || (m && m.person.id !== w.hub.person.id))) {
          speaker = d.conflict || d.fake !== undefined ? undefined : m!.person;
          caller = { scope: { kind: "household" }, channel: "ha", deviceId: caller.deviceId, ...groupOf(cfg(), dev?.group), ...(speaker ? { speaker } : {}), audience: "family",
            label: d.fake !== undefined ? `an AI-sounding voice on ${w.screen} while ${w.hub.person.id} is signed in`
              : d.conflict ? `someone on ${w.screen} (voice and face disagree) while ${w.hub.person.id} is signed in` : `${speaker!.id} (voice) on ${w.screen} while ${w.hub.person.id} is signed in` };
        }
      }
    }
    // Photos (the card already shrank them) and a video (frames plus what its sound says).
    const images: string[] = [], notes: string[] = [];
    try {
      for (const u of [b.image, ...(Array.isArray(b.images) ? b.images : [])].filter(Boolean).slice(0, 4)) {
        const m = /^data:(image\/[\w.+-]+);base64,(.+)$/s.exec(String(u));
        if (!m) throw new MediaError("That photo didn't come through. Try it again.");
        images.push(await photo(Buffer.from(m[2], "base64"), m[1]));
      }
      if (b.video) { const v = await video(x.cfg(), x.env, Buffer.from(String(b.video), "base64")); images.push(...v.frames); notes.push(v.note); }
    } catch (e) { if (e instanceof MediaError) throw new AuthError(400, e.message); throw e; }
    if (!text && images.length) text = notes.length ? "What's in this video?" : "What's in this photo?";
    if (!text) throw new AuthError(400, b.audio ? "I didn't catch that." : "Say something first.");
    // A card can say what the words are about (the wall's Add: "Add this to the family calendar:"), spoken or typed.
    const lead = typeof b.lead === "string" ? b.lead.replace(/\s+/g, " ").trim().slice(0, 120) : "";
    if (lead) text = `${lead} ${text}`;
    auth.touch(caller.sessionHash);
    const events: AgentEvent[] = [];
    const opts = { caller, text: [text, ...notes].join("\n\n"), images, conversationId: b.conversation_id || undefined,
      ...(caller.byVoiceAndFace ? { extId: `voice-face:${w.screen}`, freshAfterMs: 5 * 60_000 } : {}), onEvent: (e: AgentEvent) => { if (e.type === "tool") events.push(e); } };
    // A bigger job says so; its answer goes to the person's chat and phone (and stays in this conversation).
    const asker = caller.scope.kind === "person" ? caller.scope.person : caller.speaker;
    const r = asker ? await agent.turnOrLater(opts, cfg().model.answer_within_s * 1000, (late) => agent.deliverLate(asker, late)) : await agent.turn(opts);
    return { text: r.text, heard, speaker: speaker ? pub(speaker) : null, own_view: !!caller.byVoiceAndFace, photos: r.photos ?? [], conversation_id: r.conversationId, confirms: r.pending, approvals: r.requests, tools: [...new Set(events.map((e: any) => e.name))] };
  });
  // A photo the answer showed, as a data URL (the card can't send FAITH's token with an <img>).
  app.post("/api/ha/photo", async (req) => {
    const w = who(req), b: any = req.body || {};
    const pic = await agent.photo(w.caller, String(b.source || ""), String(b.id || ""));
    return { data_url: `data:${pic.mime};base64,${pic.bytes.toString("base64")}` };
  });
  app.post("/api/ha/chat/history", async (req) => {
    const c = who(req).caller, id = agent.latest(c);
    return { conversation_id: id ?? null, messages: id ? agent.messages(c, id).slice(-20) : [] };
  });
  app.post("/api/ha/confirm/:id", async (req) => {
    const c = who(req).caller;
    auth.touch(c.sessionHash);
    return agent.confirm(c, (req.params as any).id, !!(req.body as any)?.approve);
  });

  // ---- FAITH's voice for the hub card (Argos text-to-speech), as base64 over HA's websocket ----
  app.post("/api/ha/speak", async (req) => {
    who(req);
    const text = speakable(String((req.body as any)?.text || "")).slice(0, 2000).trim();
    if (!text) throw new AuthError(400, "Nothing to say.");
    const r = await synthesize(x.cfg(), x.env, text, "mp3");
    return { audio: r.audio.toString("base64"), mime: r.mime };
  });

  // ---- approvals (cards, and the Approve / Deny buttons on a phone notification) ----
  app.post("/api/ha/approvals", async (req) => { const c = who(req).caller; return { can_approve: approvals.canApprove(c), requests: approvals.list(c) }; });
  app.post("/api/ha/approvals/:id", async (req) => {
    const c = who(req).caller;
    if (c.scope.kind !== "person") throw new AuthError(403, "Only a family member can approve: sign in on this screen, or use your own HA account.");
    const id = approvals.resolveId((req.params as any).id) ?? (req.params as any).id;
    return approvals.decide(c, id, !!(req.body as any)?.approve);
  });

  // ---- setting up a new device: the integration asks what a ticket is for (connectors/devices.ts) ----
  app.post("/api/ha/devices/ticket", async (req) => {
    if (x.apiCaller(req).apiKind !== "ha") throw new AuthError(403, "Use a Home Assistant token (`faith token add ha <name>`).");
    const job = x.registry.ha?.setup.claim(String((req.body as any)?.ticket || ""));
    if (!job) throw new AuthError(403, "FAITH didn't ask for that, or it was too long ago. Ask FAITH again.");
    return job;
  });

  // ---- points and rewards ----
  app.post("/api/ha/rewards", async (req) => {
    const c = who(req).caller, p = c.scope.kind === "person" ? c.scope.person : undefined;
    if (!rewards.enabled) return { off: true, me: null, kids: [], activities: [], rewards: [], can_give: false, allowed_points: [] };
    const kids = cfg().people.filter((k) => isKid(k.role));
    const me = isKid(p?.role) ? p : undefined;
    // The card balance is money: only for the child themself, or a signed-in grown-up. Never the shared view.
    const parent = !!p && !isKid(p.role);
    return {
      me: me ? { ...pub(me), points: rewards.balance(me.id), history: rewards.history(me.id, 8), card: (await rewards.card(me.id)) ?? null } : null,
      kids: me ? [] : await Promise.all(kids.map(async (k) => ({ ...pub(k), points: rewards.balance(k.id), card: parent ? (await rewards.card(k.id)) ?? null : null }))),
      activities: rewards.activities(), rewards: rewards.rewards(), can_give: !!p && !isKid(p.role), allowed_points: cfg().rewards.allowed_points,
    };
  });
  const act = (tool: string) => async (req: FastifyRequest) => {
    const c = who(req).caller;
    auth.touch(c.sessionHash);
    const r = await agent.runTool(c, tool, (req.body as any)?.args ?? {});
    const out: any = r.out;
    if (out?.error) throw new ModelError(400, out.error);
    return { ok: true, result: out, approval: out?.status === "sent_for_approval" || r.requests.length > 0 };
  };
  const points = (tool: string) => { const run = act(tool); return async (req: FastifyRequest) => { who(req); rewards.needOn(); return run(req); }; };
  app.post("/api/ha/rewards/claim", points("points_claim"));
  app.post("/api/ha/rewards/redeem", points("reward_redeem"));
  app.post("/api/ha/rewards/award", points("points_award"));
  // Tick an item off the shopping list from the day card (the same rules as asking FAITH to).
  app.post("/api/ha/shopping/done", act("shopping_done"));

  // ---- shared screens: "Who's here?" on a wall tablet signed into HA as the family ----
  const shared = (req: FastifyRequest) => {
    const w = who(req);
    if (!w.asked) throw new AuthError(400, "Give the card a screen id (screen: kitchen).");
    if (!w.screen) throw new AuthError(403, `This tablet isn't paired as ${w.asked} yet. On the server run: faith pair ${w.asked}, then type the code on this screen.`);
    if (!w.shared) throw new AuthError(403, "This HA account already belongs to a person, so there's nothing to sign in to.");
    return w;
  };
  app.post("/api/ha/hub/people", async (req) => {
    const w = shared(req);
    const dev = cfg().hub.devices.find((d) => d.id === w.screen);
    // A screen bound to some of the family (people:, or its group's members) shows only their faces.
    return { people: allowedOn(w.screen).map((p) => ({ ...pub(p), pin: auth.methods(p.id).pin })), suggested: presence.face(w.screen!) ?? null, face_unlock: !!dev?.face_unlock,
      face_scan: dev?.face_camera === "card" && faces.enabled(), teach: { face: faces.enabled() && dev?.face_camera === "card", voice: voices.enabled() } };
  });
  // FAITH's own face ID with the tablet's front camera: the card sends a small frame every few seconds
  // while nobody's signed in (hub.devices[].face_camera: card). The frame is matched and dropped, never kept.
  const lastFrame = new Map<string, number>();
  const picture = (v: unknown) => {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/s.exec(String(v || ""));
    if (!m) throw new AuthError(400, "That picture didn't come through. Send a JPEG, PNG or WebP.");
    const bytes = Buffer.from(m[2], "base64");
    if (bytes.length > 3_000_000) throw new AuthError(413, "That picture is too big. The card sends small frames (640 px is plenty).");
    return { bytes, mime: m[1] };
  };
  const frame = async (dev: HubDevice | undefined, image: unknown, why = "") => {
    if (!dev || dev.face_camera !== "card" || !faces.enabled()) throw new AuthError(403, "Face ID with this tablet's camera isn't on. Set face_camera: card on this screen and face_id: in faith.yaml.");
    const now = Date.now();
    const slot = dev.id + why; // a deliberate check has its own turn, so the card's steady look doesn't block it
    if (now - (lastFrame.get(slot) ?? 0) < 1500) throw new AuthError(429, "One picture at a time: wait a moment.");
    lastFrame.set(slot, now);
    const pic = picture(image);
    let seen;
    try { seen = await faces.identify(pic.bytes, pic.mime, peopleAt(dev)); }
    catch (e) { if (e instanceof VoiceError) throw new AuthError(e.status, e.message); throw e; }
    const p = oneAt(seen);
    presence.saw(dev.id, p?.id ?? null);
    return { suggested: p?.id ?? null, faces: seen.length };
  };
  app.post("/api/ha/hub/face", { bodyLimit: 4_500_000 }, async (req) => {
    const w = shared(req), b: any = req.body || {};
    return frame(cfg().hub.devices.find((d) => d.id === w.screen), b.image);
  });
  // The same for FAITH's own web app on a paired screen (the browser's screen cookie).
  app.post("/api/hub/face", { bodyLimit: 4_500_000 }, async (req) => {
    const c = x.caller?.(req);
    if (!c?.deviceId || c.channel === "personal") throw new AuthError(403, "Pair this screen first: only a family screen looks for faces.");
    return frame(cfg().hub.devices.find((d) => d.id === c.deviceId), (req.body as any)?.image);
  });
  // Teach FAITH your own face or voice, on the screen you're signed in to (light and room match there).
  app.post("/api/ha/hub/teach", { bodyLimit: 8_000_000 }, async (req) => {
    const w = who(req), b: any = req.body || {};
    if (!w.hub) throw new AuthError(403, "Sign in on this screen first (your PIN): you can only teach FAITH your own face and voice.");
    const p = w.hub.person, dev = cfg().hub.devices.find((d) => d.id === w.screen);
    auth.touch(w.caller.sessionHash);
    try {
      if (b.kind === "face") {
        if (!faces.enabled()) throw new AuthError(403, "Face ID isn't set up (face_id: in faith.yaml).");
        if (dev?.face_camera !== "card") throw new AuthError(403, "This screen doesn't use its own camera for faces (face_camera: card).");
        const pic = picture(b.image);
        return { kind: "face", ...(await faces.enroll(p, pic.bytes, pic.mime)) };
      }
      if (b.kind === "voice") {
        if (!voices.enabled()) throw new AuthError(403, "Voice ID isn't set up (voice_id: in faith.yaml).");
        const audio = Buffer.from(String(b.audio || ""), "base64");
        if (!audio.length) throw new AuthError(400, "No recording came through. Try again.");
        return { kind: "voice", ...(await voices.enroll(p, audio, String(b.mime || "audio/webm").split(";")[0])) };
      }
    } catch (e) { if (e instanceof VoiceError) throw new AuthError(e.status, e.message); throw e; }
    throw new AuthError(400, "Teach a face or a voice (kind: face or voice).");
  });
  // Pairing a tablet as a screen: the one-time code from `faith pair <screen>`. The card keeps the device token.
  const pairFails = new Map<string, number[]>();
  app.post("/api/ha/hub/pair", async (req) => {
    const w = who(req), b: any = req.body || {};
    if (!w.asked) throw new AuthError(400, "Give the card a screen id (screen: kitchen).");
    if (!w.shared) throw new AuthError(403, "This HA account already belongs to a person, so there's no shared screen to pair.");
    // Codes are short: a few wrong tries, then wait (per screen, and for everyone together).
    const now = Date.now(), recent = (k: string) => (pairFails.get(k) ?? []).filter((t) => now - t < 10 * 60_000);
    if (recent(w.asked).length >= 5 || recent("*").length >= 20) throw new AuthError(429, "Too many wrong codes. Wait ten minutes, then make a new one with faith pair.");
    let r;
    try { r = auth.pair(String(b.code || "")); }
    catch (e) { for (const k of [w.asked, "*"]) pairFails.set(k, [...recent(k), now]); throw e; }
    if (r.device.id !== w.asked) { auth.unpair(r.device.id); throw new AuthError(400, `That code was for ${r.device.id}, not ${w.asked}. Make one with: faith pair ${w.asked}`); }
    return { device_token: r.token, screen: r.device.id };
  });
  app.post("/api/ha/hub/signin", async (req) => {
    const w = shared(req), b: any = req.body || {};
    const p = allowedOn(w.screen).find((x) => x.id === String(b.person || ""));
    if (!p) throw new AuthError(404, "No one by that name here.");
    if (b.face) {
      const dev = cfg().hub.devices.find((d) => d.id === w.screen);
      if (!dev?.face_unlock || presence.face(w.screen!) !== p.id) throw new AuthError(401, "The camera doesn't see them right now.");
    } else auth.check(p, "pin", String(b.pin ?? ""));
    const token = auth.startSession(p, `ha:${w.screen}`);
    return { hub_session: token, person: pub(p) };
  });
  app.post("/api/ha/hub/signout", async (req) => { const b: any = req.body || {}; if (b.hub_session) auth.endSession(String(b.hub_session)); void x.coinpile?.check(); return { ok: true }; });
  // Coinpile on a shared tablet: only for the person signed in there, and only when the camera sees them now.
  // Every time: an earlier look, or having signed in with a face, doesn't count.
  app.post("/api/ha/money", { bodyLimit: 4_500_000 }, async (req) => {
    const w = shared(req), b: any = req.body || {};
    if (!w.hub) throw new AuthError(403, "Sign in on this screen first. Money only opens for the person who's signed in.");
    const p = w.hub.person, session = w.caller.sessionHash!;
    if (!x.coinpile?.offers(p, w.screen)) throw new AuthError(403, "Money isn't turned on for you on this screen.");
    const dev = cfg().hub.devices.find((d) => d.id === w.screen);
    const seen = dev?.face_camera === "card" ? (await frame(dev, b.image, ":money")).suggested
      : Date.now() - presence.faceAt(w.screen!) < 10_000 ? presence.face(w.screen!) : undefined;
    if (seen !== p.id) { app.log.info({ screen: w.screen, person: p.id }, "money not opened: face not seen"); throw new AuthError(403, `I can't see ${p.name}'s face. Look at the camera, with nobody else close to it.`); }
    auth.touch(session);
    const r = await x.coinpile.open(p, w.screen!, session);
    app.log.info({ screen: w.screen, person: p.id }, "money opened");
    return r;
  });
  app.post("/api/ha/hub/activity", async (req) => { const c = who(req).caller; auth.touch(c.sessionHash); return { ok: true }; });

  // Called by a person (a script or button in HA): their own rules, like any message they send.
  // Called by an automation (no HA user): set up by whoever runs HA, so it acts as the parents' view, with no private access.
  const sender = (w: ReturnType<typeof who>): Caller => w.user ? w.caller : { scope: { kind: "household" }, audience: "parents", channel: "ha", label: "home assistant automation" };

  // ---- HA → a camera, then a message (the faith.look action: "someone's at the door") ----
  app.post("/api/ha/look", async (req) => {
    const w = who(req), b: any = req.body || {}, caller = sender(w);
    const cams = x.registry.ha?.cameras(caller) ?? [];
    if (!cams.length) throw new ModelError(403, `No camera is shared with ${w.user ? "this Home Assistant user" : "automations"}. In FAITH's config, add ${w.user ? "their role" : "parents"} to the camera's who list.`);
    const r = await agent.runTool(caller, "camera_look", { camera: b.camera, question: b.question });
    const out: any = r.out;
    if (out?.error) throw new ModelError(400, out.error);
    let sent: unknown;
    if (b.to) {
      const known = out.who && !String(out.sees).includes(out.who) ? `It's ${out.who}. ` : "";
      const m = await agent.runTool(caller, "message_send", { to: b.to, text: `${out.camera}: ${known}${out.sees}` });
      if ((m.out as any)?.error) throw new ModelError(400, (m.out as any).error);
      sent = m.out;
    }
    return { camera: out.camera, ...(out.who ? { who: out.who } : {}), sees: out.sees, at: out.at, ...(sent ? { sent } : {}) };
  });

  // ---- HA → Mattermost / phones (the faith.send_message action) ----
  app.post("/api/ha/send", async (req) => {
    const w = who(req), b: any = req.body || {};
    const caller = sender(w);
    const r = await agent.runTool(caller, "message_send", { to: b.to, text: b.message });
    const out: any = r.out;
    if (out?.error) throw new ModelError(400, out.error);
    return out;
  });
}

