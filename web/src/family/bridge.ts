// The family app in a browser: the desktop app's page (desktop/src/renderer) with this bridge in
// place of Electron's. It follows the same apps contract (docs/clients.md), but signs in with the
// browser's session cookie (Authentik in front of FAITH, or a FAITH password) instead of a key.
// Nothing here holds a token: the cookie is httpOnly, and FAITH decides what this person sees.
import { NOT_ANSWERING, parseSse, type ChatEvent, type InboxItem, type Person } from "@desktop/faith";
import type { FaithBridge, ScreenPerson, State } from "@desktop/shared";

type Settings = State["settings"];
const DEFAULTS: Settings = { readAloud: false, notifications: false, startAtLogin: false, shortcut: "", layout: "voice-dashboard" };
const KEY = "faith.family";
type Kept = { settings: Settings; conversationId?: string; inboxSeen?: number; person?: string };

class Problem extends Error { constructor(message: string, public status = 0) { super(message); } }

function load(): Kept {
  try { const k = JSON.parse(localStorage.getItem(KEY) || "{}"); return { ...k, settings: { ...DEFAULTS, ...(k.settings || {}) } }; } catch { return { settings: { ...DEFAULTS } }; }
}
function save(k: Kept) { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* private mode: settings last this visit */ } }

type Listener<A extends unknown[]> = (...a: A) => void;
function hub<A extends unknown[]>() {
  const ls = new Set<Listener<A>>();
  return { on: (f: Listener<A>) => { ls.add(f); return () => { ls.delete(f); }; }, emit: (...a: A) => ls.forEach((f) => f(...a)) };
}

