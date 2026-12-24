/** faith-home-card: one FAITH tab for a Home Assistant dashboard. Put it alone on a panel view:
 *    type: custom:faith-home-card
 *    screen: kitchen          (a shared tablet; leave it out on a person's own phone)
 *    layout: dashboard        (focus, panel or dashboard: where it starts; each tablet remembers its pick)
 *    show_switch: true        (false hides the layout buttons, for a locked kiosk)
 *  The three layouts are the FAITH app's: Voice focus (just talk), Voice panel (talk, a big clock and a
 *  few panels), Voice dashboard (everything: the day's sections, the whiteboard and the chat).
 *  Who's here, PIN and face sign-in work as on the hub card; FAITH decides every view. */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Api, CardConfig } from "./bridge";
import {
  AskBar, Avatar, Held, HubCard, Md, Money, PairForm, Photos, PinPad, Section, Teach, friendly, greeting, loadPeople, niceTime, plain, signOut, upcoming,
  useChat, useFaceScan, useHubKeepAlive, useSignOutIn, useView, type CardData, type People, type Person, type View,
} from "./cards";
import { Emblem } from "../emblem/Emblem";
import { paint, toPoint, type Stroke } from "../whiteboard/paint";

type Mode = "focus" | "panel" | "dashboard";
const MODES: [Mode, string, string][] = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]];
const isMode = (v: unknown): v is Mode => MODES.some(([m]) => m === v);

export function HomeCard({ api, config }: { api: Api; config: CardConfig }) {
  const key = `faith.home.layout.${api.screen || "mine"}`;
  const [mode, setMode] = useState<Mode>(() => {
    let kept: string | null = null;
    try { kept = localStorage.getItem(key); } catch { /* private mode */ }
    return isMode(kept) ? kept : isMode(config.layout) ? config.layout : "dashboard";
  });
  const choose = (m: Mode) => { setMode(m); try { localStorage.setItem(key, m); } catch { /* this visit only */ } };
  const switcher = config.show_switch === false ? null : (
    <div className="home-switch" role="group" aria-label="Layout">
      {MODES.map(([m, name, icon]) => <button key={m} className={mode === m ? "on" : ""} aria-pressed={mode === m} onClick={() => choose(m)} title={name}><ha-icon icon={icon} /><span>{name}</span></button>)}
    </div>
  );
  if (mode === "focus") return <div className="home">{switcher && <div className="home-bar">{switcher}</div>}<HubCard api={api} config={{ ...config, cards: ["today"] }} /></div>;
  return <Home api={api} config={config} mode={mode} switcher={switcher} />;
}

function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  return now;
}

