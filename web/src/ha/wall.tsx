/** faith-wall-card: the family wall calendar, for the kitchen screen.
 *    type: custom:faith-wall-card
 *    screen: kitchen          (a paired screen: someone signed in there also sees their own private calendar)
 *    view: week               (day, week or month: where it starts, and goes back to after two quiet minutes)
 *  The family's calendars come from Home Assistant (connectors.homeassistant.calendars in faith.yaml),
 *  coloured by person. Beside them: tonight's dinner, what's next, chores, points and countdowns.
 *  "Add" sends what you type or say to FAITH, so a change from the shared screen waits for a grown-up. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Api, CardConfig } from "./bridge";
import { Avatar, Held, inkOn, Md, plain, signOut, useChat, useView, type Person } from "./cards";

type Ev = { id: string; title: string; start: string; end: string; all_day: boolean; calendar: string; calendar_name: string; people: string[]; location?: string };
type WPerson = Person & { points?: number };
type Wall = {
  name: string; start: string; days: number; week_starts: "sunday" | "monday";
  viewer: Person | null; hub: { person: Person; remaining_seconds: number } | null;
  people: WPerson[]; calendars: { entity: string; name: string; person?: string; color?: string; can_add: boolean }[];
  events: Ev[]; meals: { date: string; meal: string; what: string }[];
  chores: { title: string; people: string[]; done: boolean; who?: string }[] | null;
  countdowns: { title: string; date: string; days: number; people: string[] }[];
  weather: { condition: string; temperature: number | null; unit: string; high: number | null; low: number | null } | null;
  can_add: boolean; errors: string[];
};
type Mode = "day" | "week" | "month";

/** Warm, distinct colours for people without one in faith.yaml (they read on paper and on espresso). */
const PALETTE = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"];
const pad = (n: number) => String(n).padStart(2, "0");
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (k: string) => new Date(`${k}T00:00:00`);
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const at = (v: string) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? parse(v) : new Date(v));
const hm = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (_, a) => a.toLowerCase() + "m");
const weekStart = (d: Date, ws: "sunday" | "monday") => addDays(d, -((d.getDay() - (ws === "monday" ? 1 : 0) + 7) % 7));

