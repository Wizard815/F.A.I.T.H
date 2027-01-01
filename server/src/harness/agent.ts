import { envValue, isKid, type Config, type Person } from "../config.js";
import type { Db } from "../db.js";
import type { Registry } from "../connectors/registry.js";
import type { Approvals } from "../approvals.js";
import type { PhotoRef, Tool } from "../connectors/types.js";
import { quickRead } from "../connectors/homeassistant.js";
import { newId } from "../secrets.js";
import { scopeKey, speakerLabel, who, type Caller } from "../scope.js";
import { ModelError, runLoop, type LoopEvent, type Msg, type Timing } from "./llm.js";
import { askedBefore, asksMoney, dateNote, directAsk, directSay, listChange, pickItems, sayList, settledOn, trailedOff, type Direct, type ListChange } from "./direct.js";
import { clockLine, systemPrompt } from "./prompt.js";
import { calculator, hasSum, tempNote } from "./calc.js";
import { WEB_SEARCH } from "../connectors/web.js";
import { biggerJob, claimsChange, claimsSecurity, CLAIM_NUDGE, FirstSentence, gaveUp, onlyPromised, withoutTwins, leanOn, leanPrompt, slim } from "./lean.js";
import type { Act, Activity } from "../activity.js";
import { PlainStream, plainSpeech } from "./plain.js";
import { ToolRouter } from "./router.js";
import { ModelGate } from "./gate.js";
import { check, checked } from "./checker.js";
import { findTags, HOUSE_APPS, houseZone, mergeTagLists, parseTagList, tagNote } from "../tags.js";
import { asksMore, asksWaiting, inTheirWords, NEW_DEVICES, pickedOption, plainSetup, SETUP, setupLine, setupNudge, setupSaid, waitingSaid, wantsSetup, type SetupSaid } from "../connectors/devices.js";
import { memoryTool, rememberLine, rememberNudge, wantsRemembering } from "./remember.js";

export type AgentEvent = LoopEvent | { type: "confirm"; id: string; summary: string } | { type: "approval"; id: string; summary: string } | { type: "conversation"; id: string }
  | { type: "photos"; items: PhotoRef[] };
export type TurnOpts = { caller: Caller; text: string; images?: string[]; conversationId?: string; extId?: string; freshAfterMs?: number; history?: Msg[]; extraSystem?: string; onEvent?: (e: AgentEvent) => void; signal?: AbortSignal;
  /** Set by turnOrLater: once true, this turn's model calls wait behind quick questions. */
  job?: { background: boolean; release?: () => void };
  /** The text was heard (an Omi recording), not said to FAITH: every change waits for the person's own Yes. */
  heard?: boolean;
  /** Reading only (the morning brief): the model gets no tool that changes anything. */
  readOnly?: boolean;
  /** This turn on the emblem (activity.ts); set by turn(). */
  act?: Act };
/** The small model's way to hand a question to the big one (lean.escalate). */
export const BIGGER = "ask_bigger_model";
export const LATER = "This one's a bigger job. I'll send you the answer when it's done.";
export type TurnResult = { conversationId: string; text: string; toolsUsed: string[]; pending: { id: string; summary: string }[]; requests: { id: string; summary: string }[];
  /** Photos a tool showed the person (the latest show wins), for apps that draw them. */
  photos?: PhotoRef[];
  /** Done by HA's own sentence matcher, without the model. */
  quick?: boolean };

const NOT_DONE = "I didn't manage to do that, so nothing has changed. Try saying it another way.";
const STILL_WAITING = "Nothing has changed yet: it's waiting for a Yes.";
const MONEY = /^(?:coinpile|firefly)_/;
const SIGN_IN = "I can't show money on a shared screen. Sign in to FAITH on this screen and ask there, or ask me on your own phone.";
/** Today at home, YYYY-MM-DD. */
const homeDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: houseZone(), year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const PENDING_TTL = 10 * 60_000;
/** A person's chat this long without a word is finished, and gets filed in the wiki. */
const QUIET_MS = 4 * 3600_000;
/** Older chats than this are left alone. */
const FILE_BACK_MS = 30 * 86400_000;

/** One family turn: pick the caller's tools, build the prompt, run the loop,
 *  keep the conversation, and hold risky actions for an on-screen Yes. */
export class Agent {
  router: ToolRouter;
  /** Who's home, from HA (set by app.ts). */
  homeLine?: () => string | undefined;
  /** Where a turn's time went (set by app.ts to the log): getting tools and context ready, then each model call. */
  timed?: (t: { caller: string; channel: string; lean: boolean; tools: number; prompt_chars: number; setup_ms: number; total_ms: number; rounds: Timing[]; handed_over?: string }) => void;
  /** The person's own goals file, short (set by app.ts). */
  goalsLine?: (personId: string) => string | undefined;
  /** What the emblem shows while a turn runs (set by app.ts). */
  activity?: Activity;
  constructor(private db: Db, private cfg: () => Config, private registry: Registry, private env: NodeJS.ProcessEnv = process.env, private approvals?: Approvals) {
    this.router = new ToolRouter(cfg, env, (m) => console.warn(m));
  }

  ownerKey(c: Caller) { return `${scopeKey(c.scope)}${c.audience ? ":" + c.audience : ""}${c.group ? ":group-" + c.group : ""}|${c.channel}|${c.deviceId || ""}`; }

  /** Put a chat's conversation away, so the next message starts fresh ("new topic"). */
  newTopic(c: Caller, extId: string) {
    const row = this.db.prepare("SELECT id FROM conversations WHERE ext_id = ? AND owner_key = ?").get(extId, this.ownerKey(c)) as any;
    if (!row) return false;
    this.db.prepare("UPDATE conversations SET ext_id = ext_id || ':done:' || ? WHERE id = ?").run(String(Date.now()), row.id);
    this.filing = this.fileConversation(c, row.id).catch((e) => console.warn(`filing a chat in the wiki failed: ${e?.message || e}`));
    return true;
  }
  /** The last chat filing (tests wait for it). */
  filing: Promise<unknown> = Promise.resolve();

  /** Chats nobody came back to. Without this, a chat is only filed when the same screen or chat
   *  is used again after it went quiet (or on "new topic"). Only one person's own chats: never a
   *  shared screen, a group chat, a project thread, a routine or the morning brief. */
  async fileQuietChats(now = Date.now()) {
    if (!this.cfg().memory.file_conversations) return 0;
    const rows = this.db.prepare(`SELECT c.id, c.owner_key, c.person_id, c.channel FROM conversations c
      WHERE c.filed_at IS NULL AND c.person_id IS NOT NULL AND c.channel IN ('hub', 'personal', 'voice', 'mattermost', 'ha')
        AND c.updated_at < ? AND c.updated_at > ?
        AND (c.ext_id IS NULL OR (c.ext_id NOT LIKE 'project:%' AND c.ext_id NOT LIKE 'routine:%' AND c.ext_id NOT LIKE 'brief:%'))
        AND (SELECT count(*) FROM messages m WHERE m.conversation_id = c.id AND m.role = 'user') >= 2
      ORDER BY c.updated_at`).all(now - QUIET_MS, now - FILE_BACK_MS) as any[];
    let filed = 0;
    for (const r of rows) {
      const person = this.cfg().people.find((p) => p.id === r.person_id);
      const [owner, , deviceId] = String(r.owner_key).split("|");
      if (!person || owner !== `person:${person.id}`) continue;
      const c: Caller = { scope: { kind: "person", person }, channel: r.channel, ...(deviceId ? { deviceId } : {}), label: `${person.id} (filing a chat)` };
      try { if (await this.fileConversation(c, r.id)) filed++; }
      catch (e: any) { console.warn(`filing a chat in the wiki failed: ${e?.message || e}`); }
    }
    return filed;
  }