function Home({ api, config, mode, switcher }: { api: Api; config: CardConfig; mode: Mode; switcher: ReactNode }) {
  const { data, err, load } = useView<View>(api, "/api/ha/view", {}, 30_000);
  const c = useChat(api, mode === "panel" ? config.speak !== false : config.speak === true);
  const now = useNow();
  const [people, setPeople] = useState<People | null>(null), [pick, setPick] = useState<Person | null>(null), [teaching, setTeaching] = useState(false), [money, setMoney] = useState(false);
  useEffect(() => { if (!data?.hub) setTeaching(false); setMoney(false); }, [data?.hub?.person.id]);
  useHubKeepAlive(api, data);
  const leaving = useSignOutIn(api, data, load);
  const shared = !!api.screen && !!data && !data.person;
  useEffect(() => { if (shared && data?.can_sign_in) loadPeople(api).then(setPeople).catch(() => {}); }, [shared, data?.can_sign_in, data?.hub?.person.id]);
  const camErr = useFaceScan(api, !!(shared && people?.face_scan && !pick && !teaching && !money), (id) => setPeople((p) => (p && p.suggested !== id ? { ...p, suggested: id } : p)));
  const me = data?.hub?.person ?? data?.person ?? null;
  const ask = (q: string) => { if (!c.busy) c.send({ text: q }, q); };

  return (
    <ha-card class="home">
      <div className="home-top">
        <div>
          <div className="clock">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
          <div className="eyebrow">{now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
        </div>
        <div className="hello">{greeting(now)}, <em>{me ? me.name : "Everyone"}</em>.</div>
        <div className="right">
          {!!data?.pending_approvals && <span className="pill">{data.pending_approvals} waiting for approval</span>}
          {data?.hub && leaving.soon && <span className="pill" role="status">Signing out {data.hub.person.name} in {leaving.left}s</span>}
          {data?.hub && leaving.soon && <button className="primary" onClick={leaving.stay}>Stay</button>}
          {data?.hub?.money && <button onClick={() => setMoney(true)}>Money</button>}
          {data?.hub?.teach && (data.hub.teach.face || data.hub.teach.voice) && <button onClick={() => setTeaching(true)}>Teach FAITH me</button>}
          {data?.hub && <button onClick={() => signOut(api).then(load)}>Sign out {data.hub.person.name}</button>}
          {shared && people && !data?.hub && people.people.map((p) => (
            <button key={p.id} className={`face small ${people.suggested === p.id ? "on" : ""}`} aria-label={`Sign in as ${p.name}`} aria-current={people.suggested === p.id ? "true" : undefined} onClick={() => setPick(p)}>
              <Avatar p={p} size={40} ring={people.suggested === p.id} /><span>{people.suggested === p.id ? `${p.name}? Tap` : p.name}</span>
            </button>
          ))}
          {switcher}
        </div>
      </div>
      {err && <div className="err" role="alert">{plain(err)}</div>}
      {camErr && <div className="meta" role="status">{camErr}</div>}
      {shared && data?.pair_needed && <PairForm api={api} />}
      {mode === "panel" ? <PanelBody api={api} c={c} data={data} now={now} ask={ask} /> : <DashBody api={api} c={c} data={data} reload={load} />}
      {money && data?.hub?.money && <Money api={api} camera={data.hub.money.camera} name={data.hub.person.name} onClose={() => setMoney(false)} />}
      {teaching && data?.hub?.teach && <Teach api={api} teach={data.hub.teach} name={data.hub.person.name} onClose={() => setTeaching(false)} />}
      {pick && <div className="overlay"><PinPad api={api} people={people} pick={pick} onBack={() => setPick(null)} onDone={() => { setPick(null); load(); }} /></div>}
    </ha-card>
  );
}

type Chat = ReturnType<typeof useChat>;
const card = (data: View | null, kind: string, id?: string) => data?.cards.find((k) => (id ? k.id === id : k.kind === kind));

/** Voice panel: FAITH in the middle, and a few panels to tap and ask about. */
function PanelBody({ api, c, data, now, ask }: { api: Api; c: Chat; data: View | null; now: Date; ask: (q: string) => void }) {
  const last = [...c.lines].reverse().find((l) => !l.me && !l.confirm && !l.waiting);
  const heard = [...c.lines].reverse().find((l) => l.me);
  const held = c.lines.filter((l) => (l.confirm && !l.confirm.done) || l.waiting).slice(-2);
  const next = data?.cards.flatMap((k) => (k.kind === "schedule" ? k.items ?? [] : [])).find((i) => !i.done && upcoming(i.time, now));
  const meals = card(data, "meals")?.items ?? [];
  const dinner = meals.find((i) => /dinner/i.test(i.label ?? "")) ?? meals[0];
  const shop = card(data, "", "shopping") ?? card(data, "checklist");
  const home = card(data, "entities");
  const hint = c.rec ? "Listening… tap FAITH to send" : c.state === "thinking" ? c.thinking : c.state === "speaking" ? "" : "Tap FAITH to talk";
  return (
    <>
      <div className="hub-mid">
        <button className="orb" onClick={c.mic} disabled={c.busy} aria-label={c.rec ? "Stop and send" : "Talk to FAITH"}>
          <Emblem size={200} tone={api.dark ? "dark" : "light"} state={c.state} rings={c.rings} jobs={c.jobs} busy={c.out} level={c.level} />
        </button>
        {hint && <div className="hint">{hint}</div>}
        {heard && !c.rec && <div className="heard">“{heard.text}”</div>}
        <div aria-live="polite">{last && last.text !== "…" && <div className="reply"><Md text={last.text} />{!!last.photos?.length && <Photos api={api} photos={last.photos.slice(0, 6)} />}</div>}</div>
        {held.map((l, i) => <Held key={i} l={l} answer={c.answer} />)}
      </div>
      <div className="home-panels">
        <Panel icon="mdi:calendar-clock" title="Next up" onAsk={() => ask("What's next today?")}>{next ? <><div className="v">{next.title}</div><div className="meta">{niceTime(next.time)}{next.meta ? ` · ${next.meta}` : ""}</div></> : <div className="meta">Nothing else today.</div>}</Panel>
        <Panel icon="mdi:silverware-fork-knife" title="Dinner" onAsk={() => ask("What's for dinner?")}>{dinner ? <div className="v">{dinner.title}</div> : <div className="meta">Not planned yet.</div>}</Panel>
        <Panel icon="mdi:cart-outline" title={`Shopping${shop?.items?.length ? ` (${shop.items.length})` : ""}`} onAsk={() => ask("What's on the shopping list?")}>{shop?.items?.length ? <div className="meta">{shop.items.slice(0, 4).map((i) => i.title).join(", ")}{shop.items.length > 4 ? "…" : ""}</div> : <div className="meta">The list is empty.</div>}</Panel>
        {home && <Panel icon="mdi:home-outline" title="The house" onAsk={() => ask("How's the house?")}>{(home.entities ?? []).slice(0, 3).map((e) => <div key={e.entity_id} className="meta">{e.name}: <strong>{e.state}</strong></div>)}</Panel>}
        <Whiteboard api={api} small />
      </div>
      <AskBar c={c} placeholder="Or type to FAITH" />
    </>
  );
}

function Panel({ icon, title, onAsk, children }: { icon: string; title: string; onAsk: () => void; children: ReactNode }) {
  return (
    <button className="home-panel" onClick={onAsk} aria-label={`${title}: ask FAITH`}>
      <div className="ptitle"><ha-icon icon={icon} />{title}</div>
      {children}
    </button>
  );
}

/** Voice dashboard: the chat beside every section of the day, and the whiteboard. */
function DashBody({ api, c, data, reload }: { api: Api; c: Chat; data: View | null; reload: () => void }) {
  const [msg, setMsg] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [c.lines]);
  return (
    <div className="home-dash">
      <section className="home-box home-chat" aria-label="Ask FAITH">
        <div className="row-between"><h3><Emblem size={36} tone={api.dark ? "dark" : "light"} state={c.state} rings={c.rings} jobs={c.jobs} busy={c.out} level={c.level} />Ask FAITH</h3>{c.lines.length > 0 && <button className="ghost" onClick={c.fresh}>New</button>}</div>
        <div className="chat" role="log" aria-live="polite" aria-label="Conversation with FAITH">
          {!c.lines.length && <div className="empty">What's on today? What's for dinner? Add milk to the list.</div>}
          {c.lines.slice(-12).map((l, i) => l.confirm || l.waiting ? <Held key={i} l={l} answer={c.answer} /> : (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: l.me ? "flex-end" : "flex-start" }}>
              <div className={`msg ${l.me ? "me" : "faith"}`}>{l.me ? l.text : <Md text={l.text} />}</div>
              {!!l.photos?.length && <Photos api={api} photos={l.photos} />}
              {!!l.tools?.length && <div className="chips">{[...new Set(l.tools.map(friendly))].map((t) => <span key={t} className="chip">{t}</span>)}</div>}
            </div>
          ))}
          <div ref={end} />
        </div>
        <AskBar c={c} />
      </section>
      <div className="home-grid">
        {(data?.cards ?? []).map((k: CardData) => <div key={k.id} className="home-box"><Section c={k} api={api} can={!!data?.can_approve} reload={reload} say={setMsg} /></div>)}
        <Whiteboard api={api} />
        {data && !data.cards.length && <div className="home-box empty">Nothing on the board yet.</div>}
      </div>
      <div className="toast" role="status">{msg}</div>
    </div>
  );
}