function range(mode: Mode, anchor: string, ws: "sunday" | "monday") {
  const a = parse(anchor);
  if (mode === "day") return { start: anchor, days: 1 };
  if (mode === "week") return { start: key(weekStart(a, ws)), days: 7 };
  return { start: key(weekStart(new Date(a.getFullYear(), a.getMonth(), 1), ws)), days: 42 };
}
/** Is this event on that day? (All-day ends are the day after; a timed event can cross midnight.) */
function onDay(e: Ev, day: Date) {
  const s = at(e.start), end = at(e.end), next = addDays(day, 1);
  if (e.all_day) return s < next && end > day;
  return s < next && (end > day || s >= day);
}
const label = (mode: Mode, start: string, days: number, anchor: string) => {
  const s = parse(start), e = addDays(s, days - 1);
  if (mode === "day") return s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (mode === "month") return parse(anchor).toLocaleDateString([], { month: "long", year: "numeric" });
  const sameMonth = s.getMonth() === e.getMonth();
  return `${s.toLocaleDateString([], { month: "short", day: "numeric" })} – ${e.toLocaleDateString([], sameMonth ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
};
const SKY: Record<string, string> = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" };
const ICON: Record<string, string> = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };

export function WallCard({ api, config }: { api: Api; config: CardConfig }) {
  const home = (["day", "week", "month"].includes(String(config.view)) ? config.view : "week") as Mode;
  const [now, setNow] = useState(new Date());
  const today = key(now);
  const [mode, setMode] = useState<Mode>(home), [anchor, setAnchor] = useState(today);
  const [ws, setWs] = useState<"sunday" | "monday">(config.week_starts === "monday" ? "monday" : "sunday");
  const r = range(mode, anchor, ws);
  const { data, err, load } = useView<Wall>(api, "/api/ha/wall", r, 60_000);
  const [only, setOnly] = useState<string[]>([]), [open, setOpen] = useState<Ev | null>(null), [adding, setAdding] = useState(false);
  const touched = useRef(Date.now());

  useEffect(() => { const i = setInterval(() => setNow(new Date()), 15_000); return () => clearInterval(i); }, []);
  useEffect(() => { if (data && data.week_starts !== ws) setWs(data.week_starts); }, [data?.week_starts]);
  // A wall goes back to this week after two quiet minutes, so the next person sees today.
  useEffect(() => {
    if (adding || open) { touched.current = Date.now(); return; }
    if (Date.now() - touched.current > 120_000 && (mode !== home || anchor !== today || only.length)) { setMode(home); setAnchor(today); setOnly([]); }
  }, [now]);

  const color = useMemo(() => {
    const m = new Map<string, string>();
    (data?.people ?? []).forEach((p, i) => m.set(p.id, p.color || PALETTE[i % PALETTE.length]));
    return m;
  }, [data?.people]);
  const person = (id: string) => data?.people.find((p) => p.id === id);
  const evColor = (e: Ev) => (e.people.length ? color.get(e.people[0]) : data?.calendars.find((c) => c.entity === e.calendar)?.color) || "var(--fc-accent)";
  const shown = (e: Ev) => !only.length || e.people.some((p) => only.includes(p)) || (only.includes("") && !e.people.length);
  const events = (data?.events ?? []).filter(shown);
  const step = (n: number) => { const a = parse(anchor); setAnchor(key(mode === "day" ? addDays(a, n) : mode === "week" ? addDays(a, 7 * n) : new Date(a.getFullYear(), a.getMonth() + n, 1))); };
  const days = Array.from({ length: r.days }, (_, i) => addDays(parse(r.start), i));
  const dinner = (d: string) => data?.meals.find((m) => m.date === d && /dinner|supper/i.test(m.meal)) ?? data?.meals.find((m) => m.date === d);

  const Chip = ({ e, compact }: { e: Ev; compact?: boolean }) => (
    <button className={`ev ${e.all_day ? "allday" : ""} ${compact ? "compact" : ""}`} style={{ ["--c" as any]: evColor(e), ...(e.all_day && inkOn(evColor(e)) ? { color: inkOn(evColor(e)), textShadow: "none" } : {}) }} onClick={() => setOpen(e)}
      aria-label={`${e.title}, ${e.all_day ? "all day" : hm(at(e.start))}${e.people.length ? `, ${e.people.map((p) => person(p)?.name ?? p).join(" and ")}` : ""}`}>
      {!e.all_day && <span className="t">{hm(at(e.start))}</span>}
      <span className="n">{e.title}</span>
      {!compact && e.people.length > 1 && <span className="who">{e.people.slice(0, 3).map((id) => person(id) && <Avatar key={id} p={{ ...person(id)!, color: color.get(id) }} size={18} />)}</span>}
    </button>
  );

  let body;
  if (!data) body = <div className="empty" role="status">{err ? "" : "Loading the calendar…"}</div>;
  else if (!data.calendars.length) body = <div className="empty">No calendars yet. Add them to faith.yaml under <code>connectors → homeassistant → calendars</code> (see FAITH's docs/wall.md).</div>;
  else if (mode === "month") {
    const month = parse(anchor).getMonth();
    body = (
      <div className="month" role="grid" aria-label={label(mode, r.start, r.days, anchor)}>
        {days.slice(0, 7).map((d) => <div key={`h${d.getDay()}`} className="mhead" role="columnheader">{d.toLocaleDateString([], { weekday: "short" })}</div>)}
        {days.map((d) => {
          const k = key(d), list = events.filter((e) => onDay(e, d));
          return (
            <button key={k} role="gridcell" className={`mday ${k === today ? "today" : ""} ${d.getMonth() !== month ? "other" : ""}`} onClick={() => { setAnchor(k); setMode("day"); }}
              aria-label={`${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${list.length ? `${list.length} event${list.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`}>
              <span className="num">{d.getDate()}</span>
              {list.slice(0, 3).map((e) => <span key={e.id} className="mev" style={{ ["--c" as any]: evColor(e) }}>{!e.all_day && <b>{hm(at(e.start))}</b>} {e.title}</span>)}
              {list.length > 3 && <span className="more">+{list.length - 3} more</span>}
            </button>
          );
        })}
      </div>
    );
  } else if (mode === "day") {
    const d = days[0], list = events.filter((e) => onDay(e, d));
    const cols = [...(data.people.filter((p) => list.some((e) => e.people.includes(p.id))).map((p) => ({ id: p.id, p }))), ...(list.some((e) => !e.people.length) ? [{ id: "", p: null }] : [])];
    const meal = dinner(key(d));
    body = (
      <div className="dayview">
        {!list.length && <div className="empty big-empty">Nothing on the calendar{key(d) === today ? " today" : ""}. Tap <b>Add</b> to put something on it.</div>}
        <div className="dcols" style={{ ["--n" as any]: Math.max(1, cols.length) }}>
          {cols.map(({ id, p }) => (
            <section key={id || "family"} className="dcol" aria-label={p ? p.name : "Everyone"}>
              <h3>{p ? <Avatar p={{ ...p, color: color.get(p.id) }} size={30} /> : <span className="fam" aria-hidden="true" />}{p ? p.name : "Everyone"}</h3>
              {list.filter((e) => (id ? e.people.includes(id) : !e.people.length)).map((e) => <Chip key={e.id} e={e} />)}
            </section>
          ))}
        </div>
        {meal && <div className="mealbar"><ha-icon icon="mdi:silverware-fork-knife" /><span className="label">{meal.meal}</span><span className="what">{meal.what}</span></div>}
      </div>
    );
  } else {
    body = (
      <div className="week">
        {days.map((d) => {
          const k = key(d), list = events.filter((e) => onDay(e, d)), meal = dinner(k);
          return (
            <section key={k} className={`col ${k === today ? "today" : ""} ${k < today ? "past" : ""}`} aria-label={d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}>
              <button className="dhead" onClick={() => { setAnchor(k); setMode("day"); }} aria-label={`Open ${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`}>
                <span className="wd">{d.toLocaleDateString([], { weekday: "short" })}</span><span className="dn">{d.getDate()}</span>
              </button>
              <div className="evs">{list.map((e) => <Chip key={e.id} e={e} />)}{!list.length && <span className="free">Free</span>}</div>
              {meal && <div className="meal" title={`${meal.meal}: ${meal.what}`}><ha-icon icon="mdi:silverware-fork-knife" /><span>{meal.what}</span></div>}
            </section>
          );
        })}
      </div>
    );
  }

  // The rail: tonight, what's next, chores and points, countdowns.
  const next = (data?.events ?? []).filter(shown).filter((e) => !e.all_day && at(e.start) > now && key(at(e.start)) === today)[0];
  const tonight = dinner(today);
  const choreRows = data?.chores ? [...data.people.filter((p) => data.chores!.some((c) => c.people.includes(p.id)) || p.points !== undefined).map((p) => ({ p, list: data.chores!.filter((c) => c.people.includes(p.id)) })),
    ...(data.chores.some((c) => !c.people.length) ? [{ p: null as WPerson | null, list: data.chores.filter((c) => !c.people.length) }] : [])] : [];
  const mins = next ? Math.round((at(next.start).getTime() - now.getTime()) / 60_000) : 0;

  return (
    <ha-card class="wall" onPointerDown={() => { touched.current = Date.now(); }}>
      <header className="wall-top">
        <div className="title">
          <div className="eyebrow">{config.title ?? `${data?.name ?? "FAITH"} · family calendar`}</div>
          <div className="today-big">{now.toLocaleDateString([], { weekday: "long" })}, <em>{now.toLocaleDateString([], { month: "long", day: "numeric" })}</em></div>
        </div>
        {data?.weather && (
          <div className="weather" aria-label={`Weather: ${data.weather.condition}, ${data.weather.temperature}${data.weather.unit}`}>
            <ha-icon icon={ICON[data.weather.condition] || "mdi:weather-partly-cloudy"} />
            <span className="deg">{data.weather.temperature}°</span>
            <span className="cond">{SKY[data.weather.condition] ?? data.weather.condition}{data.weather.high != null && <><br />{data.weather.high}° / {data.weather.low}°</>}</span>
          </div>
        )}
        <div className="clock" aria-live="off">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
      </header>

      <div className="wall-bar">
        <div className="nav">
          <button aria-label={`Previous ${mode}`} onClick={() => step(-1)}><ha-icon icon="mdi:chevron-left" /></button>
          <button onClick={() => { setAnchor(today); }} disabled={anchor === today && mode !== "month"}>Today</button>
          <button aria-label={`Next ${mode}`} onClick={() => step(1)}><ha-icon icon="mdi:chevron-right" /></button>
          <h2 className="range">{label(mode, r.start, r.days, anchor)}</h2>
        </div>
        <div className="seg" role="group" aria-label="View">
          {(["day", "week", "month"] as Mode[]).map((m) => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>{m[0].toUpperCase() + m.slice(1)}</button>)}
        </div>
        {data && data.people.length > 0 && (
          <div className="who-filter" role="group" aria-label="Show whose events">
            <button className="pchip" aria-pressed={!only.length} onClick={() => setOnly([])}>Everyone</button>
            {data.people.map((p) => (
              <button key={p.id} className="pchip" aria-pressed={only.includes(p.id)} onClick={() => setOnly((o) => (o.includes(p.id) ? o.filter((x) => x !== p.id) : [...o, p.id]))}>
                <Avatar p={{ ...p, color: color.get(p.id) }} size={26} />{p.name}
              </button>
            ))}
          </div>
        )}
        {data?.can_add && <button className="primary add" onClick={() => setAdding(true)}><ha-icon icon="mdi:plus" />Add</button>}
      </div>
      {(err || !!data?.errors.length) && <div className="err" role="alert">{err ? plain(err) : `Some of the calendar didn't load: ${data!.errors.join("; ")}`}</div>}
      {data?.hub && <div className="signed"><span className="pill">{data.hub.person.name} is signed in: their own calendar shows too</span><button className="ghost" onClick={() => signOut(api).then(load)}>Sign out</button></div>}

      <div className="wall-body">
        <main className="cal">{body}</main>
        <aside className="rail" aria-label="Today at home">
          {tonight && <div className="rcard dinner"><div className="eyebrow">Tonight</div><div className="big-line"><ha-icon icon="mdi:silverware-fork-knife" />{tonight.what}</div></div>}
          {next && <div className="rcard"><div className="eyebrow">Up next · {mins < 60 ? `in ${mins} min` : `at ${hm(at(next.start))}`}</div><button className="next" onClick={() => setOpen(next)} style={{ ["--c" as any]: evColor(next) }}>{next.title}</button></div>}
          {choreRows.length > 0 && (
            <div className="rcard">
              <div className="eyebrow">Chores today</div>
              <ul className="chores">
                {choreRows.map(({ p, list }) => {
                  const done = list.filter((c) => c.done).length, left = list.filter((c) => !c.done);
                  return (
                    <li key={p?.id ?? "anyone"}>
                      {p ? <Ring c={color.get(p.id)!} done={done} total={list.length}><Avatar p={{ ...p, color: color.get(p.id) }} size={38} /></Ring> : <Ring c="var(--fc-accent)" done={done} total={list.length}><span className="fam" aria-hidden="true" /></Ring>}
                      <div className="grow">
                        <div className="nm">{p ? p.name : "Anyone"} <span className="meta">{list.length ? `${done} of ${list.length}` : "no chores"}</span></div>
                        {left.length > 0 && <div className="meta left">{left.slice(0, 2).map((c) => c.title).join(" · ")}{left.length > 2 ? ` +${left.length - 2}` : ""}</div>}
                      </div>
                      {p?.points !== undefined && <span className="coin" aria-label={`${p.points} points`}>{p.points}<small>pts</small></span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {!!data?.countdowns.length && (
            <div className="rcard">
              <div className="eyebrow">Counting down</div>
              <ul className="counts">{data.countdowns.slice(0, 4).map((c) => (
                <li key={c.title + c.date}><span className="days" style={{ ["--c" as any]: c.people[0] ? color.get(c.people[0]) : "var(--fc-accent)" }}>{c.days === 0 ? "Today" : c.days}{c.days > 0 && <small>{c.days === 1 ? "day" : "days"}</small>}</span><span className="grow">{c.title}<span className="meta"> · {parse(c.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span></span></li>
              ))}</ul>
            </div>
          )}
        </aside>
      </div>

      {open && <Detail e={open} color={evColor(open)} who={open.people.map((id) => person(id)).filter(Boolean).map((p) => ({ ...p!, color: color.get(p!.id) }))} onClose={() => setOpen(null)} />}
      {adding && <AddSheet api={api} onClose={() => { setAdding(false); load(); }} />}
    </ha-card>
  );
}

/** A person's face inside a ring that fills as their chores get done. */
function Ring({ c, done, total, children }: { c: string; done: number; total: number; children: ReactNode }) {
  const f = total ? done / total : 0, R = 25, L = 2 * Math.PI * R;
  return (
    <span className="ring" role="img" aria-label={total ? `${done} of ${total} done` : "no chores"}>
      <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r={R} className="track" /><circle cx="28" cy="28" r={R} style={{ stroke: c }} strokeDasharray={`${L * f} ${L}`} transform="rotate(-90 28 28)" /></svg>
      <span className="in">{children}</span>
    </span>
  );
}

function Detail({ e, color, who, onClose }: { e: Ev; color: string; who: Person[]; onClose: () => void }) {
  const s = at(e.start), end = at(e.end);
  const when = e.all_day
    ? (key(addDays(end, -1)) === key(s) ? s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${s.toLocaleDateString([], { month: "short", day: "numeric" })} – ${addDays(end, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day`)
    : `${s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${hm(s)} – ${hm(end)}`;
  useEffect(() => { const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <div className="overlay wall-sheet" role="dialog" aria-modal="true" aria-label={e.title} onClick={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="sheet" style={{ ["--c" as any]: color }}>
        <div className="bar" />
        <h2>{e.title}</h2>
        <div className="row"><ha-icon icon="mdi:clock-outline" />{when}</div>
        {e.location && <div className="row"><ha-icon icon="mdi:map-marker-outline" />{e.location}</div>}
        <div className="row"><ha-icon icon="mdi:calendar-blank-outline" />{e.calendar_name}</div>
        {who.length > 0 && <div className="row">{who.map((p) => <span key={p.id} className="wholine"><Avatar p={p} size={26} />{p.name}</span>)}</div>}
        <button className="primary" autoFocus onClick={onClose}>Done</button>
      </div>
    </div>
  );
}

/** Add by typing or talking: FAITH reads it, picks the day and the calendar, and adds it
 *  (on the shared screen, it waits for a grown-up's approval like any other change). */
function AddSheet({ api, onClose }: { api: Api; onClose: () => void }) {
  const c = useChat(api, false, "Add this to the family calendar:");
  const [text, setText] = useState(""), [started, setStarted] = useState(false);
  const last = started ? [...c.lines].reverse().find((l) => !l.me && !l.confirm && !l.waiting && l.text !== "…") : undefined;
  const held = started ? c.lines.filter((l) => (l.confirm && !l.confirm.done) || l.waiting).slice(-2) : [];
  const send = () => { const t = text.trim(); if (!t || c.busy) return; setStarted(true); c.send({ text: t }, t); setText(""); };
  useEffect(() => { const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <div className="overlay wall-sheet" role="dialog" aria-modal="true" aria-label="Add to the calendar" onClick={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="sheet add-sheet">
        <h2>Add to the calendar</h2>
        <p className="meta">Say or type it the way you'd tell someone: <i>“Robin's dentist Tuesday at 3:30”</i>, <i>“Camping the 18th to the 20th”</i>.</p>
        <form className="ask" onSubmit={(ev) => { ev.preventDefault(); send(); }}>
          <button type="button" className={c.rec ? "rec" : ""} aria-label={c.rec ? "Stop and send" : "Say it"} aria-pressed={!!c.rec} disabled={c.busy} onClick={() => { setStarted(true); c.mic(); }}><ha-icon icon={c.rec ? "mdi:stop" : "mdi:microphone"} /></button>
          <input autoFocus value={text} onChange={(ev) => setText(ev.target.value)} aria-label="What's happening?" placeholder={c.rec ? "Listening… tap stop when done" : "What's happening, and when?"} />
          <button className="primary" type="submit" disabled={c.busy || !text.trim()} aria-label="Add"><ha-icon icon="mdi:send" /></button>
        </form>
        <div aria-live="polite" className="answer">{c.busy && <span className="meta">FAITH is adding it…</span>}{last && !c.busy && <Md text={last.text} />}</div>
        {held.map((l, i) => <Held key={i} l={l} answer={c.answer} />)}
        <div className="btns" style={{ justifyContent: "flex-end" }}><button onClick={onClose}>Done</button></div>
      </div>
    </div>
  );
}
