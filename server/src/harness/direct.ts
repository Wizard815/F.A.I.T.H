/** The tablets' everyday look-ups, answered from the data without a model: what's on the grocery
 *  list, the weather now, what's on a day, when something is. A small model got these wrong about
 *  one time in three (an empty list that wasn't, the wrong weekday), and the big one takes ten
 *  seconds or more. Only plain questions match; anything with more to it goes to a model. */

export type Direct =
  | { kind: "groceries"; tool: "shopping_list"; args: Record<string, unknown> }
  | { kind: "weather"; tool: "board_weather"; args: Record<string, unknown> }
  | { kind: "days"; tool: "calendar_events"; args: { start: string; days: number }; label: string; calendar?: string }
  | { kind: "when"; tool: "calendar_events"; args: { start: string; days: number }; words: string[] };

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const HOLIDAYS: [RegExp, number, number][] = [
  [/^christmas eve$/, 12, 24], [/^christmas(?: day)?$/, 12, 25], [/^new year'?s eve$/, 12, 31], [/^new year'?s(?: day)?$/, 1, 1],
  [/^valentine'?s(?: day)?$/, 2, 14], [/^halloween$/, 10, 31],
];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const plus = (day: string, n: number) => { const d = new Date(`${day}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();
/** "Wednesday, December 23", with today and tomorrow said as such. */
export function sayDay(day: string, today: string) {
  const d = new Date(`${day}T00:00:00Z`), full = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(d);
  return day === today ? `today, ${full}` : day === plus(today, 1) ? `tomorrow, ${full}` : full;
}

/** The days a phrase means: "today", "friday", "this week", "christmas", "december 28". */
function span(phrase: string, today: string): { start: string; days: number; label: string } | undefined {
  const p = phrase.trim().replace(/^(?:on|for|over|during)\s+/, "").replace(/^the\s+/, "");
  const one = (start: string) => ({ start, days: 1, label: sayDay(start, today) });
  if (!p || p === "today" || p === "tonight") return one(today);
  if (p === "tomorrow") return one(plus(today, 1));
  if (p === "this week") return { start: today, days: 7, label: "in the next 7 days" };
  const next = p.match(/^next (\d{1,2}|two|three|four|few) (days|weeks)$/);
  if (next) {
    const n = ({ two: 2, three: 3, four: 4, few: 3 } as Record<string, number>)[next[1]] ?? Number(next[1]), days = next[2] === "weeks" ? n * 7 : n;
    return days >= 1 && days <= 42 ? { start: today, days, label: `in the next ${days} days` } : undefined;
  }
  if (p === "next week") return { start: plus(today, ((8 - weekday(today)) % 7) || 7), days: 7, label: "next week" };   // from Monday
  if (p === "weekend" || p === "this weekend") {
    const w = weekday(today);
    return w === 0 ? one(today) : { start: plus(today, 6 - w), days: 2, label: "this weekend" };
  }
  const wd = DAYS.indexOf(p.replace(/^this /, ""));
  if (wd >= 0) return one(plus(today, (wd - weekday(today) + 7) % 7));
  let md: [number, number] | undefined = HOLIDAYS.filter(([r]) => r.test(p)).map(([, m, d]): [number, number] => [m, d])[0];
  const named = p.match(/^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?$/);
  if (!md && named) { const m = MONTHS.findIndex((x) => x === named[1] || (named[1].length === 3 && x.startsWith(named[1]))); if (m >= 0) md = [m + 1, Number(named[2])]; }
  if (!md) return undefined;
  for (const y of [Number(today.slice(0, 4)), Number(today.slice(0, 4)) + 1]) {
    const day = `${y}-${String(md[0]).padStart(2, "0")}-${String(md[1]).padStart(2, "0")}`, d = new Date(`${day}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || iso(d) !== day) return undefined;
    if (day >= today) return one(day);
  }
  return undefined;
}

const SMALL = new Set("the a an our my next is day days it on in for of to event s".split(" "));
const stem = (w: string) => w.replace(/(?:ing|es|s)$/, "");
const wordsOf = (t: string) => t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/'s\b/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(stem);