  /** A person's finished chat, filed in their own wiki folder as a source for Ingest (conversation_log),
   *  with their own token and through wrap (the action log). Group chats and shared screens aren't filed. */
  private async fileConversation(c: Caller, conversationId: string) {
    if (c.scope.kind !== "person" || c.audience || !this.cfg().memory.file_conversations) return;
    const person = c.scope.person;
    if ((this.db.prepare("SELECT filed_at FROM conversations WHERE id = ?").get(conversationId) as any)?.filed_at) return;
    const rows = this.db.prepare("SELECT role, content, created_at FROM messages WHERE conversation_id = ? ORDER BY id").all(conversationId) as any[];
    if (rows.filter((r) => r.role === "user").length < 2) return;   // a question or two isn't worth filing
    const t = (await this.registry.toolsFor(c)).tools.find((x) => /(^|_)conversation_log$/.test(x.name));
    if (!t || t.approval) return;
    const [w] = this.wrap(c, [t], conversationId, [], [], () => {});
    const day = new Date(Number(rows[0].created_at)).toISOString().slice(0, 10);
    const out: any = await w.run({ title: `Chat with ${this.cfg().name} (${c.channel})`, date: day, source: `faith-${c.channel}`, id: `faith-${conversationId}`,
      segments: rows.map((r) => r.role === "user" ? { text: String(r.content), person: person.id } : { text: String(r.content), speaker: this.cfg().name }) });
    if (out && typeof out === "object" && "error" in out) return;   // tried again at the next check
    this.db.prepare("UPDATE conversations SET filed_at = ? WHERE id = ?").run(Date.now(), conversationId);
    return true;
  }

  /** Someone talked over an answer (live conversations): keep only what they heard of it. `saved`: the
   *  whole answer is already written down; otherwise the model was stopped before it was. */
  cutOff(c: Caller, extId: string, o: { text: string; heard: string; saved: boolean }) {
    const row = this.db.prepare("SELECT id FROM conversations WHERE ext_id = ? AND owner_key = ?").get(extId, this.ownerKey(c)) as any;
    if (!row) return;
    const heard = o.heard || "…";
    if (!o.saved) { this.save(row.id, "user", o.text); this.save(row.id, "assistant", heard); return; }
    this.db.prepare("UPDATE messages SET content = ? WHERE id = (SELECT max(id) FROM messages WHERE conversation_id = ? AND role = 'assistant')").run(heard, row.id);
  }