// ------------------------------------------------------------------ the whiteboard (server: whiteboard.ts)
type WBView = { boards: { id: string; name: string }[]; board: { id: string; name: string; version: number; unchanged?: boolean; strokes?: Stroke[]; can_restore?: boolean } };
const PENS: [string, string][] = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];

function useBoard(api: Api, pick?: string) {
  const [view, setView] = useState<WBView | null>(null), [err, setErr] = useState("");
  const ver = useRef<number | undefined>(undefined), which = useRef<string | undefined>(undefined);
  const load = useCallback(async (fresh = false) => {
    try {
      const same = !fresh && which.current === pick;
      const d = await api.call<WBView>("/api/ha/whiteboard", { ...(pick ? { board: pick } : {}), ...(same && ver.current !== undefined ? { since: ver.current } : {}) });
      setErr("");
      if (d.board.unchanged) return;
      ver.current = d.board.version; which.current = pick;
      setView({ boards: d.boards, board: { ...d.board, strokes: d.board.strokes ?? [] } });
    } catch (e: any) { setErr(plain(e.message)); }
  }, [api, pick]);
  useEffect(() => { void load(true); const i = setInterval(() => { if (!document.hidden) void load(); }, 4000); return () => clearInterval(i); }, [load]);
  return { view, setView, err, load, ver };
}

