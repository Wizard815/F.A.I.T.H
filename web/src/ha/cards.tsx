/** FAITH's Home Assistant cards. Add them to any dashboard:
 *    type: custom:faith-card          (the day, meals, shopping, chores, the house, approvals)
 *    type: custom:faith-who-card      (a shared tablet: "Who's here?", sign in with a PIN, sign out)
 *    type: custom:faith-chat-card     (talk or type to FAITH)
 *    type: custom:faith-rewards-card  (points, jobs and rewards)
 *    type: custom:faith-hub-card      (the wall screen: FAITH to talk to, the time, who's here)
 *    type: custom:faith-home-card     (one FAITH tab: everything, in the three voice layouts)
 *  Every card asks FAITH as the HA user who's looking (or the person signed in
 *  on this screen with the who card), so each person sees their own things. */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import css from "./cards.css?inline";
import { DATA_CHANGED, hubSession, makeApi, noticeChange, setDeviceToken, setHubSession, type Api, type CardConfig, type Hass } from "./bridge";
import { Emblem, WORKING, type EmblemState } from "../emblem/Emblem";
import { WallCard } from "./wall";
import { HomeCard } from "./home";

declare global {
  namespace JSX { interface IntrinsicElements { "ha-card": any; "ha-icon": any } }
  interface Window { customCards?: { type: string; name: string; description: string; preview?: boolean }[] }
}

type Item = { title: string; time?: string; meta?: string; label?: string; done?: boolean };
export type CardData = { id: string; title: string; kind: string; items?: Item[]; approvals?: { id: string; summary: string; requested_by: string }[]; entities?: { entity_id: string; name: string; state: string }[]; text?: string; error?: string; empty?: string };
export type Person = { id: string; name: string; role: string; color?: string };
type Layout = { can_arrange: boolean; available: { id: string; title: string }[]; order: string[]; hidden: string[]; saved: boolean };
export type View = { layout?: Layout; home?: Person[]; name: string; person: Person | null; household: boolean; hub: { person: Person; remaining_seconds: number; teach?: { face: boolean; voice: boolean }; money?: { camera: boolean } } | null; can_sign_in: boolean; pair_needed?: boolean; can_approve: boolean; pending_approvals: number; cards: CardData[]; apps: { id: string; name: string; url: string; icon?: string }[] };