/** What a plain question asks for, or undefined when a model should answer it. `today` is YYYY-MM-DD at home. */
export function directAsk(text: string, today: string): Direct | undefined {
  const q = text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim()
    .replace(/^(?:hey|ok|okay|hi) \w+[,.!]? /, "").replace(/^(?:so|um|and|please),? /, "").replace(/[?.!]+$/, "").replace(/,? please$/, "").trim();
  if (q.length > 90) return undefined;
  if (/^(?:what(?:'s| is| do we have| do we need)|show me|read(?: me)?|tell me(?: what's| what is)?)(?: on| in)? (?:the |our )?(?:grocery|groceries|shopping)(?: list)?(?: right now)?$/.test(q)
    || /^what (?:groceries do we need|do we need (?:from|at) the store)$/.test(q)) return { kind: "groceries", tool: "shopping_list", args: {} };
  if (/^(?:what(?:'s| is) the (?:temperature|temp|weather)(?: like)?|what temp(?:erature)? is it|how (?:cold|hot|warm) is it|how(?:'s| is) the weather)(?: outside| outdoors| out| out there)?(?: right now| now| today)?$/.test(q)
    // "What's the temperature" alone may mean the thermostat.
    && (/outside|outdoors|out\b/.test(q) || /weather/.test(q))) return { kind: "weather", tool: "board_weather", args: {} };
  const cal = q.match(/^(?:what(?:'s| is)|show me|read me|tell me what's) (?:on|in) (?:the |our )?(?:([a-z]+) )?calendar(?: (.+))?$/);
  if (cal && cal[1] !== "my") { const s = span(cal[2] ?? "this week", today); return s && { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label, ...(cal[1] ? { calendar: cal[1] } : {}) }; }
  const on = q.match(/^(?:what(?:'s| is) (?:happening|going on|planned)|what do we have(?: going on| planned)?|do we have anything(?: going on| planned)?) (.+)$/);
  if (on) { const s = span(on[1], today); return s && { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label }; }
  const when = q.match(/^(?:when(?:'s| is)|what day is) (.+)$/);
  if (when && !/\b(?:dinner|lunch|breakfast|home|best|good|due|over|open|close|you|i|he|she|they|and|or|after|before|if)\b/.test(when[1])) {
    const words = wordsOf(when[1]).filter((w) => !SMALL.has(w));
    if (words.length && words.length <= 4) return { kind: "when", tool: "calendar_events", args: { start: today, days: 42 }, words };
  }
  return undefined;
}

const join = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
type Ev = { title: string; start: string; all_day: boolean; calendar: string };
const at = (e: Ev) => {
  if (e.all_day) return "";
  const m = e.start.match(/T(\d{2}):(\d{2})/);
  if (!m) return "";
  const h = Number(m[1]);
  return ` at ${h % 12 || 12}${m[2] === "00" ? "" : ":" + m[2]} ${h < 12 ? "AM" : "PM"}`;
};

/** The answer in words, or undefined when the data doesn't settle it (a model answers then). */
export function directSay(a: Direct, out: any, today: string): string | undefined {
  if (!out || typeof out !== "object" || out.error || (Array.isArray(out.errors) && out.errors.length)) return undefined;
  if (a.kind === "groceries") {
    if (!Array.isArray(out.items)) return undefined;
    const items = out.items.map((i: any) => String(i.item)), max = 15;
    return !items.length ? "The grocery list is empty." : items.length > max ? `There are ${items.length} things on the grocery list: ${items.slice(0, max).join(", ")}, and ${items.length - max} more.` : `On the grocery list: ${join(items)}.`;
  }
  if (a.kind === "weather") {
    if (typeof out.temperature !== "number") return undefined;
    const d = (out.days ?? []).find((x: any) => x.date === today), hilo = [typeof d?.high === "number" && `a high of ${d.high}`, typeof d?.low === "number" && `a low of ${d.low}`].filter(Boolean) as string[];
    return `It's ${out.temperature}${out.unit || " degrees"} outside${out.condition ? ` and ${String(out.condition).replace(/^partlycloudy$/, "partly cloudy")}` : ""}${hilo.length ? `, with ${join(hilo)} today` : ""}.`;
  }
  if (!Array.isArray(out.events)) return undefined;
  let events: Ev[] = out.events;
  if (a.kind === "when") {
    const hits = events.filter((e) => { const t = new Set(wordsOf(e.title)); return a.words.every((w) => t.has(w)); }).sort((x, y) => x.start.localeCompare(y.start));
    const first = [...new Map([...hits].reverse().map((e) => [e.title.trim().toLowerCase(), e])).values()].sort((x, y) => x.start.localeCompare(y.start));
    if (!first.length || first.length > 3) return undefined;
    // An event that began before today (a trip already under way) isn't a "when" this can word well.
    if (first.some((e) => e.start.slice(0, 10) < today)) return undefined;
    return first.map((e) => `${e.title} is ${sayDay(e.start.slice(0, 10), today)}${at(e)}.`).join(" ");
  }
  if (a.calendar) {
    // "The family calendar" is one calendar when this view has one by that name; else a model sorts it out.
    const has = events.filter((e) => e.calendar.toLowerCase().includes(a.calendar!));
    if (!has.length) return undefined;
    events = has;
  }
  const one = a.args.days === 1;
  if (!events.length) return `Nothing's on the calendar ${one && !/^to/.test(a.label) ? "on " : ""}${a.label}.`;
  const by = new Map<string, string[]>();
  for (const e of [...events].sort((x, y) => x.start.localeCompare(y.start))) {
    const day = e.start.slice(0, 10) < a.args.start ? a.args.start : e.start.slice(0, 10);
    by.set(day, [...(by.get(day) ?? []), `${e.title}${at(e)}`]);
  }
  if (events.length > 20) return undefined;
  return [...by].map(([d, t]) => `${cap(sayDay(d, today))}: ${join(t)}.`).join(" ");
}