function Board({ strokes, draw, label }: { strokes: Stroke[]; draw?: { pen: string; size: number; onLine: (s: Stroke) => void }; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null), live = useRef<Stroke | null>(null);
  const redraw = useCallback(() => { if (ref.current) paint(ref.current, strokes, live.current); }, [strokes]);
  useEffect(() => { redraw(); const o = new ResizeObserver(redraw); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, [redraw]);
  const at = (e: React.PointerEvent) => toPoint(ref.current!, e.clientX, e.clientY);
  const h = draw ? {
    onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); live.current = { c: draw.pen, w: draw.pen === "erase" ? draw.size * 3 : draw.size, p: at(e) }; redraw(); },
    onPointerMove: (e: React.PointerEvent) => { const l = live.current; if (!l) return; const [x, y] = at(e), n = l.p.length; if (Math.abs(x - l.p[n - 2]) + Math.abs(y - l.p[n - 1]) < 3 || n >= 8000) return; l.p.push(x, y); redraw(); },
    onPointerUp: () => { const l = live.current; live.current = null; if (l) draw.onLine(l); },
    onPointerCancel: () => { live.current = null; redraw(); },
  } : {};
  return <canvas ref={ref} className={`wb-canvas ${draw ? "draw" : ""}`} role="img" aria-label={label} {...h} />;
}

function Whiteboard({ api, small }: { api: Api; small?: boolean }) {
  const [open, setOpen] = useState(false), [pick, setPick] = useState<string | undefined>();
  const b = useBoard(api, pick);
  if (b.err && !b.view) return null;   // this HA user or screen has no board
  const board = b.view?.board;
  const strokes = board?.strokes ?? [];
  return (
    <>
      <div className={`home-box wb ${small ? "home-panel" : ""}`}>
        <div className="row-between"><div className="ptitle"><ha-icon icon="mdi:draw" />{b.view && b.view.boards.length > 1 ? `Whiteboard: ${board?.name}` : "Whiteboard"}</div>{!small && <button onClick={() => setOpen(true)}><ha-icon icon="mdi:arrow-expand" />Draw</button>}</div>
        <button className="wb-small" onClick={() => setOpen(true)} aria-label="Open the whiteboard to draw">
          <Board strokes={strokes} label={strokes.length ? `The whiteboard, ${strokes.length} lines` : "The whiteboard, empty"} />
        </button>
      </div>
      {open && <BigBoard api={api} b={b} pick={pick} setPick={setPick} onClose={() => setOpen(false)} />}
    </>
  );
}