export function webBridge(fetcher: typeof fetch = (...a) => fetch(...a)): FaithBridge {
  let kept = load(), person: Person | undefined, inbox: InboxItem[] = [], unread = 0, watching: AbortController | undefined;
  const chat = hub<[string, ChatEvent]>(), inboxH = hub<[InboxItem[], number]>(), status = hub<[string | null]>(), signedOutH = hub<[string]>();
  const askH = hub<[]>(), show = hub<["ask" | "board" | "projects" | "inbox"]>(), layout = hub<[Settings["layout"]]>();
  const asks = new Map<string, AbortController>();
  const keep = (patch: Partial<Kept>) => { kept = { ...kept, ...patch }; save(kept); };

  const lost = (message: string) => {
    person = undefined; watching?.abort(); watching = undefined; inbox = []; unread = 0;
    keep({ conversationId: undefined, inboxSeen: undefined, person: undefined });
    signedOutH.emit(message);
  };
  async function req(method: string, path: string, o: { json?: unknown; body?: BodyInit; type?: string; timeoutMs?: number; signal?: AbortSignal } = {}) {
    const headers: Record<string, string> = {};
    if (o.json !== undefined) headers["Content-Type"] = "application/json";
    if (o.type) headers["Content-Type"] = o.type;
    const signal = AbortSignal.any([AbortSignal.timeout(o.timeoutMs ?? 30_000), ...(o.signal ? [o.signal] : [])]);
    let r: Response;
    try {
      r = await fetcher(path, { method, headers, credentials: "same-origin", body: o.json !== undefined ? JSON.stringify(o.json) : o.body, signal });
    } catch {
      throw new Problem(o.signal?.aborted ? "Stopped." : NOT_ANSWERING);
    }
    if (r.status === 401 && person) { lost("You're signed out of FAITH. Sign in again."); throw new Problem("Sign in first.", 401); }
    if (!r.ok) {
      const d: any = await r.json().catch(() => ({}));
      throw new Problem(d?.error || d?.message || `FAITH answered ${r.status}.`, r.status);
    }
    return r;
  }
  const json = async <T = any>(method: string, path: string, body?: unknown, timeoutMs?: number): Promise<T> => (await req(method, path, { json: body, timeoutMs })).json() as Promise<T>;
  const enc = encodeURIComponent;

  const gotItems = (items: InboxItem[], fresh: boolean) => {
    const known = new Set(inbox.map((i) => i.id));
    const add = items.filter((i) => !known.has(i.id));
    inbox = [...add.reverse(), ...inbox].slice(0, 100);
    if (fresh && add.length) {
      unread += add.length;
      if (kept.settings.notifications && "Notification" in window && Notification.permission === "granted") {
        for (const it of add.slice(0, 3)) {
          const n = new Notification(it.title || "FAITH", { body: it.text });
          n.onclick = () => { window.focus(); show.emit(it.kind === "approval" ? "board" : "inbox"); };
        }
      }
    }
    inboxH.emit(inbox, unread);
  };
  // The inbox's long poll (clients.md section 5), while this page is open.
  async function watch() {
    if (watching) return;
    const ctl = (watching = new AbortController());
    let backoff = 2000;
    while (!ctl.signal.aborted && person) {
      try {
        const after = kept.inboxSeen, fresh = after !== undefined, wait = fresh ? 30 : 0;
        const r = await req("GET", `/api/inbox?after=${after ?? 0}&wait=${wait}`, { timeoutMs: (wait + 15) * 1000, signal: ctl.signal });
        const d: any = await r.json();
        keep({ inboxSeen: Number(d.last) || after || 0 });
        const items: InboxItem[] = Array.isArray(d.items) ? d.items : [];
        if (items.length || !fresh) gotItems(items, fresh);
        status.emit(null); backoff = 2000;
      } catch (e) {
        if (ctl.signal.aborted || !person) return;
        status.emit(e instanceof Error ? e.message : String(e));
        await new Promise((r) => setTimeout(r, backoff)); backoff = Math.min(backoff * 2, 60_000);
      }
    }
  }

  async function state(): Promise<State> {
    const s: any = await json("GET", "/api/session").catch((e) => { throw e instanceof Problem ? e : new Problem(NOT_ANSWERING); });
    const p: Person | undefined = s?.person ? { id: s.person.id, name: s.person.name, role: s.person.role, color: s.person.color } : undefined;
    // Someone else on this browser (or a shared screen back to everyone): a fresh chat.
    if ((kept.person ?? null) !== (p?.id ?? null)) { watching?.abort(); watching = undefined; inbox = []; unread = 0; keep({ conversationId: undefined, inboxSeen: undefined, person: p?.id }); }
    person = p;
    if (p) void watch();
    const screen = s?.device ? { id: String(s.device.id), name: String(s.device.name || s.device.id), faceScan: !!s.face_scan, faceUnlock: !!s.face_unlock, suggested: s.suggested ?? null, remaining: s.remaining_seconds ?? null } : undefined;
    return { signedIn: !!p, url: location.origin, person: p, settings: kept.settings, keyring: "os", platform: "web", ...(screen ? { screen } : {}) };
  }

  return {
    state,
    async signIn(_url, id, password) {
      await json("POST", "/api/auth/password", { person: id.trim().toLowerCase(), password });
      keep({ conversationId: undefined, inboxSeen: undefined });
      return state();
    },
    async signOut() {
      await json("POST", "/api/auth/logout", {}).catch(() => {});
      lost("Signed out of FAITH in this browser.");
      return state();
    },
    async setSettings(patch) {
      const next = { ...kept.settings, ...patch };
      if (patch.notifications && "Notification" in window && Notification.permission !== "granted") {
        if ((await Notification.requestPermission()) !== "granted") throw new Problem("The browser said no to notifications. Allow them for this site in the browser's settings.");
      }
      keep({ settings: next });
      if (patch.layout) layout.emit(patch.layout);
      return state();
    },
    async ask(q) {
      const id = Math.random().toString(36).slice(2), ctl = new AbortController();
      asks.set(id, ctl);
      void (async () => {
        try {
          const r = await req("POST", "/api/chat", { json: { text: q.text, images: q.images?.slice(0, 4), conversation_id: kept.conversationId, ...(q.spoken ? { spoken: true } : {}) }, timeoutMs: 15 * 60_000, signal: ctl.signal });
          const reader = r.body!.getReader(), dec = new TextDecoder();
          let buf = "";
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let nl: number;
            while ((nl = buf.indexOf("\n")) >= 0) {
              const e = parseSse(buf.slice(0, nl).replace(/\r$/, ""));
              buf = buf.slice(nl + 1);
              if (!e) continue;
              if (e.type === "conversation") keep({ conversationId: e.id });
              chat.emit(id, e);
            }
          }
        } catch (e) {
          chat.emit(id, { type: "error", message: ctl.signal.aborted ? "Stopped." : e instanceof Problem ? e.message : NOT_ANSWERING });
        } finally { asks.delete(id); }
      })();
      return id;
    },
    async stop(id) { asks.get(id)?.abort(); },
    async newTopic() { keep({ conversationId: undefined }); },
    async latest() {
      const d = await json("GET", "/api/chat/latest");
      if (d?.conversation_id) keep({ conversationId: d.conversation_id });
      return Array.isArray(d?.messages) ? d.messages : [];
    },
    confirm: (id, approve) => json("POST", `/api/chat/confirm/${enc(id)}`, { approve }),
    approvals: () => json("GET", "/api/approvals"),
    decide: (id, approve) => json("POST", `/api/approvals/${enc(id)}`, { approve }),
    dashboard: () => json("GET", "/api/dashboard"),
    board: () => json("GET", "/api/board"),
    writeBrief: () => json("POST", "/api/board/brief", {}, 5 * 60_000),
    addLog: (text, project) => json("POST", "/api/board/log", { text, ...(project ? { project } : {}) }),
    addProject: (name, st, next) => json("POST", "/api/board/projects", { name, ...(st ? { status: st } : {}), ...(next ? { next } : {}) }),
    updateProject: (name, patch) => json("PATCH", `/api/board/projects/${enc(name)}`, patch),
    importOrb: () => json("POST", "/api/board/import", { from: "orb" }, 60_000),
    projects: (resolved) => json("GET", `/api/projects${resolved ? "?resolved=1" : ""}`),
    setProjectInstructions: (p, instructions) => json("PUT", `/api/projects/${enc(p)}`, { instructions }),
    projectThread: (p, t) => json("GET", `/api/projects/${enc(p)}/threads/${enc(t)}`),
    startThread: (p, brief, title, throwaway) => json("POST", `/api/projects/${enc(p)}/threads`, { brief, ...(title ? { title } : {}), ...(throwaway ? { throwaway: true } : {}) }),
    messageThread: (p, t, text) => json("POST", `/api/projects/${enc(p)}/threads/${enc(t)}/message`, { text }),
    resolveThread: (p, t, resolved) => json("PUT", `/api/projects/${enc(p)}/threads/${enc(t)}/resolved`, { resolved }),
    async transcribe(audio, mime) {
      const r = await req("POST", "/api/voice/transcribe", { body: new Blob([audio]), type: mime.split(";")[0] || "audio/webm", timeoutMs: 120_000 });
      return String(((await r.json()) as any).text || "").trim();
    },
    async speak(text) { return (await req("POST", "/api/voice/speak", { json: { text }, timeoutMs: 120_000 })).arrayBuffer(); },
    async photo(source, id) {
      const b = await (await req("GET", `/api/photos/${enc(source)}/${enc(id)}`, { timeoutMs: 60_000 })).blob();
      return new Promise<string>((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result)); f.onerror = () => no(new Problem("That photo couldn't be shown.")); f.readAsDataURL(b); });
    },
    async openLink(url) { if (/^https?:\/\//.test(url)) window.open(url, "_blank", "noopener,noreferrer"); },
    async inbox() { return inbox; },
    async markRead() { unread = 0; inboxH.emit(inbox, unread); },
    async pair(code) { await json("POST", "/api/pair", { code: code.trim() }); return state(); },
    async people() {
      const list: any[] = await json("GET", "/api/people");
      return list.map((p): ScreenPerson => ({ id: p.id, name: p.name, role: p.role, color: p.color, pin: !!p.methods?.pin }));
    },
    async pinSignIn(id, pin) { await json("POST", "/api/auth/pin", { person: id, pin }); return state(); },
    async faceSignIn(id) { await json("POST", "/api/auth/face", { person: id }); return state(); },
    async faceFrame(image) { const d: any = await json("POST", "/api/hub/face", { image }, 20_000); return d?.suggested ?? null; },
    whiteboard: (board, since) => json("GET", `/api/whiteboard?${new URLSearchParams({ ...(board ? { board } : {}), ...(since !== undefined ? { since: String(since) } : {}) })}`),
    whiteboardDo: (op, board, stroke) => json("POST", `/api/whiteboard/${op}`, { board, ...(stroke ? { stroke } : {}) }),
    async activity() { await json("POST", "/api/activity", {}).catch(() => {}); },
    onChat: chat.on, onInbox: inboxH.on, onStatus: status.on, onSignedOut: signedOutH.on, onAsk: askH.on, onShow: show.on, onLayout: layout.on,
  };
}