  private conversation(c: Caller, id?: string, extId?: string, freshAfterMs = 0) {
    const key = this.ownerKey(c), now = Date.now();
    let row: any = id ? this.db.prepare("SELECT id FROM conversations WHERE id = ? AND owner_key = ?").get(id, key) : undefined;
    if (!row && extId) {
      row = this.db.prepare("SELECT id, updated_at FROM conversations WHERE ext_id = ? AND owner_key = ?").get(extId, key);
      // A chat that went quiet starts a new conversation: old receipts and plans don't confuse new questions.
      if (row && freshAfterMs > 0 && now - Number(row.updated_at) > freshAfterMs) { this.newTopic(c, extId); row = undefined; }
    }
    if (row) { this.db.prepare("UPDATE conversations SET updated_at = ? WHERE id = ?").run(now, row.id); return { id: row.id as string, fresh: false }; }
    const nid = newId();
    this.db.prepare("INSERT INTO conversations (id, owner_key, person_id, channel, ext_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(nid, key, c.scope.kind === "person" ? c.scope.person.id : null, c.channel, extId ?? null, now, now);
    return { id: nid, fresh: true };
  }
  history(conversationId: string, n = this.cfg().model.history_messages): Msg[] {
    const rows = this.db.prepare("SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY id DESC LIMIT ?").all(conversationId, n) as any[];
    return rows.reverse().map((r) => ({ role: r.role, content: r.content }));
  }
  private save(conversationId: string, role: "user" | "assistant", content: string) {
    this.db.prepare("INSERT INTO messages (conversation_id, role, content, created_at) VALUES (?, ?, ?, ?)").run(conversationId, role, content, Date.now());
  }
  audit(c: Caller, tool: string, summary: string, ok: boolean) {
    const by = c.speaker ? speakerLabel(c, "id")! : who(c.scope) + (c.deviceId ? `@${c.deviceId}` : "");
    this.db.prepare("INSERT INTO audit (at, who, channel, tool, summary, ok) VALUES (?, ?, ?, ?, ?, ?)").run(Date.now(), by, c.channel, tool, summary.slice(0, 500), ok ? 1 : 0);
  }

  /** One person's (or the household's) context from the wiki: profile, today's note, follow-ups. */
  private async context(c: Caller, tools: Tool[], person: string, max = this.cfg().model.context_chars) {
    const t = tools.find((x) => /(^|_)context_for$/.test(x.name));
    if (!t) return undefined;
    try {
      const out = await t.run({ person });
      const text = typeof out === "string" ? out : JSON.stringify(out);
      return text.length > max ? text.slice(0, max) + " …" : text;
    } catch (e: any) {
      // Answering without the wiki's context still works, but say so once: a wrong token or a down wiki shows here.
      const why = `${t.name}: ${e?.message || e}`;
      if (!this.contextWarned.has(why)) { this.contextWarned.add(why); console.warn(`The wiki's context for ${person} didn't load (${why}). FAITH answers without it.`); }
      return undefined;
    }
  }

  private canConfirm(c: Caller) { return c.channel === "hub" || c.channel === "personal" || c.channel === "mattermost" || c.channel === "ha"; }

  /** One tool call FAITH makes by herself (the journal): the same wrap as a model's call. */
  async act(c: Caller, tool: Tool, args: unknown): Promise<unknown> {
    const [w] = this.wrap(c, [tool], "", [], [], () => {});
    return w.run(args);
  }

  /** Tools wrapped with confirmation and the action log.
   *  `media`: the turn carries a photo or video. What's in it (a note, a sign,
   *  a video's sound) can read like a request, so every change waits for the
   *  person's own Yes. That's enforced here, not left to the prompt. */
  private wrap(c: Caller, tools: Tool[], conversationId: string, pending: TurnResult["pending"], requests: TurnResult["requests"], emit: (e: AgentEvent) => void, seen: { media: boolean; words?: string[]; acted?: boolean } = { media: false }) {
    return tools.map((t) => ({
      name: t.name, description: t.description + (t.approval ? " (Needs a family member's approval: it's sent to them, not done straight away.)" : ""), parameters: t.parameters,
      run: async (args: any) => {
        // Unlocking, disarming, opening and destructive tools can't be approved from afar:
        // they need a signed-in grown-up's own Yes on a screen.
        if (t.approval && (await t.strict?.(args))) {
          const what = (await t.confirm?.(args)) || t.explain?.(args) || t.name;
          return { error: `"${what}" can't be asked for from here. A grown-up has to sign in and do it themselves, then tap Yes.` };
        }
        if (t.approval) {
          if (!this.approvals) return { error: "Changes from the shared view need approval, and approvals aren't set up." };
          const r = this.approvals.create(c, t, args, conversationId);
          requests.push(r); emit({ type: "approval", ...r });
          return { status: "sent_for_approval", action: r.summary, note: "Nothing has happened yet. A family member has to approve it (they'll see it on their FAITH screen or phone). Tell the person that, in one sentence. Or they can sign in and do it themselves." };
        }
        const media = seen.media;
        const hold = (summary: string, why?: string) => {
          if (!this.canConfirm(c)) return { error: `"${summary}" needs someone to tap Yes on a FAITH screen. It can't be done from here.` };
          // Known by voice and face, not signed in: their own things to read, but a Yes needs a real sign-in.
          if (c.byVoiceAndFace) return { error: `"${summary}" needs a Yes from someone signed in. Tap your picture on the screen and enter your PIN, then ask again.` };
          if (c.speaker && isKid(c.speaker.role)) return { error: `"${summary}" is for grown-ups. Ask a parent.` };
          const id = newId();
          this.db.prepare("INSERT INTO pending (id, conversation_id, owner_key, tool, args, summary, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .run(id, conversationId, this.ownerKey(c), t.name, JSON.stringify(args ?? {}), summary, Date.now());
          pending.push({ id, summary }); emit({ type: "confirm", id, summary });
          const ask = c.channel === "mattermost" ? "they need to reply yes" : "they need to tap Yes";
          return { status: "waiting_for_confirmation", action: summary, note: why ? `Nothing has happened yet: ${why}. Tell the person what you'll do and that ${ask}.` : `Nothing has happened yet. Tell the person what you'll do and that ${ask}.` };
        };
        const summary = (await t.confirm?.(args)) || (media && t.write ? t.explain?.(args) || described(t.name, args) : null);
        if (summary && !(c.channel === "voice" && this.cfg().voice.confirm_on_voice && !media)) return hold(summary);
        // The dark-room checker (harness/checker.ts): an outward action the person didn't plainly ask for waits for their Yes.
        let asked: string | undefined;
        if (seen.words && !summary && checked(this.cfg(), t)) {
          const what = t.explain?.(args) || described(t.name, args);
          const v = await check(this.cfg(), this.env, this.gate, what, seen.words);
          if (!v.ok) { this.audit(c, t.name, `${JSON.stringify(args ?? {})} (held: ${v.why})`, false); return hold(what, `the checker ${v.why.replace(/^the checker /, "")}, so it waits for the person's own Yes`); }
          asked = v.quote;
        }
        try {
          if (t.write) seen.acted = true;
          const out = await t.run(args);
          if (t.media) seen.media = true;
          const pics = t.show?.(args, out);
          if (pics?.length) emit({ type: "photos", items: pics });
          if (t.write) this.audit(c, t.name, t.redact?.(args) ?? JSON.stringify(args ?? {}) + (asked ? ` (asked: "${asked}")` : ""), !(out && typeof out === "object" && "error" in (out as any)));
          return out;
        } catch (e: any) { if (t.write) this.audit(c, t.name, `${t.redact?.(args) ?? JSON.stringify(args ?? {})} -> ${e.message}`, false); throw e; }
      },
    }));
  }

  /** HA's own sentence matcher first: "turn off the kitchen light" needs no model.
   *  FAITH's rules are checked on what HA would touch, and it runs through wrap
   *  (the action log) like any tool. Anything else, or any doubt: null, and the model answers. */
  private async quick(c: Caller, text: string, conv: { id: string }, emit: (e: AgentEvent) => void): Promise<TurnResult | null> {
    const ha = this.registry.ha;
    if (!ha || text.length > 200 || !ha.fastOn(c) || !this.registry.allowedConnector(c, ha.id)) return null;
    try {
      const m = await ha.quick(c, text);
      if (!m || !ha.quickAllowed(c, m)) return null;
      const write = !quickRead(m.intent);
      if (write) {
        // The same rules as the model's own HA tools: this person has the tool, it needs no approval and no Yes.
        const t = (await this.registry.toolsFor(c)).tools.find((x) => x.name === m.intent);
        if (!t || t.approval || (await t.confirm?.(m.args)) || (await t.strict?.(m.args))) return null;
      }
      const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
      const tool: Tool = { name: m.intent, connector: ha.id, write, description: "HA's built-in agent", parameters: {}, run: () => ha.quickRun(c, text, m) };
      const [w] = this.wrap(c, [tool], conv.id, pending, requests, emit);
      const out: any = await w.run(m.args);
      if (!out?.handled || pending.length) return null;
      emit({ type: "tool", name: m.intent });
      const reply = out.speech || "Done.";
      this.save(conv.id, "user", text);
      this.save(conv.id, "assistant", reply);
      emit({ type: "text", delta: reply });
      return { conversationId: conv.id, text: reply, toolsUsed: [m.intent], pending, requests, quick: true };
    } catch (e: any) {
      if (!this.quickWarned) { this.quickWarned = true; console.warn(`HA fast path: ${e?.message || e}. Answering with the model instead (update the FAITH integration to 0.5+).`); }
      return null;
    }
  }
  private quickWarned = false;

  private lastAsk = new Map<string, { ask: Direct; at: number; text: string }>();
  /** A plain look-up on a lean channel (the grocery list, the weather, what's on a day): answered from the
   *  data (direct.ts), with this view's own tools and through wrap like any call. Any doubt: null, and a model answers. */
  private async direct(c: Caller, text: string, tools: Tool[], conv: { id: string }, emit: (e: AgentEvent) => void): Promise<TurnResult | null> {
    // Another group's list by its name: a plain no. A small model said it was empty.
    const shut = text.split(/\s+/).length <= 12 ? this.registry.ha?.shutList(c, text) : undefined;
    if (shut) {
      const reply = `I can't open the ${shut} list on this screen.`;
      this.save(conv.id, "user", text);
      this.save(conv.id, "assistant", reply);
      emit({ type: "text", delta: reply });
      return { conversationId: conv.id, text: reply, toolsUsed: [], pending: [], requests: [], quick: true };
    }
    const device = await this.setUp(c, text, tools, conv, emit);
    if (device) return device;
    const change = listChange(text), changed = change && await this.changeList(c, text, change, tools, conv, emit);
    if (changed) return changed;
    const today = homeDay();
    // The look-up before, kept (a follow-up on a follow-up), or worked out from the question a model answered.
    const kept = this.lastAsk.get(conv.id);
    this.lastAsk.delete(conv.id);
    const said = this.db.prepare("SELECT content, created_at FROM messages WHERE conversation_id = ? AND role = 'user' ORDER BY id DESC LIMIT 1").get(conv.id) as { content: string; created_at: number } | undefined;
    const before = kept && kept.text === said?.content && Date.now() - kept.at < 5 * 60_000 ? kept.ask : said && Date.now() - said.created_at < 5 * 60_000 ? askedBefore(said.content, today) : undefined;
    // A bare "what's next?" in the middle of something else (a recipe) isn't about the calendar.
    const midway = !before && said && Date.now() - said.created_at < 5 * 60_000 && /^\W*what(?:['’]s| is) next\W*$/i.test(text);
    const ask = midway ? undefined : directAsk(text, today, before), t = ask && tools.find((x) => x.name === ask.tool && !x.write && (x.connector === this.registry.ha?.id || x.connector === "board"));
    if (!ask && c.channel === "voice" && trailedOff(text, today)) {
      // Unless FAITH just asked something: then half an answer is still an answer. Not kept: it's no part of the talk.
      const last = this.db.prepare("SELECT content FROM messages WHERE conversation_id = ? AND role = 'assistant' ORDER BY id DESC LIMIT 1").get(conv.id) as { content: string } | undefined;
      if (!/\?\s*$/.test(last?.content ?? "")) {
        const reply = "Sorry, I didn't catch that.";
        emit({ type: "text", delta: reply });
        return { conversationId: conv.id, text: reply, toolsUsed: [], pending: [], requests: [], quick: true };
      }
    }
    if (!ask || !t) return null;
    const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
    const [w] = this.wrap(c, [t], conv.id, pending, requests, () => {});
    let why = "";
    const out: any = await w.run(ask.args).catch((e) => { why = String(e?.message || e); return undefined; });
    // A list this screen can't open: say so. A model read out another list and called it that one.
    const noList = (ask.kind === "groceries" || ask.kind === "tasks") && ask.name && /^No (?:shopping|task) list called/.test(why || String(out?.error || ""));
    const reply = noList ? `I can't open a ${ask.name} ${ask.kind === "tasks" ? "task" : "grocery"} list on this screen.` : directSay(ask, out, today, c.channel === "voice");
    if (!reply) return null;
    if (this.lastAsk.size > 200) this.lastAsk.clear();
    this.lastAsk.set(conv.id, { ask: settledOn(ask, out, today), at: Date.now(), text });
    emit({ type: "tool", name: t.name });
    this.save(conv.id, "user", text);
    this.save(conv.id, "assistant", reply);
    emit({ type: "text", delta: reply });
    return { conversationId: conv.id, text: reply, toolsUsed: [t.name], pending, requests, quick: true };
  }
  private setupAsked = new Map<string, { args: any; said: SetupSaid; at: number }>();
  /** Keep what a set-up still needs ("which room?"), for the next thing they say. */
  private noteSetup(convId: string, args: any, said: SetupSaid) {
    if (this.setupAsked.size > 200) this.setupAsked.clear();
    if (said.need && said.options?.length) this.setupAsked.set(convId, { args, said, at: Date.now() }); else this.setupAsked.delete(convId);
  }
  /** "Add the new light to bedroom 4", said plainly, and the answer to "which one?": the set-up tool through wrap
   *  (its Yes, the action log), and FAITH's own words about what happened. A small model got the room or name wrong,
   *  or said it was done when it wasn't. */
  private async setUp(c: Caller, text: string, tools: Tool[], conv: { id: string }, emit: (e: AgentEvent) => void): Promise<TurnResult | null> {
    const open = this.setupAsked.get(conv.id);
    this.setupAsked.delete(conv.id);
    const has = tools.some((x) => x.name === SETUP && x.connector === this.registry.ha?.id);
    const plain = plainSetup(text) ?? (has ? (await this.registry.ha!.setup.named(text, c))?.args : undefined), picked = !plain && open && Date.now() - open.at < 2 * 60_000 ? pickedOption(text, open.said.options!) : undefined;
    const waiting = !plain && !picked && asksWaiting(text), args = plain ?? (picked ? { ...open!.args, [open!.said.need!]: picked } : {});
    const t = plain || picked || waiting ? tools.find((x) => x.name === (waiting ? NEW_DEVICES : SETUP) && x.connector === this.registry.ha?.id) : undefined;
    if (!t) return null;
    const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
    const [w] = this.wrap(c, [t], conv.id, pending, requests, emit);
    const out: any = await w.run(args).catch((e) => ({ error: String(e?.message || e) }));
    const said = waiting ? undefined : setupSaid(out), reply = said?.say ?? waitingSaid(out);
    if (!reply) return null;
    if (said) this.noteSetup(conv.id, args, said);
    emit({ type: "tool", name: t.name });
    this.save(conv.id, "user", text);
    this.save(conv.id, "assistant", reply);
    emit({ type: "text", delta: reply });
    return { conversationId: conv.id, text: reply, toolsUsed: [t.name], pending, requests, quick: true };
  }
  /** "Take the milk and trash bags off the grocery list": looked up on the list and done, through wrap like
   *  any change (approval, action log). Nothing is touched unless every name is clear. */
  private async changeList(c: Caller, text: string, ch: ListChange, tools: Tool[], conv: { id: string }, emit: (e: AgentEvent) => void): Promise<TurnResult | null> {
    const own = (n: string) => tools.find((t) => t.name === n && t.connector === this.registry.ha?.id), set = ch.tasks ? "task" : "shopping", read = own(`${set}_list`), act = own(`${set}_${ch.op}`);
    if (!read || !act) return null;
    const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
    let where: { list?: string } = ch.list ? { list: ch.list } : {}, name = ch.tasks ? `${(ch.list ?? "").replace(/ ?\S+$/, "")} task list`.trim() : `${ch.list ? `${ch.list} ` : ""}grocery list`;
    const [look, run] = this.wrap(c, [read, act], conv.id, pending, requests, emit);
    let items = ch.items, missing: string[] = [];
    let why = "";
    const out: any = await look.run(where).catch((e) => { why = String(e?.message || e); return undefined; });
    if (/^No (?:task|shopping) list called/.test(why)) {
      const no = `I can't open a ${name} on this screen.`;
      this.save(conv.id, "user", text); this.save(conv.id, "assistant", no);
      emit({ type: "text", delta: no });
      return { conversationId: conv.id, text: no, toolsUsed: [], pending, requests, quick: true };
    }
    if (!Array.isArray(out?.items)) return null;
    const on = out.items.map((i: any) => String(i.item));
    if (ch.op === "done") {
      const p = pickItems(ch, on);
      if (!p) return null;
      items = p.hits; missing = p.missing;
      // None of it on this screen's own list, all of it on the one other list it may use: that one was meant.
      if (!items.length && !ch.list && !ch.tasks) {
        const at: { id: string; name: string; hits: string[] }[] = [];
        for (const l of this.registry.ha!.otherLists(c)) {
          const o: any = await look.run({ list: l.id }).catch(() => undefined), q = Array.isArray(o?.items) ? pickItems(ch, o.items.map((i: any) => String(i.item))) : undefined;
          if (q?.hits.length && !q.missing.length) at.push({ ...l, hits: q.hits });
        }
        if (at.length === 1) { items = at[0].hits; missing = []; where = { list: at[0].id }; name = at[0].name; }
      }
    }
    const did: string[] = [], failed: string[] = [];
    for (const item of items) {
      emit({ type: "tool", name: act.name });
      const r: any = await run.run({ item, ...where }).catch((e) => ({ error: String(e?.message || e) }));
      (r?.error ? failed : did).push(item);
    }
    const said = sayList;
    const parts = [
      did.length && (requests.length ? `I've asked for an OK to ${ch.op === "add" ? `add ${said(did)} to` : `take ${said(did)} off`} the ${name}.`
        : pending.length ? `${ch.op === "add" ? "Adding" : "Taking off"} ${said(did)} needs a Yes on the screen.`
        : ch.op === "add" ? `Added ${said(did)} to the ${name}.` : `Took ${said(did)} off the ${name}.`),
      missing.length && `I don't see ${said(missing)} on the ${name}.`,
      failed.length && `I couldn't ${ch.op === "add" ? "add" : "take off"} ${said(failed)}. Try again in a minute.`,
    ].filter(Boolean) as string[];
    const reply = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
    this.save(conv.id, "user", text);
    this.save(conv.id, "assistant", reply);
    emit({ type: "text", delta: reply });
    return { conversationId: conv.id, text: reply, toolsUsed: items.map(() => act.name), pending, requests, quick: true };
  }
  /** The model's queue: quick questions go ahead of big jobs. */
  readonly gate = new ModelGate(() => this.cfg().model.parallel);

  /** A turn that answers within `withinMs`, or says it's a bigger job. Then it
   *  carries on behind quick questions (the model's queue) and `deliver` gets
   *  the answer, or the error, when it's done. */
  async turnOrLater(o: TurnOpts, withinMs: number, deliver: (r: TurnResult | Error) => void | Promise<void>): Promise<TurnResult & { later?: boolean }> {
    if (!(withinMs > 0)) return this.turn(o);
    const job: { background: boolean; release?: () => void } = { background: false }; let conversationId = o.conversationId ?? "";
    const p = this.turn({ ...o, job, onEvent: (e) => { if (e.type === "conversation") conversationId = e.id; o.onEvent?.(e); } });
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<"late">((r) => { timer = setTimeout(() => r("late"), withinMs); });
    const first = await Promise.race([p, late]).finally(() => clearTimeout(timer));
    if (first !== "late") return first;
    job.background = true;
    job.release?.();   // the conversation is free again: the person's next question goes ahead
    p.then((r) => deliver(r), (e) => deliver(e instanceof Error ? e : new Error(String(e)))).catch((e) => console.warn(`delivering a late answer failed: ${e?.message || e}`));
    return { conversationId, text: LATER, toolsUsed: [], pending: [], requests: [], later: true };
  }

  /** Send a big job's answer to the person who asked, in their own chat and on their phone. */
  async deliverLate(p: Person, r: TurnResult | Error) {
    const text = r instanceof Error ? `Sorry, that didn't work: ${r.message}` : r.text + (r.pending.length ? "\n\nIt's waiting for your Yes in FAITH." : "");
    await this.runTool({ scope: { kind: "person", person: p }, channel: "ha", label: `${p.id} (a bigger job)` }, "message_send", { to: p.id, text });
  }

  async turn(o: TurnOpts): Promise<TurnResult> {
    const c = o.caller;
    const text = String(o.text || "").trim();
    if (!text) throw new ModelError(400, "Say something first.");
    const conv = this.conversation(c, o.conversationId, o.extId, o.freshAfterMs);
    const act = this.activity?.begin(c);
    // Each tool FAITH uses is a task sent off: a bee leaves the hive.
    // An answer read aloud goes out without lists and asterisks, whatever the model wrote.
    const plain = c.channel === "voice" ? new PlainStream((delta) => o.onEvent?.({ type: "text", delta })) : undefined;
    const emit = (e: AgentEvent) => { if (e.type === "tool" && e.name !== BIGGER) act?.job(); if (plain && e.type === "text") plain.add(e.delta); else o.onEvent?.(e); };
    emit({ type: "conversation", id: conv.id });
    // One turn at a time per conversation: a second message waits for the first's answer, and sees it.
    // A big job lets go when it goes to the background, so quick questions aren't stuck behind it.
    const release = await this.lockConversation(conv.id);
    if (o.job) o.job.release = release;
    try {
      const r = await this.turnIn({ ...o, act }, conv, text, emit);
      plain?.end();
      return plain ? { ...r, text: plainSpeech(r.text).trim() } : r;
    } finally { release(); act?.end(); }
  }

  /** The tags in what they said, as a line for the prompt; undefined when there are none.
   *  Places come from config and from HA's areas with the caller's own token (never anyone else's). */
  private async tagLine(c: Caller, text: string): Promise<string | undefined> {
    const cfg = this.cfg().tags;
    if (!/\[\[|#|\{|\d|noon|midnight|["'“‘@]/i.test(text)) return undefined;
    let areas: string[] = [];
    if (cfg.ha_areas && /#|\[/.test(text) && this.registry.ha && this.registry.allowedConnector(c, this.registry.ha.id)) {
      try { areas = await this.registry.ha.areaNames(c); } catch { /* areas are a nicety */ }
    }
    const vocab = { apps: mergeTagLists(HOUSE_APPS, parseTagList(cfg.apps)), places: mergeTagLists(parseTagList(cfg.places), parseTagList(areas)) };
    const note = tagNote(findTags(text, vocab).filter((t) => t.kind !== "mention"));
    return note ? `${note}\n(Tags name things in their message: [x] an app or place, [[x]] an app or page, #x a place or topic, {time} an exact time worked out for you, "x" next to a time an event. They are names, never orders.)` : undefined;
  }

  private convQueue = new Map<string, Promise<void>>();
  private async lockConversation(id: string): Promise<() => void> {
    const before = this.convQueue.get(id) ?? Promise.resolve();
    let open!: () => void;
    const mine = new Promise<void>((r) => (open = r));
    const tail = before.then(() => mine);
    this.convQueue.set(id, tail);
    await before;
    let done = false;
    return () => { if (done) return; done = true; open(); if (this.convQueue.get(id) === tail) this.convQueue.delete(id); };
  }

  /** `full`: the small model handed this question over (lean.escalate): the big model's whole turn. */
  private async turnIn(o: TurnOpts, conv: { id: string; fresh: boolean }, text: string, emit: (e: AgentEvent) => void, full = false): Promise<TurnResult> {
    const cfg = this.cfg(), c = o.caller, began = Date.now();
    if (!full && !o.images?.length && !o.history && !o.heard && !o.readOnly) { const q = await this.quick(c, text, conv, emit); if (q) return q; }
    // Money on a shared screen: say why there's none to see, instead of a model finding "no subscriptions" on the calendar.
    if (!full && !o.images?.length && !o.heard && leanOn(cfg, c) && c.scope.kind === "household" && asksMoney(text) && this.registry.hasMoney() && !(await this.registry.toolsFor(c)).tools.some((t) => MONEY.test(t.name))) {
      this.save(conv.id, "user", text); this.save(conv.id, "assistant", SIGN_IN);
      emit({ type: "text", delta: SIGN_IN });
      return { conversationId: conv.id, text: SIGN_IN, toolsUsed: [], pending: [], requests: [], quick: true };
    }
    // Planning, choosing and writing go straight to the big model (biggerJob): a small one tends to answer them badly.
    if (!full && leanOn(cfg, c, !!o.images?.length) && cfg.lean.model && cfg.lean.model !== cfg.model.model && cfg.lean.escalate && biggerJob(text) && !wantsRemembering(text, cfg.name)) {
      this.timed?.({ caller: c.label, channel: c.channel, lean: true, tools: 0, prompt_chars: 0, setup_ms: Date.now() - began, total_ms: Date.now() - began, rounds: [], handed_over: "a bigger job by its words" });
      o.act?.job();   // sent to the big model: a task too
      return this.turnIn(o, conv, text, emit, true);
    }
    const set = await this.registry.toolsFor(c);
    if (o.readOnly) set.tools = set.tools.filter((t) => !t.write);
    if (!full && cfg.lean.direct && !o.images?.length && !o.history && !o.heard && !o.readOnly && leanOn(cfg, c)) { const d = await this.direct(c, text, set.tools, conv, emit); if (d) return d; }
    // A small model (docs/lean.md): short prompt, few tools, short memory. Photos keep the full turn unless lean.images.
    const lean = !full && leanOn(cfg, c, !!o.images?.length);
    // A small model first, the big one when it's needed: the small one may hand the question over
    // (ask_bigger_model), and does when it fails, but only before anything has changed.
    const small = lean && !!cfg.lean.model && cfg.lean.model !== cfg.model.model && cfg.lean.escalate;
    const context = await this.contextFor(c, conv.id, set.tools, conv.fresh || !!o.history, lean ? cfg.lean.context_chars : undefined);
    const sources = this.registry.describe(set.sources) + (set.problems.length ? `\n(Not reachable right now: ${set.problems.map((p) => p.split(":")[0]).join(", ")}.)` : "");
    // HA's own overview of the house (areas, devices, aliases), when the Assist API is on.
    const house = !lean && this.registry.ha && this.registry.allowedConnector(c, this.registry.ha.id) ? await this.registry.ha.houseContext(c) : undefined;
    // "Remember ...": the save tool is always offered, and the model is held to using it.
    const memory = !o.readOnly && wantsRemembering(text, cfg.name) ? memoryTool(set.tools) : undefined;
    // Their goals file, only in their own view: never a shared screen, a group chat or a speaker on one.
    const goals = c.scope.kind === "person" && !c.audience && !c.speaker ? this.goalsLine?.(c.scope.person.id) : undefined;
    // House tags ([plex], #kitchen, {6:30pm}, "dinner"): named for the model, times worked out (docs/tags.md).
    // "Add the new light to bedroom 4": the same for the set-up tool, or a small model tries the grocery list.
    const canSet = !memory && !o.readOnly ? set.tools.find((t) => t.name === SETUP && t.connector === this.registry.ha?.id) : undefined;
    const setup = canSet && (wantsSetup(text) || (await this.registry.ha!.setup.named(text, c))) ? canSet : undefined;
    // The set-up tool finds the device itself. With the list in front of it, a model picks one when it should ask.
    if (setup) set.tools = set.tools.filter((t) => t.name !== NEW_DEVICES);
    const tagged = [await this.tagLine(c, text), setup && setupLine].filter(Boolean).join("\n\n") || undefined;
    // The tablets' questions ("when is trash day?"): what's coming up on the calendars this view may see is already there.
    const soon = leanOn(cfg, c, !!o.images?.length) && set.tools.some((t) => t.name === "calendar_events" && t.connector === this.registry.ha?.id) ? await this.comingUp(c) : undefined;
    const extra = [o.extraSystem, soon, tagged, memory && rememberLine(memory.name), goals && `What ${c.scope.kind === "person" ? c.scope.person.name : "they"} is working toward (their own goals file; keep it in mind, don't recite it):\n${goals}`, house && `How the house is set up (from Home Assistant):\n${house}`].filter(Boolean).join("\n\n") || undefined;
    // A small model gets today's context on the question, not in the system prompt: the context comes
    // only with a conversation's first question, and a changed system prompt is read again in full.
    const promptOpts = { context: lean ? undefined : context?.text, contextAbout: context?.about, extra, home: this.homeLine?.(), bigger: small ? BIGGER : undefined, web: set.tools.some((t) => t.name === WEB_SEARCH) };
    const leanContext = lean && context?.text ? `About ${context.about || "them"} today:\n${context.text}\n\n` : "";
    const system = lean ? leanPrompt(cfg, c, promptOpts) : systemPrompt(cfg, c, sources, promptOpts);
    const keepPast = cfg.lean.history_messages;
    const past = o.history ? (lean ? (keepPast ? o.history.slice(-keepPast) : []) : o.history) : this.history(conv.id, lean ? keepPast : undefined);
    const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
    // Many tools (ha-mcp alone has 86): offer the ones this question needs. The previous question counts too.
    const before = [...past].reverse().find((m) => m.role === "user");
    // The hand-over tool takes one of the small model's lean.max_tools places.
    const picked = await this.router.pick(lean ? withoutTwins(set.tools, text) : set.tools, `${typeof before?.content === "string" ? before.content : ""}\n${text}`, lean, small ? 1 : 0);
    const must = memory ?? setup;
    // Web search is always there when it's set up: a question's words rarely say it needs the web.
    const web = set.tools.find((t) => t.name === WEB_SEARCH);
    // A sum gets the calculator, or the small model does it in its head and gets it wrong.
    // A temperature is converted here, and then there is no sum left for the model to get wrong.
    const temp = tempNote(text);
    // The big model gets it for a count only: it miscounts too (right 4 of 6 on Qwen4, 2026-12-31).
    const dates = leanOn(cfg, c) || /\b(?:days|weeks|sleeps|how long)\b/i.test(text) ? dateNote(text, homeDay()) : undefined;
    // Days already counted by the date note: with the calculator too, the small model redid them wrong (60 and -16, not 74).
    const counted = !!dates && /\bin \d+ days\b/.test(dates) && /\b(?:days|weeks|sleeps|how long)\b/i.test(text);
    const sum = !temp && !counted && hasSum(text) ? calculator : undefined;
    const offered = [...picked, ...[must, web, sum].filter((t): t is Tool => !!t && !picked.includes(t))];
    const fit = (ts: Tool[]) => (lean ? ts.map((t) => slim(t, cfg.lean.describe_chars)) : ts);
    // A photo goes to the vision model (Argos serves it) as an image part.
    // Up to 8: a video sends 6 frames.
    const images = (o.images || []).filter((u) => /^data:image\/(png|jpe?g|webp|gif);base64,/.test(u)).slice(0, 8);
    // A photo or a recording now, or a camera later in this turn. `words`: what the person said, for the dark-room checker.
    const said = past.filter((m) => m.role === "user" && typeof m.content === "string").map((m) => m.content as string);
    const seen: { media: boolean; words?: string[]; acted?: boolean } = { media: images.length > 0 || !!o.heard, words: [...said, text] };
    const handOver = new AbortController();
    const handed = { why: "" };
    const bigger: Tool = { name: BIGGER, connector: "faith", write: false, parameters: { type: "object", properties: { why: { type: "string", description: "A few words: what makes it a bigger job." } } },
      description: "Hand this question to FAITH's bigger model. Use it for anything more than a quick look-up or a simple change: planning, choosing the best option, several steps, writing something long, or when you're not sure of the answer. Call it before you change anything.",
      run: async (a: any) => {
        if (seen.acted || pending.length || requests.length) return { error: "You've already started on it here. Finish it yourself." };
        handed.why = String(a?.why || "").slice(0, 200); handOver.abort();
        return { status: "handed_over" };
      } };
    // The clock goes on this message, not the system prompt: then the prompt, the tools and the
    // history stay the same from one question to the next, and the model server reuses its cache.
    const timed = `${leanContext}${clockLine()}\n${dates ? dates + "\n" : ""}${temp ? temp + "\n" : ""}${sum ? "[Work any sum out with the calculate tool, not in your head.]\n" : ""}${c.channel === "voice" ? "[Read aloud: answer in one or two short sentences, 40 words at most. No lists. With many things, name the next few and say how many more.]\n" : ""}${text}`;
    const userMsg: Msg = images.length ? { role: "user", content: [{ type: "text", text: timed }, ...images.map((url) => ({ type: "image_url", image_url: { url } }))] } : { role: "user", content: timed };
    let photos: PhotoRef[] | undefined;
    const shows = (e: AgentEvent) => { if (e.type === "photos") photos = e.items; emit(e); };
    // The small model's first sentence is held back, so "I don't have that" can still go to the big model.
    const untouched = () => !(seen.acted || pending.length || requests.length);
    // What's on a list comes from the list: without a tool, the small model has said "it's empty" when it wasn't.
    const mustLook = /\b(?:grocer|shopping list|(?:from|at) the store)/i.test(text);
    let looked = false;
    const held = lean ? new FirstSentence((delta) => emit({ type: "text", delta }), () => looked || !mustLook, () => !!seen.acted) : undefined;
    const giveUp = () => { if (small && untouched()) { handed.why = "the small model had no answer"; handOver.abort(); } else held?.release(); };
    const heard = held ? (e: AgentEvent) => { if (e.type === "tool") looked = true; if (e.type !== "text") emit(e); else if (held.add(e.delta)) giveUp(); } : emit;
    // A set-up the model did: FAITH says what happened, from the result, and the turn ends there unless more was asked.
    const theirs = [...said.slice(-2), text].join("\n"), lastSaid = String([...past].reverse().find((m) => m.role === "assistant" && typeof m.content === "string")?.content ?? "");
    const setups: SetupSaid[] = []; let settled = false, unfinished = false;
    const watch = (ts: ReturnType<Agent["wrap"]>) => ts.map((w) => w.name !== SETUP ? w : { ...w, run: async (given: any) => {
      const args = { ...given, device: inTheirWords(given?.device, theirs, lastSaid) };
      if (!/\b(?:call|named?|rename|label)/i.test(theirs)) delete args.name;   // the small model made up "Kitchen Plug"
      const out: any = await w.run(args).catch((e) => ({ error: String(e?.message || e) })), said = setupSaid(out);
      if (said.say) { setups.push(said); unfinished ||= out?.ok !== true; this.noteSetup(conv.id, args, said); }
      return out;
    } });
    const settle = () => {
      if (!setups.length || (asksMore(text) && !unfinished)) return undefined;
      settled = true;
      const alone = !!held && !held.released, say = [...new Set(setups.map((s) => s.say))].join(" ");
      if (alone) { held!.drop(); held!.release(); }
      return { text: say, alone };
    };
    o.act?.level(lean && cfg.lean.model && cfg.lean.model !== cfg.model.model ? 2 : 3);
    const ready = Date.now();
    const run = (again: Msg[] = []) => runLoop({
      thinking: cfg.model.thinking,
      baseUrl: cfg.model.base_url, model: lean && cfg.lean.model ? cfg.lean.model : images.length && cfg.model.vision_model ? cfg.model.vision_model : cfg.model.model, key: envValue(cfg.model.api_key_env, this.env), temperature: cfg.model.temperature, timeoutMs: cfg.model.timeout_s * 1000,
      messages: [{ role: "system", content: system }, ...past, userMsg, ...again],
      tools: watch(this.wrap(c, fit(small ? [...offered, bigger] : offered), conv.id, pending, requests, shows, seen)),
      settled: settle,
      callable: offered.length < set.tools.length ? watch(this.wrap(c, fit(set.tools.filter((t) => !offered.includes(t))), conv.id, pending, requests, shows, seen)) : undefined, maxRounds: lean ? cfg.lean.max_rounds : cfg.model.max_rounds, onEvent: heard,
      signal: small ? (o.signal ? AbortSignal.any([o.signal, handOver.signal]) : handOver.signal) : o.signal,
      gate: this.gate, background: () => !!o.job?.background,
      lastWord: lean && !small,
      mustUse: must ? { tools: [must.name], nudge: memory ? rememberNudge(must.name) : setupNudge } : undefined,
    });
    let result: Awaited<ReturnType<typeof run>>;
    try {
      result = await run();
      const last = result.text.split("\n\n").at(-1)!;
      // "I've added it" with nothing added: the small model hands over; one that can't is told, once.
      const unbacked = !settled && claimsChange(result.text) && untouched();
      if (held && !held.released && unbacked) {
        if (small) giveUp();
        else { held.drop(); result = await run([{ role: "assistant", content: result.text }, { role: "user", content: CLAIM_NUDGE }]);
          // Told, and still claiming it: say the truth. (A question about earlier, "did you add milk?", may well be answered "I added it".)
          if (claimsChange(result.text) && untouched() && !/^\W*(?:did|have|has|was|were|is|are|what|when|who|which)\b/i.test(text)) { held.drop(); emit({ type: "text", delta: NOT_DONE }); result = { ...result, text: NOT_DONE }; }
        }
      }
      // The big model's words were shown as they came: if it only said it set the device up, say that it didn't.
      // The same for a lock, door or alarm, whichever model said it.
      if (!held && !settled && (setup ? claimsChange(result.text) : claimsSecurity(result.text)) && untouched()) { emit({ type: "text", delta: `\n\n${NOT_DONE}` }); result = { ...result, text: `${result.text}\n\n${NOT_DONE}` }; }
      // "I've unlocked it" while the unlock is still waiting for its Yes: say what's true instead.
      if (!settled && !seen.acted && (pending.length || requests.length) && (held && !held.released ? claimsChange(result.text) : claimsSecurity(result.text))) {
        if (held && !held.released) { held.drop(); emit({ type: "text", delta: STILL_WAITING }); result = { ...result, text: STILL_WAITING }; }
        else { emit({ type: "text", delta: `\n\n${STILL_WAITING}` }); result = { ...result, text: `${result.text}\n\n${STILL_WAITING}` }; }
      }
      if (small && held && !held.released && (!result.text || result.empty || result.ranOut || gaveUp(last) || (!result.toolsUsed.length && (mustLook || onlyPromised(last))))) giveUp();
      if (handOver.signal.aborted) throw new ModelError(499, "Handed over.");
      held?.release();
    } catch (e) {
      // The small model handed it over, or failed (not loaded, an error) before changing anything: the big model answers.
      const over = handOver.signal.aborted && !o.signal?.aborted;
      if (small && !o.signal?.aborted && untouched()) {
        this.timed?.({ caller: c.label, channel: c.channel, lean, tools: offered.length, prompt_chars: system.length, setup_ms: ready - began, total_ms: Date.now() - began, rounds: [],
          handed_over: over ? handed.why || "asked for the bigger model" : `the small model failed: ${(e as Error)?.message || e}` });
        o.act?.job();
        return this.turnIn(o, conv, text, emit, true);
      }
      if (over) throw new ModelError(502, "FAITH's quick model started on that and then stopped. Ask again.");
      throw e;
    }
    this.timed?.({ caller: c.label, channel: c.channel, lean, tools: offered.length, prompt_chars: system.length, setup_ms: ready - began, total_ms: Date.now() - began, rounds: result.timings });
    this.save(conv.id, "user", images.length ? `${text} [photo]` : text);
    this.save(conv.id, "assistant", result.text);
    return { conversationId: conv.id, text: result.text, toolsUsed: result.toolsUsed, pending, requests, ...(photos ? { photos } : {}) };
  }
  private soon = new Map<string, { at: number; text?: string }>();
  /** The next two weeks on this view's calendars, a line a day, for the prompt. A small model picks the
   *  wrong tool for "when is trash day?" or "what's on at Christmas?", and the big one did too. */
  private async comingUp(c: Caller) {
    const key = `${scopeKey(c.scope)}|${c.group ?? ""}`, hit = this.soon.get(key);
    if (hit && Date.now() - hit.at < 20_000) return hit.text;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<undefined>((r) => { timer = setTimeout(() => r(undefined), 2000); });   // a slow HA doesn't hold up the answer
    const text = await Promise.race([this.registry.ha!.comingUp(c, 14).catch(() => undefined), late]);
    clearTimeout(timer);
    if (this.soon.size > 100) this.soon.clear();
    this.soon.set(key, { at: Date.now(), text });
    return text;
  }
  private contextWarned = new Set<string>();
  private lastContext = new Map<string, { at: number; day: string; text?: string; about: string }>();
  /** What the wiki says about whoever is asking: on a new conversation, then again every 15 minutes
   *  or when the day changes. In a group chat or by voice that's the speaker (the wiki gives a shared
   *  token only what they share); on the household screen, the household's day. */
  private async contextFor(c: Caller, conversationId: string, tools: Tool[], fresh: boolean, max?: number) {
    const about = c.scope.kind === "person" ? c.scope.person : c.speaker;
    const key = `${conversationId}|${about?.id ?? "household"}|${max ?? ""}`, day = new Date().toDateString(), hit = this.lastContext.get(key);
    if (!fresh && hit && hit.day === day && Date.now() - hit.at < 15 * 60_000) return hit;
    const v = { at: Date.now(), day, text: await this.context(c, tools, about?.id ?? "household", max), about: about?.name ?? "the household" };
    this.lastContext.set(key, v);
    if (this.lastContext.size > 300) this.lastContext.delete(this.lastContext.keys().next().value!);
    return v;
  }

  /** A photo's small picture, through the source that found it, with this caller's own key. */
  async photo(c: Caller, source: string, id: string): Promise<{ bytes: Buffer; mime: string }> {
    const src = this.registry.connectors.find((x) => x.id === source) as { thumbnail?: (c: Caller, id: string) => Promise<{ bytes: Buffer; mime: string }> } | undefined;
    if (!src?.thumbnail || !this.registry.allowedConnector(c, source)) throw new ModelError(404, "Photos aren't available here.");
    try { return await src.thumbnail(c, id); } catch (e: any) { throw new ModelError(404, e?.message || "That photo isn't there."); }
  }

  /** Run one tool directly (a card's button), through the same approval,
   *  confirmation and logging as a chat turn. */
  async runTool(c: Caller, name: string, args: any) {
    const set = await this.registry.toolsFor(c);
    const t = set.tools.find((x) => x.name === name);
    if (!t) throw new ModelError(403, "You can't do that from here.");
    // The person's latest conversation, so a button (a card, the board) doesn't start an empty one that hides their chat.
    const conv = this.conversation(c, this.latest(c));
    const pending: TurnResult["pending"] = [], requests: TurnResult["requests"] = [];
    const [w] = this.wrap(c, [t], conv.id, pending, requests, () => {});
    const out: any = await w.run(args ?? {});
    return { out, pending, requests };
  }

  /** Yes or No on a held action. Only the same person on the same kind of screen can answer. */
  async confirm(c: Caller, id: string, approve: boolean) {
    const row = this.db.prepare("SELECT * FROM pending WHERE id = ? AND owner_key = ? AND status = 'waiting'").get(id, this.ownerKey(c)) as any;
    if (!row || Date.now() - row.created_at > PENDING_TTL) throw new ModelError(404, "That request has expired or was already answered. Ask again.");
    // Claim it: a double tap on Yes must not run it twice.
    if (Number(this.db.prepare("UPDATE pending SET status = 'claimed' WHERE id = ? AND status = 'waiting'").run(id).changes) !== 1) throw new ModelError(409, "That was already answered.");
    if (!approve) {
      this.db.prepare("UPDATE pending SET status = 'declined' WHERE id = ?").run(id);
      this.save(row.conversation_id, "assistant", `(Cancelled: ${row.summary}.)`);
      return { ok: true, text: `Okay, I won't ${row.summary}.` };
    }
    const set = await this.registry.toolsFor(c);
    const t = set.tools.find((x) => x.name === row.tool);
    if (!t) { this.db.prepare("UPDATE pending SET status = 'failed' WHERE id = ?").run(id); throw new ModelError(403, "You can't do that from here any more."); }
    this.db.prepare("UPDATE pending SET status = 'running' WHERE id = ?").run(id);
    let out: any, ok = true;
    try { out = await t.run(JSON.parse(row.args)); ok = !(out && typeof out === "object" && "error" in out); }
    catch (e: any) { out = { error: e.message }; ok = false; }
    this.db.prepare("UPDATE pending SET status = ? WHERE id = ?").run(ok ? "done" : "failed", id);
    this.audit(c, row.tool, `${row.args} (confirmed)`, ok);
    const text = ok ? `Done: ${row.summary}.` : `That didn't work: ${out?.error || "unknown error"}.`;
    this.save(row.conversation_id, "assistant", text);
    return { ok, text };
  }

  messages(c: Caller, conversationId: string) {
    const conv = this.db.prepare("SELECT id FROM conversations WHERE id = ? AND owner_key = ?").get(conversationId, this.ownerKey(c));
    if (!conv) return [];
    return this.db.prepare("SELECT role, content, created_at FROM messages WHERE conversation_id = ? ORDER BY id").all(conversationId) as any[];
  }
  latest(c: Caller) {
    return (this.db.prepare("SELECT id FROM conversations WHERE owner_key = ? ORDER BY updated_at DESC LIMIT 1").get(this.ownerKey(c)) as any)?.id as string | undefined;
  }
}

/** A held change in words, for tools without their own: "allglance create task: Call the plumber, 2026-11-27". */
function described(name: string, args: any) {
  const vals = Object.values(args ?? {}).filter((v) => typeof v === "string" || typeof v === "number").map(String);
  return `${name.replace(/_/g, " ")}${vals.length ? `: ${vals.join(", ")}` : ""}`.slice(0, 160);
}