function BigBoard({ api, b, pick, setPick, onClose }: { api: Api; b: ReturnType<typeof useBoard>; pick?: string; setPick: (id: string) => void; onClose: () => void }) {
  const [pen, setPen] = useState(PENS[0][0]), [size, setSize] = useState(4), [status, setStatus] = useState("");
  const board = b.view?.board, strokes = board?.strokes ?? [];
  const act = async (op: "undo" | "clear" | "restore", done: string) => {
    if (!board) return;
    try { await api.call(`/api/ha/whiteboard/${op}`, { board: board.id }); setStatus(done); await b.load(true); } catch (e: any) { setStatus(plain(e.message)); }
  };
  const onLine = async (s: Stroke) => {
    if (!board) return;
    b.setView((v) => (v ? { ...v, board: { ...v.board, strokes: [...(v.board.strokes ?? []), s] } } : v));
    try { const r = await api.call<{ version: number }>("/api/ha/whiteboard/strokes", { board: board.id, stroke: s }); b.ver.current = r.version; } catch (e: any) { setStatus(plain(e.message)); await b.load(true); }
  };
  return (
    <div className="wb-big" role="dialog" aria-modal="true" aria-label="Whiteboard">
      <div className="wb-tools">
        <h2>Whiteboard</h2>
        {b.view && b.view.boards.length > 1 && <select aria-label="Which whiteboard" value={pick ?? board?.id} onChange={(e) => setPick(e.target.value)}>{b.view.boards.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>}
        <div className="wb-pens" role="radiogroup" aria-label="Pen">
          {PENS.map(([c, name]) => <button key={c} role="radio" aria-checked={pen === c} aria-label={name} className={`pen ${pen === c ? "on" : ""}`} onClick={() => setPen(c)}><span style={{ background: c }} /></button>)}
          <button role="radio" aria-checked={pen === "erase"} className={pen === "erase" ? "on" : ""} onClick={() => setPen("erase")}><ha-icon icon="mdi:eraser" />Eraser</button>
        </div>
        <div className="wb-pens" role="radiogroup" aria-label="Pen size">
          {([[4, "Thin"], [10, "Thick"]] as const).map(([w, n]) => <button key={w} role="radio" aria-checked={size === w} className={size === w ? "on" : ""} onClick={() => setSize(w)}>{n}</button>)}
        </div>
        <div className="wb-right">
          <button onClick={() => act("undo", "Took off the last line.")} disabled={!strokes.length}><ha-icon icon="mdi:undo" />Undo</button>
          {board?.can_restore && !strokes.length
            ? <button onClick={() => act("restore", "Brought it back.")}><ha-icon icon="mdi:restore" />Bring it back</button>
            : <button onClick={() => act("clear", "Cleared. Bring it back with the button if that was a mistake.")} disabled={!strokes.length}><ha-icon icon="mdi:delete-outline" />Clear</button>}
          <button className="ghost" aria-label="Close the whiteboard" onClick={onClose}><ha-icon icon="mdi:close" /></button>
        </div>
      </div>
      <div className="toast" role="status">{status}</div>
      {b.err && <div className="err" role="alert">{b.err}</div>}
      <div className="wb-area"><div className="wb-frame">{board && <Board strokes={strokes} draw={{ pen, size, onLine }} label="The whiteboard. Draw with a finger, pen or mouse." />}</div></div>
    </div>
  );
}
