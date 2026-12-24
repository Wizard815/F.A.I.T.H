import type { Config, Person } from "./config.js";
import type { Registry } from "./connectors/registry.js";
import type { CalEvent } from "./connectors/homeassistant.js";
import type { Rewards } from "./rewards.js";
import { isKid } from "./config.js";
import { toItems, type Item } from "./dashboard.js";
import type { Caller } from "./scope.js";
import type { Note, Notes } from "./notes.js";

/** The family wall calendar (faith-wall-card, docs/wall.md): the week or month of the family's
 *  calendars, coloured by person, with the meal plan, chores, points and countdowns beside it.
 *  Everything is read with the viewer's own tokens: the shared screen sees the family's
 *  calendars, never a private one; a person signed in also sees their own private calendar. */
export type WallView = {
  start: string; days: number; week_starts: "sunday" | "monday";
  people: (Pick<Person, "id" | "name" | "role" | "color"> & { points?: number })[];
  calendars: { entity: string; name: string; person?: string; color?: string; can_add: boolean }[];
  events: CalEvent[];
  meals: { date: string; meal: string; what: string }[];
  chores: { title: string; people: string[]; done: boolean; who?: string }[] | null;
  countdowns: { title: string; date: string; days: number; people: string[] }[];
  weather: { condition: string; temperature: number | null; unit: string; high: number | null; low: number | null } | null;
  can_add: boolean;
  /** Notes on the wall (notes.ts); null when they're off. */
  notes: Note[] | null;
  /** Zone Mode's timer lengths, and whether HA joins in. */
  zone: { minutes: number[]; script: boolean };
  /** The idle photo screen: on, and after how long. */
  photos: { enabled: boolean; after_minutes: number; seconds: number };
  errors: string[];
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ymd = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: process.env.TZ || undefined, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

export async function wallView(cfg: Config, registry: Registry, caller: Caller, rewards: Rewards, q: { start?: string; days?: number } = {}, x: { notes?: Notes } = {}): Promise<WallView> {
  const today = ymd(new Date());
  const start = /^\d{4}-\d{2}-\d{2}$/.test(String(q.start || "")) ? String(q.start) : today;
  const days = Math.max(1, Math.min(42, Math.round(Number(q.days) || 7)));
  const ha = registry.ha;
  const haOk = !!ha && registry.allowedConnector(caller, ha.id) && !!ha.token(caller);
  const errors: string[] = [];
  const pub = (p: Person) => ({ id: p.id, name: p.name, role: p.role, color: p.color, ...(rewards.enabled && isKid(p.role) ? { points: rewards.balance(p.id) } : {}) });
  const people = cfg.people.map(pub);
  const cals = haOk ? ha!.calendarsFor(caller) : [];

  const [ev, meals, chores, countdowns, weather] = await Promise.all([
    cals.length ? ha!.events(start, days, caller) : Promise.resolve({ events: [], errors: [] }),
    haOk && cfg.connectors.some((c) => c.type === "homeassistant" && c.meal_calendars.length) ? ha!.mealsFor(start, days, caller).catch((e) => { errors.push(`Meal plan: ${e.message}`); return []; }) : Promise.resolve([]),
    cfg.wall.chores ? choresFor(registry, caller, cfg.people).catch((e) => { errors.push(`Chores: ${e.message}`); return null; }) : Promise.resolve(null),
    // Countdowns look ahead from today, whatever page of the calendar is showing.
    cals.some((c) => c.countdown) ? ha!.events(today, cfg.wall.countdown_days, caller, (c) => c.countdown).then((r) => {
      const t0 = new Date(`${today}T12:00:00`).getTime();
      const seen = new Set<string>();
      return r.events.filter((e) => e.all_day && e.start.slice(0, 10) >= today).filter((e) => !seen.has(e.title + e.start) && !!seen.add(e.title + e.start)).slice(0, 6)
        .map((e) => ({ title: e.title, date: e.start.slice(0, 10), days: Math.round((new Date(`${e.start.slice(0, 10)}T12:00:00`).getTime() - t0) / 86400_000), people: e.people }));
    }).catch(() => []) : Promise.resolve([]),
    haOk && cfg.board.weather_entity ? ha!.weather(cfg.board.weather_entity, caller).then((w) => {
      const d = w.days.find((x) => x.date === today) ?? w.days[0];
      return { condition: w.condition, temperature: w.temperature, unit: w.unit, high: d?.high ?? null, low: d?.low ?? null };
    }).catch(() => null) : Promise.resolve(null),
  ]);
  for (const e of ev.errors) errors.push(`${e.calendar}: ${e.error}`);
  return {
    start, days, week_starts: cfg.wall.week_starts, people,
    calendars: cals.map((c) => ({ entity: c.entity, name: c.name, ...(c.person ? { person: c.person } : {}), ...(c.color ? { color: c.color } : {}), can_add: c.add })),
    events: ev.events, meals, chores, countdowns, weather, can_add: cals.some((c) => c.add),
    notes: x.notes && cfg.wall.notes.enabled ? x.notes.list() : null,
    zone: { minutes: cfg.wall.zone.minutes, script: !!cfg.wall.zone.script && haOk },
    photos: { enabled: cfg.wall.photos.enabled && registry.connectors.some((c: any) => typeof c.wallPhotos === "function" && registry.allowedConnector(caller, c.id)), after_minutes: cfg.wall.photos.after_minutes, seconds: cfg.wall.photos.seconds },
    errors,
  };
}

/** Chores from ALLGlance with the viewer's own token, each matched to the people it names. */
async function choresFor(registry: Registry, caller: Caller, people: Person[]) {
  const ha = registry.ha;
  const own = ha && registry.allowedConnector(caller, ha.id) && ha.token(caller) ? await ha.choresFor(caller) : undefined;
  if (own) return own.map((c) => ({ title: c.title, people: people.filter((p) => new RegExp(`(^|[^\\p{L}])${esc(p.name)}([^\\p{L}]|$)`, "iu").test(c.title)).map((p) => p.id), done: c.done, who: c.list }));
  const set = await registry.toolsFor(caller);
  const t = set.tools.find((x) => x.name === "allglance_list_chores" && !x.write);
  if (!t) return null;
  const owner = caller.scope.kind === "person" ? caller.scope.person.allglance_owner_id || caller.scope.person.id : undefined;
  const items = toItems(await t.run(owner ? { owner_id: owner } : {}), 40);
  if (typeof items === "string") throw new Error(items);
  return items.map((i: Item) => {
    const who = i.meta || "";
    const ids = people.filter((p) => new RegExp(`(^|[^\\p{L}])(${esc(p.name)}|${esc(p.id)})([^\\p{L}]|$)`, "iu").test(who)).map((p) => p.id);
    return { title: i.title, people: ids, done: !!i.done, ...(who && !ids.length ? { who } : {}) };
  });
}
