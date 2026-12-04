/** faith-wall-card: the family wall calendar, for the kitchen screen.
 *    type: custom:faith-wall-card
 *    screen: kitchen          (a paired screen: someone signed in there also sees their own private calendar)
 *    view: week               (day, week or month: where it starts, and goes back to after two quiet minutes)
 *  The family's calendars come from Home Assistant (connectors.homeassistant.calendars in faith.yaml),
 *  coloured by person. Beside them: tonight's dinner, what's next, chores, points and countdowns.
 *  "Add" sends what you type or say to FAITH, so a change from the shared screen waits for a grown-up.
 *  Also on the wall (ideas from NetworkChuck's The Burrow, MIT; no code copied): notes anyone can leave,
 *  Zone Mode (a chore timer that takes over the screen) and, when nobody's touched it for a while,
 *  the family's photos from Immich. */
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
  notes: { id: number; text: string; by: string; at: string; color?: string }[] | null;
  zone: { minutes: number[]; script: boolean };
  photos: { enabled: boolean; after_minutes: number; seconds: number };
};
type Zone = { chore: string; person?: WPerson; minutes: number; ends: number; over?: boolean };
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
  const [noting, setNoting] = useState(false), [zoning, setZoning] = useState(false), [zone, setZone] = useState<Zone | null>(null), [idle, setIdle] = useState(false);
  const [say, setSay] = useState("");
  const touched = useRef(Date.now());

  useEffect(() => { const i = setInterval(() => setNow(new Date()), 15_000); return () => clearInterval(i); }, []);
  useEffect(() => { if (data && data.week_starts !== ws) setWs(data.week_starts); }, [data?.week_starts]);
  // A wall goes back to this week after two quiet minutes, so the next person sees today.
  useEffect(() => {
    if (adding || open || noting || zoning || zone) { touched.current = Date.now(); return; }
    const quiet = Date.now() - touched.current;
    if (quiet > 120_000 && (mode !== home || anchor !== today || only.length)) { setMode(home); setAnchor(today); setOnly([]); }
    // Nobody's touched it for a while: the family's photos, until someone does.
    if (data?.photos.enabled && !idle && quiet > data.photos.after_minutes * 60_000) setIdle(true);
  }, [now]);
  // Zone Mode: the clock runs on this screen; HA's script (if there is one) hears when it starts and ends.
  const zoneCall = (phase: "start" | "end" | "stop", z: Zone) => api.call("/api/ha/wall/zone", { phase, chore: z.chore, minutes: z.minutes, ...(z.person ? { person: z.person.id } : {}) }).then((r: any) => { if (r?.note) setSay(r.note); }).catch((e) => setSay(plain(e.message)));
  useEffect(() => {
    if (!zone || zone.over) return;
    const i = setInterval(() => { if (Date.now() >= zone.ends) { setZone((z) => z && { ...z, over: true }); void zoneCall("end", zone); } }, 500);
    return () => clearInterval(i);
  }, [zone]);
  const note = (body: Record<string, unknown>) => api.call<{ notes: NonNullable<Wall["notes"]> }>("/api/ha/wall/note", body).then(() => { load(); return ""; }).catch((e) => plain(e.message));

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
    <ha-card class="wall" onPointerDown={() => { touched.current = Date.now(); }} onKeyDown={() => { touched.current = Date.now(); }}>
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
              <div className="eyebrow row-between">Chores today<button className="ghost small" onClick={() => setZoning(true)}><ha-icon icon="mdi:timer-outline" />Zone Mode</button></div>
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
          {data?.notes && (
            <div className="rcard notes">
              <div className="eyebrow row-between">Notes<button className="ghost small" onClick={() => setNoting(true)}><ha-icon icon="mdi:plus" />Note</button></div>
              {!data.notes.length && <div className="meta">Nothing yet. Leave the family a note.</div>}
              <ul className="stickies">{data.notes.map((n) => (
                <li key={n.id} style={{ ["--c" as any]: n.color || "var(--fc-accent)" }}>
                  <span className="grow">{n.text}<span className="meta"> · {n.by}</span></span>
                  <button className="ghost tick" aria-label={`Take off the note: ${n.text}`} onClick={() => note({ done: n.id }).then(setSay)}><ha-icon icon="mdi:check" /></button>
                </li>
              ))}</ul>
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

      <div className="sr-only" role="status" aria-live="polite">{say}</div>
      {say && <div className="err" role="alert" onClick={() => setSay("")}>{say}</div>}
      {noting && <NoteSheet onSave={(t) => note({ text: t })} onClose={() => setNoting(false)} />}
      {zoning && data && <ZoneSheet data={data} color={color} onStart={(z) => { setZoning(false); setZone(z); void zoneCall("start", z); }} onClose={() => setZoning(false)} />}
      {zone && <ZoneScreen z={zone} c={zone.person ? color.get(zone.person.id)! : "var(--fc-accent)"} now={now}
        onDone={() => { if (!zone.over) void zoneCall("end", zone); setZone(null); }} onStop={() => { void zoneCall("stop", zone); setZone(null); }} />}
      {idle && data && !zone && <PhotoScreen api={api} seconds={data.photos.seconds} now={now} next={next} onWake={() => { touched.current = Date.now(); setIdle(false); }} />}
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

/** A note for the wall: short, for everyone. */
function NoteSheet({ onSave, onClose }: { onSave: (t: string) => Promise<string>; onClose: () => void }) {
  const [text, setText] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const save = async () => { if (!text.trim() || busy) return; setBusy(true); const e = await onSave(text.trim()); setBusy(false); if (e) setErr(e); else onClose(); };
  return (
    <div className="overlay wall-sheet" role="dialog" aria-modal="true" aria-label="Leave a note" onClick={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="sheet">
        <h2>Leave a note</h2>
        <p className="meta">Everyone at home sees it: <i>“Out of milk”</i>, <i>“Robin: practice at 5”</i>.</p>
        <form className="ask" onSubmit={(ev) => { ev.preventDefault(); void save(); }}>
          <input autoFocus maxLength={200} value={text} onChange={(ev) => setText(ev.target.value)} aria-label="The note" placeholder="What should everyone know?" />
          <button className="primary" type="submit" disabled={busy || !text.trim()}>Put it up</button>
        </form>
        {err && <div className="err" role="alert">{err}</div>}
        <div className="btns" style={{ justifyContent: "flex-end" }}><button onClick={onClose}>Cancel</button></div>
      </div>
    </div>
  );
}

/** Zone Mode: pick a chore, who's doing it and how long. */
function ZoneSheet({ data, color, onStart, onClose }: { data: Wall; color: Map<string, string>; onStart: (z: Zone) => void; onClose: () => void }) {
  const left = (data.chores ?? []).filter((c) => !c.done);
  const [chore, setChore] = useState(left[0]?.title ?? ""), [who, setWho] = useState(left[0]?.people[0] ?? ""), [min, setMin] = useState(data.zone.minutes[0]);
  useEffect(() => { const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <div className="overlay wall-sheet" role="dialog" aria-modal="true" aria-label="Zone Mode" onClick={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="sheet zone-sheet">
        <h2>Zone Mode</h2>
        <p className="meta">A timer on the big screen. Beat the clock{data.zone.script ? "; the house joins in" : ""}.</p>
        <label className="fld">The chore
          <input list="faith-zone-chores" value={chore} onChange={(e) => { setChore(e.target.value); const c = left.find((x) => x.title === e.target.value); if (c?.people[0]) setWho(c.people[0]); }} placeholder="Tidy the living room" />
          <datalist id="faith-zone-chores">{left.map((c) => <option key={c.title} value={c.title} />)}</datalist>
        </label>
        <div className="fld" role="group" aria-label="Who's doing it">Who
          <div className="who-filter">
            <button className="pchip" aria-pressed={!who} onClick={() => setWho("")}>Everyone</button>
            {data.people.map((p) => <button key={p.id} className="pchip" aria-pressed={who === p.id} onClick={() => setWho(p.id)}><Avatar p={{ ...p, color: color.get(p.id) }} size={26} />{p.name}</button>)}
          </div>
        </div>
        <div className="fld" role="group" aria-label="How long">How long
          <div className="seg">{data.zone.minutes.map((m) => <button key={m} aria-pressed={min === m} onClick={() => setMin(m)}>{m} min</button>)}</div>
        </div>
        <div className="btns" style={{ justifyContent: "flex-end" }}>
          <button onClick={onClose}>Cancel</button>
          <button className="primary" disabled={!chore.trim()} onClick={() => onStart({ chore: chore.trim(), person: data.people.find((p) => p.id === who), minutes: min, ends: Date.now() + min * 60_000 })}><ha-icon icon="mdi:play" />Start</button>
        </div>
      </div>
    </div>
  );
}

/** The timer, filling the screen. */
function ZoneScreen({ z, c, onDone, onStop }: { z: Zone; c: string; now: Date; onDone: () => void; onStop: () => void }) {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(i); }, []);
  const left = Math.max(0, z.ends - Date.now()), total = z.minutes * 60_000, f = 1 - left / total, R = 120, L = 2 * Math.PI * R;
  const mm = Math.floor(left / 60_000), ss = Math.floor((left % 60_000) / 1000);
  return (
    <div className="zone-screen" role="dialog" aria-modal="true" aria-label={`Zone Mode: ${z.chore}`} style={{ ["--c" as any]: c }}>
      <div className="eyebrow">Zone Mode{z.person ? ` · ${z.person.name}` : ""}</div>
      <h2>{z.chore}</h2>
      <div className="zone-ring">
        <svg viewBox="0 0 280 280" aria-hidden="true"><circle cx="140" cy="140" r={R} className="track" /><circle cx="140" cy="140" r={R} style={{ stroke: c }} strokeDasharray={`${L * f} ${L}`} transform="rotate(-90 140 140)" /></svg>
        <div className="zone-time" role="timer" aria-live="off">{z.over ? "Time!" : `${mm}:${String(ss).padStart(2, "0")}`}</div>
      </div>
      <div className="sr-only" role="status" aria-live="assertive">{z.over ? `Time's up for ${z.chore}.` : ""}</div>
      <div className="btns">
        <button className="primary big" onClick={onDone}><ha-icon icon="mdi:check-bold" />{z.over ? "Finished" : "Done!"}</button>
        {!z.over && <button className="ghost" onClick={onStop}>Stop the timer</button>}
      </div>
    </div>
  );
}

/** The family's photos when the wall sits idle. A touch anywhere brings the calendar back. */
function PhotoScreen({ api, seconds, now, next, onWake }: { api: Api; seconds: number; now: Date; next?: Ev; onWake: () => void }) {
  const [list, setList] = useState<{ id: string; taken: string; place?: string }[] | null>(null), [i, setI] = useState(0), [src, setSrc] = useState(""), [err, setErr] = useState("");
  useEffect(() => { api.call<any>("/api/ha/wall/photos", {}).then((r) => { setList(r.photos || []); if (r.error) setErr(r.error); }).catch((e) => { setList([]); setErr(plain(e.message)); }); }, []);
  useEffect(() => { if (!list?.length) return; const t = setInterval(() => setI((n) => (n + 1) % list.length), seconds * 1000); return () => clearInterval(t); }, [list]);
  useEffect(() => { const p = list?.[i]; if (!p) return; api.call<{ data: string }>("/api/ha/wall/photo", { id: p.id }).then((r) => setSrc(r.data)).catch(() => setI((n) => (n + 1) % (list!.length || 1))); }, [i, list]);
  useEffect(() => { if (list && !list.length && !err) onWake(); }, [list]);
  const p = list?.[i];
  return (
    <div className="photo-screen" role="dialog" aria-modal="true" aria-label="Family photos. Touch to go back to the calendar." onPointerDown={onWake} onKeyDown={onWake} tabIndex={-1}>
      {src && <img src={src} alt={p ? `A family photo${p.place ? ` in ${p.place}` : ""}${p.taken ? `, ${p.taken.slice(0, 10)}` : ""}` : ""} />}
      <div className="photo-over">
        <div className="clock">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
        <div className="date">{now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
        {next && <div className="nextline">Next: {next.title} at {hm(at(next.start))}</div>}
        {p && (p.place || p.taken) && <div className="meta">{[p.place, p.taken ? parse(p.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ")}</div>}
        {err && <div className="meta">{err}</div>}
      </div>
      <button className="ghost wake" onClick={onWake}>Back to the calendar</button>
    </div>
  );
}