const ICON: Record<string, string> = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" };
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
/** A person's face tile: a hexagon, one cell of the hive. */
export const Avatar = ({ p, size = 40, ring }: { p: Person; size?: number; ring?: boolean }) => {
  const face = <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.36, background: p.color || "var(--fc-accent)", color: inkOn(p.color) }}>{initials(p.name)}</span>;
  return ring ? <span className="hexring">{face}</span> : face;
};
/** Initials that read on a person's colour: dark on a light colour, cream on a dark one. */
export function inkOn(hex?: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return undefined;
  const lin = (i: number) => { const c = parseInt(m[1].slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const l = 0.2126 * lin(0) + 0.7152 * lin(2) + 0.0722 * lin(4);
  return (l + 0.05) / 0.0625 > 1.05 / (l + 0.05) ? "#2b1e15" : "#fffaf0";   // whichever contrasts more
}
/** An error as a family member should read it. */
export const plain = (e: string) => (/couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(e) ? "FAITH isn't answering. Check that its container is running." : e);
export function niceTime(t?: string) {
  if (!t) return "";
  if (/^\d{2}:\d{2}$/.test(t)) { const [h, m] = t.split(":").map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) {
    const d = new Date(`${t}T12:00:00`), diff = Math.round((new Date(d.toDateString()).getTime() - new Date(new Date().toDateString()).getTime()) / 86400000);
    return diff === 0 ? "Today" : diff === 1 ? "Tomorrow" : d.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return t;
}

/** FAITH's replies can carry a little Markdown (bold, italics, code, bullets).
 *  Render just that, as React elements (never as HTML). */
export function Md({ text }: { text: string }) {
  const inline = (line: string) => line.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((t, i) =>
    /^(\*\*|__).+\1$/.test(t) ? <b key={i}>{t.slice(2, -2)}</b> : /^\*.+\*$/.test(t) ? <i key={i}>{t.slice(1, -1)}</i> : /^`.+`$/.test(t) ? <code key={i}>{t.slice(1, -1)}</code> : t);
  const out: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => { if (list.length) out.push(<ul key={`l${out.length}`} className="md-list">{list}</ul>); list = []; };
  text.split("\n").forEach((raw, i) => {
    const line = raw.replace(/^#{1,6}\s+/, "");
    const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) { list.push(<li key={i}>{inline(m[1])}</li>); return; }
    flush();
    out.push(<span key={i} className="md-line">{inline(line)}{"\n"}</span>);
  });
  flush();
  return <>{out}</>;
}

/** Times like "15:15" that have already passed today don't count as "next". */
export const upcoming = (time?: string, now = new Date()) => {
  if (!time || !/^\d{2}:\d{2}$/.test(time)) return true;
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m >= now.getHours() * 60 + now.getMinutes();
};

/** Reload when this tablet's sign-in changes (any FAITH card on it can change it). */
export function useView<T>(api: Api, path: string, body: Record<string, unknown> = {}, everyMs = 60_000) {
  const [data, setData] = useState<T | null>(null), [err, setErr] = useState("");
  const load = useCallback(() => api.call<T>(path, body).then((d) => { setData(d); setErr(""); }).catch((e) => setErr(e.message)), [api, path, JSON.stringify(body)]);
  useEffect(() => {
    load(); const i = setInterval(load, everyMs);
    const on = (e: Event) => { const s = (e as CustomEvent).detail?.screen; if (!s || s === api.screen) load(); };
    window.addEventListener("faith-hub-changed", on);
    window.addEventListener(DATA_CHANGED, load);
    return () => { clearInterval(i); window.removeEventListener("faith-hub-changed", on); window.removeEventListener(DATA_CHANGED, load); };
  }, [load, everyMs]);
  return { data, err, load };
}

// ------------------------------------------------------------------ faith-card
function Approvals({ api, items, can, onDone, say }: { api: Api; items: NonNullable<CardData["approvals"]>; can: boolean; onDone: () => void; say: (m: string) => void }) {
  const decide = (id: string, approve: boolean) => api.call(`/api/ha/approvals/${id}`, { approve }).then((r: any) => { say(r.text); onDone(); }).catch((e) => say(plain(e.message)));
  return (<>
    <ul>{items.map((a) => (
      <li key={a.id} className="row">
        <div className="grow"><div>{a.summary}</div><div className="meta">Asked by {a.requested_by.replace(/^household on /, "the ")}</div></div>
        {can && <div className="btns"><button className="primary" aria-label={`Approve: ${a.summary}`} onClick={() => decide(a.id, true)}>Approve</button><button aria-label={`Deny: ${a.summary}`} onClick={() => decide(a.id, false)}>Deny</button></div>}
      </li>))}
    </ul>
    {!can && <div className="meta">A grown-up approves these (signed in here, or on their phone).</div>}
  </>);
}

export function Section({ c, api, can, reload, say }: { c: CardData; api: Api; can: boolean; reload: () => void; say: (m: string) => void }) {
  const tick = (item: string) => api.call("/api/ha/shopping/done", { args: { item } })
    .then((r: any) => { say(r.approval ? `Asked a grown-up to tick ${item} off.` : `Ticked ${item} off.`); reload(); }).catch((e) => say(plain(e.message)));
  const items = c.items ?? [];
  let body: ReactNode;
  if (c.error) body = <div className="err">{plain(c.error)}</div>;
  else if (c.empty) body = <div className="empty">{c.empty}</div>;
  else if (c.kind === "schedule") body = <ul>{items.map((i, n) => <li key={n} className="row"><span className="time">{niceTime(i.time)}</span><div className="grow"><div>{i.title}</div>{i.meta && <div className="meta">{i.meta}</div>}</div></li>)}</ul>;
  else if (c.kind === "meals") body = <ul>{items.map((i, n) => <li key={n} className="row"><span className="label grow">{i.label}{i.time && niceTime(i.time) !== "Today" ? ` · ${niceTime(i.time)}` : ""}</span><span>{i.title}</span></li>)}</ul>;
  else if (c.kind === "checklist" || c.kind === "list") body = <ul>{items.map((i, n) => <li key={n} className="row">{c.kind === "checklist" && <button className="tick" aria-label={`Tick ${i.title} off the list`} onClick={() => tick(i.title)}><span className={`check ${i.done ? "done" : ""}`} /></button>}<span className="grow">{i.label && <span className="label">{i.label} </span>}{i.title}</span>{(i.meta || i.time) && <span className="meta">{i.meta || niceTime(i.time)}</span>}</li>)}</ul>;
  else if (c.kind === "entities") body = <div className="tiles">{(c.entities ?? []).map((e) => <div key={e.entity_id} className="tile"><div className="meta">{e.name}</div><div className="v">{e.state}</div></div>)}</div>;
  else if (c.kind === "approvals") body = <Approvals api={api} items={c.approvals ?? []} can={can} onDone={reload} say={say} />;
  else body = <div style={{ whiteSpace: "pre-wrap" }}>{c.text}</div>;
  const n = c.kind === "checklist" ? items.length : c.kind === "approvals" ? c.approvals?.length : undefined;
  return (<div className="section"><h3><ha-icon icon={ICON[c.id] || "mdi:note-text-outline"} />{c.title}{n ? <span className="count">{n}</span> : null}</h3>{body}</div>);
}

/** A signed-in person arranges their own day card: order, and which sections show. */
function Arrange({ api, layout, onDone }: { api: Api; layout: Layout; onDone: () => void }) {
  const all = layout.available, [order, setOrder] = useState<string[]>([...layout.order, ...all.map((a) => a.id).filter((id) => !layout.order.includes(id))]);
  const [hidden, setHidden] = useState<string[]>(layout.hidden), [msg, setMsg] = useState("");
  const title = (id: string) => all.find((a) => a.id === id)?.title ?? id;
  const move = (i: number, by: number) => setOrder((o) => { const n = [...o], j = i + by; if (j < 0 || j >= n.length) return o; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const save = (body: Record<string, unknown>) => api.call("/api/ha/prefs/cards", body).then(onDone).catch((e) => setMsg(e.message));
  return (
    <div className="section">
      <h3>Arrange your card</h3>
      <ul aria-label="Sections, in order">{order.map((id, i) => (
        <li key={id} className="row">
          <label className="grow" style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" checked={!hidden.includes(id)} onChange={(e) => setHidden((h) => (e.target.checked ? h.filter((x) => x !== id) : [...h, id]))} />Show {title(id)}</label>
          <button className="ghost" aria-label={`Move ${title(id)} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
          <button className="ghost" aria-label={`Move ${title(id)} down`} disabled={i === order.length - 1} onClick={() => move(i, 1)}>↓</button>
        </li>))}</ul>
      <div className="btns" style={{ marginTop: 10 }}>
        <button className="primary" onClick={() => save({ order, hidden })}>Save</button>
        <button onClick={onDone}>Cancel</button>
        {layout.saved && <button className="ghost" onClick={() => save({ reset: true })}>Back to the default</button>}
      </div>
      <div className="err" role="alert">{msg}</div>
    </div>
  );
}

function FaithCard({ api, config }: { api: Api; config: CardConfig }) {
  const { data, err, load } = useView<View>(api, "/api/ha/view", config.cards ? { cards: config.cards } : {});
  const [arranging, setArranging] = useState(false), [msg, setMsg] = useState("");
  if (err) return <ha-card><div className="err" role="alert">{plain(err)}</div></ha-card>;
  if (!data) return <ha-card><div className="empty">Loading…</div></ha-card>;
  const who = data.person ? `${data.person.name}'s` : "The family's";
  if (arranging && data.layout) return <ha-card><Arrange api={api} layout={data.layout} onDone={() => { setArranging(false); load(); }} /></ha-card>;
  return (
    <ha-card>
      {config.title !== "" && <>
        <div className="head" style={{ marginBottom: 0 }}><div className="eyebrow">{new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
          {data.layout?.can_arrange && <div className="right"><button className="ghost" onClick={() => setArranging(true)}>Arrange</button></div>}</div>
        <div className="hello">{config.title ?? <>{who} <em>day</em>, at a glance.</>}</div>
      </>}
      {config.show_apps !== false && data.apps.length > 0 && <div className="section"><div className="apps">{data.apps.map((a) => <a key={a.id} href={a.url} target="_blank" rel="noreferrer"><span>{a.icon || "↗"}</span>{a.name}</a>)}</div></div>}
      {data.cards.map((c) => <Section key={c.id} c={c} api={api} can={data.can_approve} reload={load} say={setMsg} />)}
      {!data.cards.length && <div className="empty">Nothing to show yet.</div>}
      <div className="toast" role="status">{msg}</div>
    </ha-card>
  );
}

// ------------------------------------------------------------------ signing in on a shared tablet
export type People = { people: (Person & { pin: boolean })[]; suggested: string | null; face_unlock: boolean; face_scan?: boolean };
export const loadPeople = (api: Api) => api.call<People>("/api/ha/hub/people");

/** The PIN pad (or "It's me" when the camera sees them) for one person. */
export function PinPad({ api, people, pick, onBack, onDone }: { api: Api; people: People | null; pick: Person; onBack: () => void; onDone: () => void }) {
  const [pin, setPin] = useState(""), [msg, setMsg] = useState("");
  const signIn = async (body: Record<string, unknown>) => {
    setMsg("");
    try { const r: any = await api.call("/api/ha/hub/signin", body); setHubSession(api.screen!, r.hub_session); onDone(); }
    catch (e: any) { setMsg(e.message); setPin(""); }
  };
  const press = (d: string) => setPin((p) => (p + d).slice(0, 8));
  // A keyboard works too: digits, Backspace, Enter, Escape.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const el = e.composedPath()[0] as HTMLElement | undefined;
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return; // typing somewhere else
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") setPin((p) => p.slice(0, -1));
      else if (e.key === "Enter") { if (pin.length >= 4) signIn({ person: pick.id, pin }); }
      else if (e.key === "Escape") onBack();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [pin, pick.id]);
  return (
    <div className="pin" role="group" aria-label={`PIN for ${pick.name}`}>
      <div className="head" style={{ margin: 0 }}><Avatar p={pick} size={44} /><h2>Hi, {pick.name}</h2><button className="ghost" style={{ marginLeft: "auto" }} onClick={onBack}>Back</button></div>
      {people?.face_unlock && people.suggested === pick.id && <button className="primary" onClick={() => signIn({ person: pick.id, face: true })}>It's me (camera)</button>}
      <div className="dots" role="status" aria-label={`${pin.length} digit${pin.length === 1 ? "" : "s"} entered`}>{Array.from({ length: Math.max(4, pin.length) }, (_, i) => <span key={i} className={i < pin.length ? "on" : ""} />)}</div>
      <div className="keys">{["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => <button key={d} onClick={() => press(d)}>{d}</button>)}
        <button onClick={() => setPin(pin.slice(0, -1))} aria-label="Delete">⌫</button><button onClick={() => press("0")}>0</button>
        <button className="primary" disabled={pin.length < 4} onClick={() => signIn({ person: pick.id, pin })}>OK</button></div>
      <div className="err" role="alert">{msg}</div>
    </div>
  );
}

/** Pairing this tablet as a screen: the six-digit code from `faith pair <screen>` on the server.
 *  Kept calm and simple: one title, one line, six boxes; it pairs as soon as six digits are in. */
export function PairForm({ api }: { api: Api }) {
  const [code, setCode] = useState(""), [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const submit = (c: string) => {
    if (c.length !== 6 || busy) return;
    setBusy(true); setMsg("");
    api.call("/api/ha/hub/pair", { code: c })
      .then((r: any) => setDeviceToken(api.screen!, r.device_token))
      .catch((err) => { setMsg(err.message); setCode(""); })
      .finally(() => setBusy(false));
  };
  const onChange = (v: string) => { const c = v.replace(/\D/g, "").slice(0, 6); setCode(c); if (c.length === 6) submit(c); };
  return (
    <form className="pair" onSubmit={(e) => { e.preventDefault(); submit(code); }}>
      <div className="pair-icon" aria-hidden="true"><Emblem size={64} tone={api.dark ? "dark" : "light"} still /></div>
      <h2>Pair this screen</h2>
      <p className="pair-sub">Enter the 6-digit code for <b>{api.screen}</b>.</p>
      <label className="pair-boxes">
        {Array.from({ length: 6 }, (_, i) => <span key={i} className={i < code.length ? "on" : i === code.length ? "next" : ""}>{code[i] ?? ""}</span>)}
        <input value={code} onChange={(e) => onChange(e.target.value)} inputMode="numeric" pattern="[0-9]*" autoComplete="one-time-code" aria-label="Pairing code" disabled={busy} />
      </label>
      <button className="primary pair-go" type="submit" disabled={code.length !== 6 || busy}>{busy ? "Pairing…" : "Pair"}</button>
      {msg ? <div className="pair-err" role="alert">{msg}</div> : <p className="pair-hint">Ask whoever runs the server for a code. It works once, for 10 minutes.</p>}
    </form>
  );
}

// ------------------------------------------------------------------ face ID with the tablet's own camera
/** The front camera, while the card is on screen. Frames are small and go only to FAITH, which matches
 *  and drops them. Needs https and camera access for HA (Fully Kiosk: Web content, Enable webcam access). */
function useCamera(on: boolean) {
  const video = useRef<HTMLVideoElement | null>(null), [err, setErr] = useState("");
  useEffect(() => {
    if (!on) return;
    let stream: MediaStream | null = null, stopped = false;
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: false })
      .then((s) => { if (stopped) { s.getTracks().forEach((t) => t.stop()); return; } stream = s; const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.srcObject = s; v.play().catch(() => {}); video.current = v; setErr(""); })
      .catch(() => setErr("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https)."));
    return () => { stopped = true; stream?.getTracks().forEach((t) => t.stop()); video.current = null; };
  }, [on]);
  /** One frame as a JPEG data URL, at most 640 px wide; null before the camera is ready. */
  const grab = useCallback(() => {
    const v = video.current;
    if (!v || !v.videoWidth) return null;
    const scale = Math.min(1, 640 / v.videoWidth), cv = document.createElement("canvas");
    cv.width = Math.round(v.videoWidth * scale); cv.height = Math.round(v.videoHeight * scale);
    cv.getContext("2d")!.drawImage(v, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/jpeg", 0.8);
  }, []);
  return { grab, err };
}

/** While nobody's signed in, look every few seconds (only while the page is showing) and light up who it sees. */
export function useFaceScan(api: Api, on: boolean, onSeen: (id: string | null) => void) {
  const cam = useCamera(on);
  useEffect(() => {
    if (!on) return;
    let busy = false;
    const look = async () => {
      if (busy || document.hidden) return;
      const image = cam.grab(); if (!image) return;
      busy = true;
      try { const r: any = await api.call("/api/ha/hub/face", { image }); onSeen(r.suggested ?? null); } catch { /* a missed frame is fine */ }
      busy = false;
    };
    const i = setInterval(look, 4000); return () => clearInterval(i);
  }, [on, cam.grab]);
  return cam.err;
}

/** Signed in: "Teach FAITH my face" (three photos with the front camera) and "my voice" (a few seconds). */
export function Teach({ api, teach, name, onClose }: { api: Api; teach: { face: boolean; voice: boolean }; name: string; onClose: () => void }) {
  const [msg, setMsg] = useState(""), [rec, setRec] = useState<MediaRecorder | null>(null), [busy, setBusy] = useState(false);
  const cam = useCamera(teach.face);
  const face = async () => {
    setMsg("Look at the screen…"); setBusy(true);
    let saved = 0;
    try {
      for (let i = 0; i < 3; i++) {
        await new Promise((r) => setTimeout(r, 900));
        const image = cam.grab();
        if (!image) { setMsg("The camera isn't ready yet. Try again in a moment."); return; }
        try { const r: any = await api.call("/api/ha/hub/teach", { kind: "face", image }); saved = r.samples; setMsg(`Got it (${i + 1} of 3). Turn your head a little.`); }
        catch (e: any) { setMsg(e.message); return; }
      }
      setMsg(`Thanks, ${name}. FAITH has ${saved} pictures of your face (only numbers, never the photo).`);
    } finally { setBusy(false); }
  };
  const voice = async () => {
    if (rec) { rec.stop(); setRec(null); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), r = new MediaRecorder(stream), parts: Blob[] = [];
      r.ondataavailable = (e) => e.data.size && parts.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(parts, { type: r.mimeType || "audio/webm" });
        try { const x: any = await api.call("/api/ha/hub/teach", { kind: "voice", audio: toBase64(new Uint8Array(await blob.arrayBuffer())), mime: blob.type.split(";")[0] }); setMsg(`Saved. FAITH has ${x.samples} recording${x.samples === 1 ? "" : "s"} of your voice. Three or more work best.`); }
        catch (e: any) { setMsg(e.message); }
      };
      r.start(); setRec(r); setMsg("Say a sentence or two in your normal voice, then tap Stop.");
    } catch { setMsg("The microphone isn't available (Home Assistant needs https for it)."); }
  };
  return (
    <div className="overlay"><div className="pin" role="dialog" aria-label="Teach FAITH your face and voice">
      <div className="head" style={{ margin: 0 }}><h2>Teach FAITH {name}</h2><button className="ghost" style={{ marginLeft: "auto" }} onClick={() => { rec?.stop(); setRec(null); onClose(); }}>Done</button></div>
      <div className="meta" style={{ textAlign: "center" }}>So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it.</div>
      {teach.face && <button className="primary" onClick={face} disabled={!!rec || busy}>{busy ? "Taking photos…" : "Teach my face"}</button>}
      {teach.face && cam.err && <div className="err" role="alert">{cam.err}</div>}
      {teach.voice && <button onClick={voice} disabled={busy}>{rec ? "Stop and save" : "Teach my voice"}</button>}
      <div className="meta" role="status" aria-live="polite">{msg}</div>
    </div></div>
  );
}

/** Coinpile on a shared tablet: one more look at their face, then its look-only page in place of this one.
 *  FAITH does the checking; this only takes the picture. Going back comes home to this dashboard. */
export function Money({ api, camera, name, onClose }: { api: Api; camera: boolean; name: string; onClose: () => void }) {
  const [msg, setMsg] = useState("Look at the camera…"), [failed, setFailed] = useState(false), [round, setRound] = useState(0);
  const cam = useCamera(camera), close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    let gone = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    setFailed(false); setMsg("Look at the camera…");
    (async () => {
      let why = "The camera isn't ready. Try again in a moment.";
      for (let i = 0; i < 4 && !gone; i++) {
        await wait(i || round ? 1700 : 1000); // FAITH takes one picture every 1.5 s
        const image = camera ? cam.grab() : undefined;
        if (gone || image === null) continue;
        try {
          const r = await api.call<{ url: string }>("/api/ha/money", camera ? { image } : {});
          if (gone) return;
          close.current();
          window.location.assign(r.url);
          return;
        } catch (e: any) { why = e.message; if (!/can't see|wait a moment/.test(why)) break; }
      }
      if (!gone) { setMsg(why); setFailed(true); }
    })();
    return () => { gone = true; };
  }, [round]);
  return (
    <div className="overlay"><div className="pin" role="dialog" aria-label="Open your money">
      <div className="head" style={{ margin: 0 }}><h2>Money</h2><button className="ghost" style={{ marginLeft: "auto" }} onClick={onClose}>Cancel</button></div>
      <div className={failed ? "err" : "meta"} role="status" aria-live="polite">{cam.err || msg}</div>
      {failed && <button className="primary" onClick={() => setRound((n) => n + 1)}>Try again</button>}
      <div className="meta">Only {name}'s face opens this, every time. It's for looking only, and it closes when you go back or walk away.</div>
    </div></div>
  );
}

/** Keeps a tablet's sign-in alive while people touch it, and forgets it once the server signed them out. */
export function useHubKeepAlive(api: Api, data: View | null) {
  const last = useRef(0);
  useEffect(() => {
    if (!data?.hub) return;
    const ping = () => { if (Date.now() - last.current > 15_000) { last.current = Date.now(); api.call("/api/ha/hub/activity").catch(() => {}); } };
    window.addEventListener("pointerdown", ping, true); return () => window.removeEventListener("pointerdown", ping, true);
  }, [data?.hub?.person.id]);
  useEffect(() => { if (data && !data.hub && data.household && api.screen && hubSession(api.screen)) setHubSession(api.screen, null); }, [data]);
}
/** Seconds until a shared screen signs its person out, counted down live, and a Stay that keeps them. */
export function useSignOutIn(api: Api, data: View | null | undefined, reload: () => void) {
  const [until, setUntil] = useState(0), [, tick] = useState(0);
  useEffect(() => { setUntil(data?.hub ? Date.now() + data.hub.remaining_seconds * 1000 : 0); }, [data?.hub?.remaining_seconds, data?.hub?.person.id]);
  useEffect(() => { if (!until) return; const i = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(i); }, [until]);
  const left = until ? Math.max(0, Math.round((until - Date.now()) / 1000)) : Infinity;
  return { soon: left <= 20, left, stay: () => api.call("/api/ha/hub/activity").then(reload).catch(() => {}) };
}
export const signOut = async (api: Api) => { await api.call("/api/ha/hub/signout").catch(() => {}); setHubSession(api.screen!, null); };

// ------------------------------------------------------------------ faith-who-card
function WhoCard({ api }: { api: Api; config: CardConfig }) {
  const { data, err, load } = useView<View>(api, "/api/ha/view", { cards: [] }, 10_000);
  const [people, setPeople] = useState<People | null>(null), [pick, setPick] = useState<Person | null>(null), [msg, setMsg] = useState("");
  useHubKeepAlive(api, data);
  const leaving = useSignOutIn(api, data, load);
  if (!api.screen) return <ha-card><div className="err">Give this card the screen it's on: <code>screen: kitchen</code></div></ha-card>;
  if (err) return <ha-card><div className="err" role="alert">{plain(err)}</div></ha-card>;
  if (!data) return <ha-card><div className="empty">…</div></ha-card>;

  if (data.hub) return (
    <ha-card><div className="head"><Avatar p={data.hub.person} size={44} /><div><h2>{data.hub.person.name}</h2><div className="sub" role="status">Signed in on this screen{leaving.soon ? ` · signing out in ${leaving.left}s` : ""}</div></div>
      <div className="right">{leaving.soon && <button className="primary" onClick={leaving.stay}>Stay</button>}<button onClick={() => signOut(api)}>Sign out</button></div></div></ha-card>
  );
  if (data.person) return <ha-card><div className="head"><Avatar p={data.person} size={44} /><div><h2>{data.person.name}</h2><div className="sub">Your own Home Assistant account</div></div></div></ha-card>;
  if (data.pair_needed) return <ha-card><PairForm api={api} /></ha-card>;
  if (pick) return <ha-card><PinPad api={api} people={people} pick={pick} onBack={() => setPick(null)} onDone={() => { setPick(null); setPeople(null); }} /></ha-card>;
  if (!people) return (
    <ha-card><div className="head"><ha-icon icon="mdi:account-group-outline" /><div><h2>Shared view</h2><div className="sub">Everyone sees the family's things. Sign in for your own.</div></div>
      <div className="right"><button className="primary" onClick={() => loadPeople(api).then((p) => { setPeople(p); const s = p.people.find((x) => x.id === p.suggested); if (s) setPick(s); }).catch((e) => setMsg(e.message))}>Sign in</button></div></div>
      {msg && <div className="err">{msg}</div>}</ha-card>
  );
  return (
    <ha-card><div className="head"><h2>Who's here?</h2><div className="right"><button className="ghost" onClick={() => setPeople(null)}>Cancel</button></div></div>
      <div className="people">{people.people.map((p) => <button key={p.id} className={`person ${people.suggested === p.id ? "suggested" : ""}`} onClick={() => setPick(p)}><Avatar p={p} size={52} />{p.name}</button>)}</div></ha-card>
  );
}

// ------------------------------------------------------------------ talking to FAITH (chat card and hub card)
type Photo = { source: string; id: string; kind: "photo" | "video"; taken: string; place?: string; people?: string[]; link?: string };
type Line = { me?: boolean; text: string; tools?: string[]; confirm?: { id: string; summary: string; done?: string }; waiting?: string; photos?: Photo[] };
const FRIENDLY: [RegExp, string][] = [[/get_day|tasks|calendar_events/, "Checked the calendar"], [/calendar_add/, "Calendar"], [/chores/, "Looked at chores"], [/^meals$|meal_plan/, "Meal plan"], [/recipe/, "Recipes"], [/shopping/, "Shopping list"],
  [/home_/, "The house"], [/memory_|context_for|wiki|notes/, "The wiki"], [/points|reward/, "Points"], [/skill_load/, "Used a skill"], [/message_send/, "Sent a message"], [/hermes|studio/, "Hermes"], [/coinpile/, "Money"], [/^photos_/, "Photos"]];
export const friendly = (t: string) => FRIENDLY.find(([r]) => r.test(t))?.[1] ?? t.replace(/_/g, " ");

type Doing = { version: number; busy: boolean; level: 1 | 2 | 3; jobs: number };
/** What FAITH is doing on this screen, whoever asked and however (a wake word too): rings and bees for the emblem.
 *  FAITH holds each request open until something changes. The rings stay a moment after the answer. */
export function useDoing(api: Api) {
  const [busy, setBusy] = useState(false), [rings, setRings] = useState<1 | 2 | 3>(1), [jobs, setJobs] = useState(0);
  useEffect(() => {
    let live = true, failed = 0, base: number | undefined, since: number | undefined, rest: ReturnType<typeof setTimeout> | undefined, wake: (() => void) | undefined;
    const sleep = (ms: number) => new Promise<void>((r) => { const t = setTimeout(r, ms); wake = () => { clearTimeout(t); r(); }; });
    const seen = () => { if (!document.hidden) wake?.(); };
    document.addEventListener("visibilitychange", seen);
    (async () => {
      while (live) {
        if (document.hidden) { base = since = undefined; await sleep(60_000); continue; }
        try {
          const d = await api.call<Doing>("/api/ha/activity", since === undefined ? {} : { since });
          if (!live) return;
          failed = 0;
          if (!d.version) { await sleep(60_000); continue; }   // a view with nothing to follow
          // Bees fly for what happens from now on, not for what happened before the page opened (or FAITH restarted).
          if (base === undefined || d.jobs < base) base = d.jobs;
          since = d.version; setBusy(d.busy); setJobs(d.jobs - base);
          clearTimeout(rest);
          if (d.busy) setRings(d.level); else rest = setTimeout(() => setRings(1), 4000);
        } catch (e: any) {
          if (!live || /can't call|not found/i.test(e?.message ?? "")) return;   // an older FAITH or integration: one ring, as ever
          setBusy(false); setRings(1); base = since = undefined; await sleep(Math.min(15_000, 1000 * 2 ** failed++));
        }
      }
    })();
    return () => { live = false; clearTimeout(rest); wake?.(); document.removeEventListener("visibilitychange", seen); };
  }, [api]);
  return { busy, rings, jobs };
}

let audioCtx: AudioContext | undefined;
const ac = () => (audioCtx ??= new AudioContext());
const meter = (an: AnalyserNode) => { const a = new Uint8Array(an.fftSize); an.getByteTimeDomainData(a); let s = 0; for (const v of a) s += ((v - 128) / 128) ** 2; return Math.min(1, Math.sqrt(s / a.length) * 4); };
const toBase64 = (bytes: Uint8Array) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };

/** One conversation with FAITH: text or a recording, Yes/No on held actions,
 *  and (when `speak`) the reply read aloud by Argos. `level` feeds the emblem. */
export function useChat(api: Api, speak: boolean, lead = "") {
  const [lines, setLines] = useState<Line[]>([]), [busy, setBusy] = useState(false), [rec, setRec] = useState<MediaRecorder | null>(null), [talking, setTalking] = useState(false), [said, setSaid] = useState(0);
  const conv = useRef<string | null>(null), an = useRef<AnalyserNode | null>(null), playing = useRef<HTMLAudioElement | null>(null);
  const reset = useCallback(() => { conv.current = null; api.call("/api/ha/chat/history").then((h: any) => { conv.current = h.conversation_id; setLines(h.messages.map((m: any) => ({ me: m.role === "user", text: m.content }))); }).catch(() => setLines([])); }, [api]);
  useEffect(() => { reset(); const on = (e: Event) => { if ((e as CustomEvent).detail?.screen === api.screen) reset(); }; window.addEventListener("faith-hub-changed", on); return () => window.removeEventListener("faith-hub-changed", on); }, [reset]);
  const [, tick] = useState(0);
  useEffect(() => { if (!said) return; const t = setTimeout(() => tick((n) => n + 1), 3100); return () => clearTimeout(t); }, [said]);
  useEffect(() => () => { playing.current?.pause(); }, []);

  const say = async (text: string) => {
    try {
      const r: any = await api.call("/api/ha/speak", { text });
      playing.current?.pause();
      const audio = new Audio(`data:${r.mime};base64,${r.audio}`), node = ac().createAnalyser();
      node.fftSize = 512; ac().createMediaElementSource(audio).connect(node); node.connect(ac().destination);
      playing.current = audio; an.current = node; setTalking(true);
      const done = () => { if (playing.current === audio) { an.current = null; setTalking(false); } };
      audio.onended = done; audio.onerror = done;
      await ac().resume(); await audio.play();
    } catch { an.current = null; setTalking(false); /* no voice: the text is still there */ }
  };
  const send = async (body: Record<string, unknown>, shown: string) => {
    setBusy(true); setLines((l) => [...l, ...(shown ? [{ me: true, text: shown }] : []), { text: "…" }]);
    try {
      const r: any = await api.call("/api/ha/chat", { ...body, ...(lead ? { lead } : {}), conversation_id: conv.current });
      conv.current = r.conversation_id;
      setLines((l) => [...l.slice(0, -1), ...(r.heard ? [{ me: true, text: r.heard + (r.speaker ? ` (${r.speaker.name}${r.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : []),
        ...r.confirms.map((c: any) => ({ text: "", confirm: c })), ...r.approvals.map((a: any) => ({ text: "", waiting: a.summary })), { text: r.text, tools: r.tools, photos: r.photos?.length ? r.photos : undefined }]);
      setSaid(Date.now());
      if (speak && r.text) say(r.text);
    } catch (e: any) { setLines((l) => [...l.slice(0, -1), { text: plain(e.message) === e.message ? `Sorry, that didn't work: ${e.message}` : plain(e.message) }]); }
    finally { setBusy(false); }
  };
  const mic = async () => {
    if (rec) { rec.stop(); setRec(null); return; }
    playing.current?.pause(); an.current = null; setTalking(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), r = new MediaRecorder(stream), parts: Blob[] = [];
      try { const node = ac().createAnalyser(); node.fftSize = 512; ac().createMediaStreamSource(stream).connect(node); an.current = node; ac().resume(); } catch { /* no meter */ }
      r.ondataavailable = (e) => e.data.size && parts.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop()); an.current = null;
        const blob = new Blob(parts, { type: r.mimeType || "audio/webm" });
        send({ audio: toBase64(new Uint8Array(await blob.arrayBuffer())), mime: blob.type.split(";")[0] }, "");
      };
      r.start(); setRec(r);
    } catch { setLines((l) => [...l, { text: "The microphone isn't available (Home Assistant needs https for it)." }]); }
  };
  const answer = (id: string, approve: boolean) => api.call(`/api/ha/confirm/${id}`, { approve }).then((r: any) => setLines((l) => l.map((x) => (x.confirm?.id === id ? { ...x, confirm: { ...x.confirm, done: r.text } } : x)))).catch((e) => setLines((l) => [...l, { text: e.message }]));
  const level = useCallback(() => (an.current ? meter(an.current) : undefined), []);
  const doing = useDoing(api);
  const state: EmblemState = rec ? "listening" : busy || doing.busy ? "thinking" : talking || (!speak && Date.now() - said < 3000) ? "speaking" : "idle";
  const thinking = `Thinking…${state === "thinking" && doing.busy ? WORKING[doing.rings].replace(", ", " ") : ""}`;
  const fresh = () => { conv.current = null; setLines([]); };
  return { lines, busy, rec, state, rings: doing.rings, jobs: doing.jobs, out: doing.busy, thinking, level, send, mic, answer, fresh };
}

/** Photos an answer showed (Immich), fetched through FAITH with the asker's own key.
 *  A tap opens the photo in Immich. */
export function Photos({ api, photos }: { api: Api; photos: Photo[] }) {
  const [src, setSrc] = useState<Record<string, string>>({});
  useEffect(() => {
    let live = true;
    for (const p of photos) api.call<{ data_url: string }>("/api/ha/photo", { source: p.source, id: p.id }).then((r) => live && setSrc((m) => ({ ...m, [p.id]: r.data_url }))).catch(() => {});
    return () => { live = false; };
  }, [photos.map((p) => p.id).join()]);
  const label = (p: Photo) => [p.kind === "video" ? "Video" : "Photo", p.taken && `from ${p.taken.slice(0, 10)}`, p.place && `in ${p.place}`, p.people?.length && `with ${p.people.join(", ")}`].filter(Boolean).join(" ");
  return (
    <div className="photos">
      {photos.map((p) => (
        <a key={p.id} href={p.link} target="_blank" rel="noreferrer" aria-label={`${label(p)}. Opens in Immich.`} title={label(p)}>
          {src[p.id] ? <img src={src[p.id]} alt="" /> : <span className="ph" />}{p.kind === "video" && <span className="vid">Video</span>}
        </a>
      ))}
    </div>
  );
}

export function Held({ l, answer }: { l: Line; answer: (id: string, ok: boolean) => void }) {
  if (l.confirm) return <div className="box"><div>Do this? <b>{l.confirm.summary}</b></div>{l.confirm.done ? <div className="meta">{l.confirm.done}</div> : <div className="btns"><button className="primary" onClick={() => answer(l.confirm!.id, true)}>Yes</button><button onClick={() => answer(l.confirm!.id, false)}>No</button></div>}</div>;
  return <div className="box wait"><div>Waiting for a grown-up: <b>{l.waiting}</b></div></div>;
}

type Media = { kind: "photo"; data: string } | { kind: "video"; data: string; mime: string; name: string };
const MAX_VIDEO = 28_000_000; // what the route takes once it's base64

/** A photo shrunk in the browser (phone photos are 3-12 MB): JPEG, 1600 px at most. */
async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas"); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height); bmp.close?.();
  return cv.toDataURL("image/jpeg", 0.85);
}

export function AskBar({ c, placeholder = "Ask FAITH" }: { c: ReturnType<typeof useChat>; placeholder?: string }) {
  const [text, setText] = useState(""), [media, setMedia] = useState<Media | null>(null), [note, setNote] = useState(""), pick = useRef<HTMLInputElement>(null);
  const choose = async (f: File | undefined) => {
    setNote("");
    if (!f) return;
    try {
      if (f.type.startsWith("video/")) {
        if (f.size > MAX_VIDEO) { setNote("That video is too long to send. Keep it under about 20 seconds, or send a photo."); return; }
        setMedia({ kind: "video", data: toBase64(new Uint8Array(await f.arrayBuffer())), mime: f.type, name: f.name });
      } else setMedia({ kind: "photo", data: await shrink(f) });
    } catch { setNote("That picture didn't open on this phone. Try taking it again, or pick another."); }
  };
  const submit = () => {
    const t = text.trim();
    if ((!t && !media) || c.busy) return;
    const body: Record<string, unknown> = { text: t };
    if (media?.kind === "photo") body.image = media.data;
    if (media?.kind === "video") { body.video = media.data; body.video_mime = media.mime; }
    c.send(body, media ? `${media.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${t ? `: ${t}` : ""}` : t);
    setText(""); setMedia(null);
  };
  return (
    <>
      {(media || note) && (
        <div className="attached" role="status">
          {media?.kind === "photo" && <img src={media.data} alt="The photo you're sending" />}
          {media?.kind === "video" && <span>🎞️ {media.name}</span>}
          {note && <span>{note}</span>}
          {media && <button type="button" className="ghost" aria-label="Remove the attachment" onClick={() => setMedia(null)}><ha-icon icon="mdi:close" /></button>}
        </div>
      )}
      <form className="ask" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <button type="button" className={c.rec ? "rec" : ""} title={c.rec ? "Stop and send" : "Talk"} aria-label={c.rec ? "Stop recording and send" : "Talk to FAITH"} aria-pressed={!!c.rec} disabled={c.busy} onClick={c.mic}><ha-icon icon={c.rec ? "mdi:stop" : "mdi:microphone"} /></button>
        <button type="button" title="Photo or video" aria-label="Show FAITH a photo or video" disabled={c.busy || !!c.rec} onClick={() => pick.current?.click()}><ha-icon icon="mdi:camera" /></button>
        <input ref={pick} type="file" accept="image/*,video/*" hidden aria-hidden="true" tabIndex={-1} onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ""; }} />
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message to FAITH" placeholder={c.rec ? "Listening… tap stop when done" : media ? "What should FAITH look for? (optional)" : placeholder} />
        <button className="primary" type="submit" disabled={c.busy || (!text.trim() && !media)} title="Send" aria-label="Send"><ha-icon icon="mdi:send" /></button>
      </form>
    </>
  );
}

// ------------------------------------------------------------------ faith-chat-card
function ChatCard({ api, config }: { api: Api; config: CardConfig }) {
  const c = useChat(api, config.speak === true), end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [c.lines]);
  return (
    <ha-card>
      <div className="head"><Emblem className="emblem" size={56} tone={api.dark ? "dark" : "light"} state={c.state} rings={c.rings} jobs={c.jobs} busy={c.out} level={c.level} /><h2>{config.title ?? "Ask FAITH"}</h2>{c.lines.length > 0 && <div className="right"><button className="ghost" onClick={c.fresh}>New</button></div>}</div>
      <div className="chat" role="log" aria-live="polite" aria-label="Conversation with FAITH">
        {!c.lines.length && <div className="empty">What's on today? What's for dinner? Add milk to the list. Turn off the lights.</div>}
        {c.lines.map((l, i) => l.confirm || l.waiting ? <Held key={i} l={l} answer={c.answer} /> : (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: l.me ? "flex-end" : "flex-start" }}>
            <div className={`msg ${l.me ? "me" : "faith"}`}>{l.me ? l.text : <Md text={l.text} />}</div>
            {!!l.photos?.length && <Photos api={api} photos={l.photos} />}
            {!!l.tools?.length && <div className="chips">{[...new Set(l.tools.map(friendly))].map((t) => <span key={t} className="chip">{t}</span>)}</div>}
          </div>
        ))}
        <div ref={end} />
      </div>
      <AskBar c={c} />
    </ha-card>
  );
}

// ------------------------------------------------------------------ faith-hub-card (the wall screen)
export const greeting = (d: Date) => (d.getHours() < 5 ? "Good night" : d.getHours() < 12 ? "Good morning" : d.getHours() < 18 ? "Good afternoon" : "Good evening");

/** The kitchen tablet's home: FAITH in the middle (tap to talk), the time, who's
 *  here as hexagon faces, and FAITH's last answer, spoken aloud. */
export function HubCard({ api, config }: { api: Api; config: CardConfig }) {
  const { data, err, load } = useView<View>(api, "/api/ha/view", { cards: (config.cards as string[] | undefined) ?? ["today"] }, 30_000);
  const c = useChat(api, config.speak !== false);
  const [now, setNow] = useState(new Date());
  const [people, setPeople] = useState<People | null>(null), [pick, setPick] = useState<Person | null>(null), [teaching, setTeaching] = useState(false), [money, setMoney] = useState(false);
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  useEffect(() => { if (!data?.hub) setTeaching(false); setMoney(false); }, [data?.hub?.person.id]);
  useHubKeepAlive(api, data);
  const leaving = useSignOutIn(api, data, load);
  const shared = !!api.screen && !!data && !data.person;
  useEffect(() => { if (shared && data?.can_sign_in) loadPeople(api).then(setPeople).catch(() => {}); }, [shared, data?.can_sign_in, data?.hub?.person.id]);
  // FAITH's own face ID with this tablet's camera (face_camera: card): light up whoever it sees,
  // and keep looking while someone's signed in: someone else's face signs them out (hub.new_face_signs_out).
  const camErr = useFaceScan(api, !!(shared && people?.face_scan && !pick && !teaching && !money), (id) => setPeople((p) => (p && p.suggested !== id ? { ...p, suggested: id } : p)));

  const me = data?.hub?.person ?? data?.person ?? null;
  const last = [...c.lines].reverse().find((l) => !l.me && !l.confirm && !l.waiting);
  const heard = [...c.lines].reverse().find((l) => l.me);
  const held = c.lines.filter((l) => (l.confirm && !l.confirm.done) || l.waiting).slice(-2);
  const next = data?.cards.flatMap((k) => (k.kind === "schedule" ? k.items ?? [] : [])).find((i) => !i.done && upcoming(i.time, now));
  const size = Number(config.size) || 300;
  const hint = c.rec ? "Listening… tap FAITH to send" : c.state === "thinking" ? c.thinking : c.state === "speaking" ? "" : "Tap FAITH to talk";

  return (
    <ha-card class="hub">
      <div className="hub-top">
        <div>
          <div className="clock">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
          <div className="eyebrow">{now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
        </div>
        <div className="right">
          {!!data?.pending_approvals && <span className="pill">{data.pending_approvals} waiting for approval</span>}
          {data?.hub && leaving.soon && <span className="pill" role="status">Signing out {data.hub.person.name} in {leaving.left}s</span>}
          {data?.hub && leaving.soon && <button className="primary" onClick={leaving.stay}>Stay</button>}
          {data?.hub?.money && <button onClick={() => setMoney(true)}>Money</button>}
          {data?.hub?.teach && (data.hub.teach.face || data.hub.teach.voice) && <button onClick={() => setTeaching(true)}>Teach FAITH me</button>}
          {data?.hub && <button onClick={() => signOut(api).then(load)}>Sign out {data.hub.person.name}</button>}
        </div>
      </div>
      {err && <div className="err" role="alert">{plain(err)}</div>}
      <div className="hub-mid">
        <div className="hello">{greeting(now)}, <em>{me ? me.name : "Everyone"}</em>.</div>
        {(next || !!data?.home?.length) && <div className="meta">{[next ? `Next: ${niceTime(next.time)} ${next.title}` : "", data?.home?.length ? `Home now: ${data.home.map((p) => p.name).join(", ")}` : ""].filter(Boolean).join(" · ")}</div>}
        <button className="orb" onClick={c.mic} disabled={c.busy} aria-label={c.rec ? "Stop and send" : "Talk to FAITH"}>
          <Emblem size={size} tone={api.dark ? "dark" : "light"} state={c.state} rings={c.rings} jobs={c.jobs} busy={c.out} level={c.level} />
        </button>
        {hint && <div className="hint">{hint}</div>}
        {heard && !c.rec && <div className="heard">“{heard.text}”</div>}
        <div aria-live="polite">{last && last.text !== "…" && <div className="reply"><Md text={last.text} />{!!last.photos?.length && <Photos api={api} photos={last.photos.slice(0, 6)} />}</div>}</div>
        {held.map((l, i) => <Held key={i} l={l} answer={c.answer} />)}
      </div>
      {config.show_input !== false && <AskBar c={c} placeholder="Or type to FAITH" />}
      {shared && data?.pair_needed && <div className="faces"><PairForm api={api} /></div>}
      {shared && people && !data?.hub && (
        <div className="faces">
          {people.people.map((p) => <button key={p.id} className={`face ${people.suggested === p.id ? "on" : ""}`} aria-current={people.suggested === p.id ? "true" : undefined} onClick={() => setPick(p)}><Avatar p={p} size={56} ring={people.suggested === p.id} />{p.name}{people.suggested === p.id && <span className="pill">I see you</span>}</button>)}
          {camErr && <div className="meta" role="status">{camErr}</div>}
        </div>
      )}
      {money && data?.hub?.money && <Money api={api} camera={data.hub.money.camera} name={data.hub.person.name} onClose={() => setMoney(false)} />}
      {teaching && data?.hub?.teach && <Teach api={api} teach={data.hub.teach} name={data.hub.person.name} onClose={() => setTeaching(false)} />}
      {pick && <div className="overlay"><PinPad api={api} people={people} pick={pick} onBack={() => setPick(null)} onDone={() => { setPick(null); load(); }} /></div>}
    </ha-card>
  );
}

// ------------------------------------------------------------------ faith-rewards-card
type Card = { amount: number; currency: string } | null;
type RewardsView = { off?: boolean; me: (Person & { points: number; history: any[]; card: Card }) | null; kids: (Person & { points: number; card: Card })[]; activities: { id: string; name: string; points: number; kids_can_claim: boolean }[]; rewards: { id: string; name: string; cost: number; kind: string; amount: number | null }[]; can_give: boolean; allowed_points: number[] };

const money = (c: NonNullable<Card>) => { try { return new Intl.NumberFormat([], { style: "currency", currency: c.currency || "USD" }).format(c.amount); } catch { return `${c.amount.toFixed(2)} ${c.currency}`; } };

function RewardsCard({ api, config }: { api: Api; config: CardConfig }) {
  const { data, err, load } = useView<RewardsView>(api, "/api/ha/rewards");
  const [msg, setMsg] = useState("");
  const act = (path: string, args: Record<string, unknown>, ok: string) => api.call(path, { args }).then((r: any) => { setMsg(r.approval ? `${ok} A grown-up will approve it.` : ok); load(); }).catch((e) => setMsg(e.message));
  if (err) return <ha-card><div className="err" role="alert">{plain(err)}</div></ha-card>;
  if (!data) return <ha-card><div className="empty">Loading…</div></ha-card>;
  if (data.off) return <ha-card><div className="empty">Points and rewards are switched off for now. You can take this card off the dashboard.</div></ha-card>;
  const pts = (n: number) => `${n} pt${n === 1 ? "" : "s"}`;
  return (
    <ha-card>
      <div className="head"><ha-icon icon="mdi:star-circle-outline" /><h2>{config.title ?? "Points & rewards"}</h2></div>
      {data.me ? (<>
        <div className="section mine"><div className="honey"><span className="big">{data.me.points}</span><span className="label">points</span></div><div><div className="eyebrow">{data.me.name}'s points</div><div className="meta">Do jobs, ask a grown-up, and spend them on rewards.</div>{data.me.card && <div className="cardbal"><ha-icon icon="mdi:credit-card-outline" />My card: <b>{money(data.me.card)}</b></div>}</div></div>
        <div className="section"><h3>Jobs</h3>{!data.activities.some((a) => a.kids_can_claim) && <div className="empty">No jobs to claim yet. A grown-up adds them in FAITH's admin page.</div>}<ul>{data.activities.filter((a) => a.kids_can_claim).map((a) => (
          <li key={a.id} className="row"><span className="grow">{a.name}</span><span className="pill">+{pts(a.points)}</span><button onClick={() => act("/api/ha/rewards/claim", { activity: a.id }, `Asked for ${pts(a.points)} for "${a.name}".`)}>I did it</button></li>))}</ul></div>
        <div className="section"><h3>Rewards</h3>{!data.rewards.length && <div className="empty">No rewards yet. A grown-up adds them in FAITH's admin page.</div>}<ul>{data.rewards.map((r) => (
          <li key={r.id} className="row"><span className="grow">{r.name}{r.kind === "money" && r.amount && data.me!.card && !/card/i.test(r.name) ? <span className="meta"> · onto your card</span> : null}</span><span className="pill">{pts(r.cost)}</span><button className="primary" disabled={data.me!.points < r.cost} onClick={() => act("/api/ha/rewards/redeem", { reward: r.id }, `Asked for "${r.name}".`)}>Get it</button></li>))}</ul></div>
      </>) : (<>
        {!data.kids.length && <div className="empty">No children in FAITH's family list yet.</div>}
        <ul>{data.kids.map((k) => (
          <li key={k.id} className="row"><Avatar p={k} size={34} /><span className="grow">{k.name}{k.card && <span className="meta"> · card {money(k.card)}</span>}</span><span className="pill">{pts(k.points)}</span>
            {data.can_give && <div className="btns">{data.allowed_points.map((n) => <button key={n} aria-label={`Give ${k.name} ${pts(n)}`} onClick={() => act("/api/ha/rewards/award", { person: k.id, points: n, reason: "Well done (from the dashboard)" }, `Gave ${k.name} ${pts(n)}.`)}>+{n}</button>)}</div>}
          </li>))}</ul>
        {!data.can_give && data.kids.length > 0 && <div className="meta">Sign in to give points.</div>}
      </>)}
      <div className="toast" role="status">{msg}</div>
    </ha-card>
  );
}


/** A small "talk to the house" button: FAITH's moving emblem and a short line under it.
 *  Tapping opens Home Assistant's own voice assistant (config.pipeline_id picks which one). */
const TALK_LINES = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function TalkCard({ api, config }: { api: Api; config: CardConfig }) {
  const quote = (config as any).quote ?? TALK_LINES[Math.floor(Date.now() / 86_400_000) % TALK_LINES.length];
  const ref = useRef<HTMLDivElement>(null), doing = useDoing(api);
  const tap = () => ref.current?.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true,
    detail: { config: { tap_action: { action: "assist", pipeline_id: (config as any).pipeline_id, start_listening: true } }, action: "tap" } }));
  return (
    <ha-card>
      <div ref={ref} className="talk" role="button" tabIndex={0} aria-label="Talk to the house" onClick={tap} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") tap(); }}>
        <Emblem size={(config as any).size ?? 96} tone={api.dark ? "dark" : "light"} state={doing.busy ? "thinking" : "idle"} rings={doing.rings} jobs={doing.jobs} busy={doing.busy} />
        <div className="talk-quote">{quote}</div>
      </div>
    </ha-card>
  );
}

// ------------------------------------------------------------------ registering the elements
function define(tag: string, name: string, description: string, Comp: (p: { api: Api; config: CardConfig }) => JSX.Element, size: number) {
  if (customElements.get(tag)) return;
  class FaithElement extends HTMLElement {
    private _hass?: Hass; private _config?: CardConfig; private _root?: Root; private _api?: Api;
    setConfig(config: CardConfig) { this._config = { ...config }; this._api = undefined; this.render(); }
    set hass(h: Hass) { const first = !this._hass; this._hass = h; noticeChange(h); if (first) this.render(); }
    getCardSize() { return size; }
    static getStubConfig() { return tag === "faith-who-card" || tag === "faith-hub-card" || tag === "faith-home-card" ? { screen: "kitchen" } : {}; }
    connectedCallback() { this.render(); }
    private render() {
      if (!this._config || !this._hass) return;
      if (!this._root) {
        const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" });
        const style = document.createElement("style"); style.textContent = css; shadow.appendChild(style);
        const mount = document.createElement("div"); shadow.appendChild(mount); this._root = createRoot(mount);
      }
      this._api ??= makeApi(() => this._hass, this._config);
      this._root.render(<Comp api={this._api} config={this._config} />);
    }
  }
  customElements.define(tag, FaithElement);
  (window.customCards ??= []).push({ type: tag, name, description, preview: false });
}

// Register only once Home Assistant's own frontend has started. Defined any
// earlier (our file can run first), the cards end up where HA doesn't look and
// the dashboard says "Custom element doesn't exist" until a reload (seen on HA
// 2026.2 about one load in three).
let registered = false;
function register() {
  if (registered) return;
  registered = true;
  define("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", FaithCard, 6);
  define("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", WhoCard, 2);
  define("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", ChatCard, 6);
  define("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", HubCard, 9);
  define("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", WallCard, 12);
  define("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", TalkCard, 2);
  define("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", HomeCard, 12);
  define("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", RewardsCard, 4);
  for (const ms of [0, 500, 2000, 6000]) setTimeout(rebuildMissing, ms);
}
const haReady = () => !!customElements.get("home-assistant");
if (haReady()) register();
else {
  const poll = setInterval(() => { if (haReady()) { clearInterval(poll); register(); } }, 50);
  setTimeout(() => { clearInterval(poll); register(); }, 20_000); // not inside HA (a test page): go anyway
}

// If HA built the dashboard before our cards were registered, it shows
// "Custom element doesn't exist" for them. Ask HA to rebuild those cards.
function rebuildMissing() {
  const found: Element[] = [];
  const walk = (root: Document | ShadowRoot) => root.querySelectorAll("*").forEach((el) => {
    if (el.tagName === "HUI-ERROR-CARD") {
      const c: any = (el as any)._config ?? (el as any).config ?? {};
      if (/faith-[a-z-]*card/.test(`${c.origConfig?.type ?? ""} ${c.message ?? ""} ${c.error ?? ""}`)) found.push(el);
    }
    if (el.shadowRoot) walk(el.shadowRoot);
  });
  walk(document);
  for (const el of found) el.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: true, composed: true }));
  return found.length;
}
