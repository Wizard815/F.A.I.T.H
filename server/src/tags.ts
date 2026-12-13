/**
 * House tags (docs/tags.md). The same rules as Radio Tower's internal/tags
 * (Go); the cases in test/tags-cases.json are shared with it, so change both.
 *
 *   [plex] [PLEX]       an app or service (any case), or a place; only names the lists know
 *   [[Some Note]]       the same, and an unknown name is a link (wiki style)
 *   #kitchen            a place when the place list has it, else a topic
 *   {6:30pm}            an exact time; FAITH works out the date and zone
 *   at 6:30pm, 7pm, tomorrow 6pm   plain-word times, found too
 *   "dinner" 'dinner'   an event, only when its sentence also has a time
 *   @faith              asks an assistant or a person (never a time)
 *
 * Tags are read, never obeyed: a tag names a thing, it doesn't run anything.
 * Offsets are string indexes (UTF-16), not bytes as in the Go copy.
 */

export type TagKind = "app" | "link" | "place" | "topic" | "time" | "event" | "mention";
export interface Tag {
  kind: TagKind;
  /** id (plex, living-room), the event's words, or a time: RFC 3339, or YYYY-MM-DD for a day; "" when a {time} can't be read */
  value: string;
  text: string;
  name?: string;
  exact?: boolean;
  start: number;
  end: number;
}
export interface Entry { id: string; name: string; aliases?: string[] }
export interface Vocab { apps: Entry[]; places: Entry[] }

/** The house's own apps and the common services; money apps are left out on purpose. */
export const HOUSE_APPS: Entry[] = [
  { id: "argos", name: "Argos" },
  { id: "faith", name: "FAITH", aliases: ["F.A.I.T.H"] },
  { id: "titan", name: "T.I.T.A.N" },
  { id: "auto", name: "A.U.T.O" },
  { id: "overseer", name: "Overseer" },
  { id: "radio-tower", name: "Radio Tower" },
  { id: "hermes", name: "Hermes", aliases: ["hermes-agent"] },
  { id: "hermes-studio", name: "Hermes Studio", aliases: ["studio"] },
  { id: "workshop", name: "Workshop" },
  { id: "bmo", name: "B.M.O" },
  { id: "alexandria", name: "Alexandria" },
  { id: "orb", name: "Pondering Orb", aliases: ["pondering-orb"] },
  { id: "allglance", name: "ALLGlance" },
  { id: "center", name: "C.E.N.T.E.R", aliases: ["wiki"] },
  { id: "plex", name: "Plex" },
  { id: "home-assistant", name: "Home Assistant", aliases: ["ha", "hass"] },
  { id: "unraid", name: "Unraid" },
  { id: "immich", name: "Immich" },
  { id: "mattermost", name: "Mattermost" },
  { id: "forgejo", name: "Forgejo" },
  { id: "uptime-kuma", name: "Uptime Kuma", aliases: ["kuma"] },
];

/** A name as an id: lower case, words joined by "-" ("T.I.T.A.N" is titan, "Living Room" is living-room). */
export function tagId(name: string): string {
  let out = "", dash = false;
  for (const ch of name.trim().toLowerCase()) {
    if (ch === "." || ch === "'") continue;
    if (/[a-z0-9]/.test(ch) || ch.codePointAt(0)! > 127) {
      if (dash && out) out += "-";
      dash = false;
      out += ch;
    } else dash = true;
  }
  return out;
}
const key = (s: string) => tagId(s).replace(/-/g, "");

/** "Plex, Home Assistant|ha|hass, Living Room": entries by commas, aliases after "|". */
export function parseTagList(s: string | string[] | undefined): Entry[] {
  const parts = Array.isArray(s) ? s : String(s ?? "").split(",");
  const out: Entry[] = [];
  for (const part of parts) {
    const [first, ...rest] = String(part).split("|");
    const name = first.trim();
    if (!tagId(name)) continue;
    const aliases = rest.map((a) => a.trim()).filter(Boolean);
    out.push(aliases.length ? { id: tagId(name), name, aliases } : { id: tagId(name), name });
  }
  return out;
}

/** Adds lists together; a later entry with the same id adds its aliases to the first. */
export function mergeTagLists(...lists: Entry[][]): Entry[] {
  const out: Entry[] = [], at = new Map<string, number>();
  for (const l of lists) for (const e of l) {
    const i = at.get(e.id);
    if (i !== undefined) {
      const o = out[i];
      o.aliases = [...(o.aliases ?? []), ...(e.aliases ?? []), ...(e.name && e.name.toLowerCase() !== o.name.toLowerCase() ? [e.name] : [])];
      continue;
    }
    at.set(e.id, out.length);
    out.push({ ...e, aliases: [...(e.aliases ?? [])] });
  }
  return out;
}

function lookup(list: Entry[], s: string): Entry | undefined {
  const k = key(s);
  if (!k) return undefined;
  return list.find((e) => key(e.id) === k || key(e.name) === k || (e.aliases ?? []).some((a) => key(a) === k));
}

const codeRe = /`[^`\n]*`/g;
const urlRe = /\b(?:https?|ftp):\/\/\S+|\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+/gi;
const wikiRe = /\[\[([^\[\]\n|]{1,80})(?:\|[^\[\]\n]{0,80})?\]\]/dg;
/** [plex]: not [[, not a markdown link [text](url) or [text][ref]. */
const squareRe = /(?:^|[^\[\]])\[([A-Za-z][^\[\]\n]{0,59})\](?:$|[^\[\]\(])/dg;
const braceRe = /\{([^{}\n]{1,40})\}/dg;
const braceOK = /^[\w\s:.,/-]+$/;
const hashRe = /(?:^|[^\w&#/])(#([A-Za-z][\w-]{0,40}))/dg;
const mentionRe = /(?:^|[^\w@./])(@([A-Za-z][\w-]{0,40}))/dg;
const quoteRe = /(?:^|[\s(\[])(["“'‘]([^"“”'‘’\n]{1,40})["”'’])(?:$|[\s.,!?;:)\]])/dg;

const dayWords = String.raw`today|tonight|tomorrow|tmrw|(?:(?:next|this|on)\s+)?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon|tues?|wed|thu(?:rs?)?|fri|sat|sun)`;
const months = String.raw`jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?`;
const dateWords = String.raw`\d{4}-\d{2}-\d{2}|(?:${months})\.?\s+\d{1,2}(?:st|nd|rd|th)?`;
const clockAP = String.raw`\d{1,2}(?::\d{2})?\s?(?:am|pm|a\.m\.|p\.m\.)`;
const clockAny = String.raw`${clockAP}|\d{1,2}:\d{2}|noon|midnight`;
const dayAny = `${dateWords}|${dayWords}`;
/** Group 1: a time that reads as one alone ("7pm", "tomorrow 6pm"); group 2: a clock that needs "at" ("at 18:30"). */
const plainRe = new RegExp(
  String.raw`(?:^|[^\w:])(?:at\s+)?(` +
    String.raw`(?:${dayAny})\s+(?:at\s+)?(?:${clockAny})` +
    String.raw`|(?:${clockAny})\s+(?:on\s+)?(?:${dayAny})` +
    String.raw`|tonight\s+(?:at\s+)?\d{1,2}` +
    `|${clockAP}` +
    String.raw`)(?:$|[^\w:])` +
    String.raw`|(?:^|[^\w:])at\s+(\d{1,2}:\d{2}|noon|midnight)(?:$|[^\w:])`,
  "dgi",
);

const dayRe = /^(?:(next|this|on)\s+)?(today|tonight|tomorrow|tmrw|monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon|tues?|wed|thu(?:rs?)?|fri|sat|sun)\b/i;
const isoRe = /^(\d{4})-(\d{2})-(\d{2})\b/;
const monthRe = new RegExp(String.raw`^(${months})\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b`, "i");
const clockRe = /^(?:(\d{1,2})(?::(\d{2}))?\s?(am|pm|a\.m\.|p\.m\.)|(\d{1,2}):(\d{2})|(noon)|(midnight)|(\d{1,2}))(?:$|[^\w])/i;
const WEEKDAYS: Record<string, number> = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// ---- the house clock: wall time in a zone, without a library ----
function partsIn(ms: number, tz: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", weekday: "short", hourCycle: "h23" })
    .formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute, s: +p.second, wd: WEEKDAYS[String(p.weekday).toLowerCase().slice(0, 3)] };
}
const offsetAt = (ms: number, tz: string) => { const p = partsIn(ms, tz); return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - Math.floor(ms / 1000) * 1000; };
function wallToMs(y: number, m: number, d: number, h: number, mi: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, h, mi);
  const o1 = offsetAt(guess - offsetAt(guess, tz), tz);
  return guess - o1;
}
const pad = (n: number) => String(n).padStart(2, "0");
function rfc3339(ms: number, tz: string) {
  const p = partsIn(ms, tz), off = Math.round(offsetAt(ms, tz) / 60000);
  const z = off === 0 ? "Z" : `${off < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(off) / 60))}:${pad(Math.abs(off) % 60)}`;
  return `${p.y}-${pad(p.m)}-${pad(p.d)}T${pad(p.h)}:${pad(p.mi)}:${pad(p.s)}${z}`;
}
/** y-m-d after normalising (Dec 32 is Jan 1). */
function calendar(y: number, m: number, d: number) { const t = new Date(Date.UTC(y, m - 1, d)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }

export const houseZone = () => process.env.TZ || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

/**
 * Reads "6:30pm", "tomorrow 6pm", "friday at 7:30pm", "Dec 24 5pm" or "tomorrow" against the house clock.
 * RFC 3339 for a time, YYYY-MM-DD for a day alone. A clock alone is today; a weekday is the next one
 * (today counts, "next" skips today); a month and day is the next one too.
 */
export function when(input: string, now: Date = new Date(), tz: string = houseZone()): string | undefined {
  let s = input.trim().toLowerCase();
  const today = partsIn(now.getTime(), tz);
  let { y, m, d } = today;
  let haveDay = false, tonight = false, haveClock = false, hour = 0, min = 0;
  const eat = (n: number) => { s = s.slice(n).trim(); };
  const skip = (...words: string[]) => { for (const w of words) if (s.startsWith(w + " ")) eat(w.length); };
  const readDay = (): boolean => {
    let x = isoRe.exec(s);
    if (x) {
      const mm = +x[2], dd = +x[3];
      if (mm < 1 || mm > 12 || dd < 1 || dd > 31) return false;
      ({ y, m, d } = calendar(+x[1], mm, dd)); eat(x[0].length); return true;
    }
    x = monthRe.exec(s);
    if (x) {
      const mm = MONTHS.findIndex((p) => x![1].toLowerCase().startsWith(p)) + 1, dd = +x[2];
      if (dd < 1 || dd > 31) return false;
      let yy = y;
      const c = calendar(yy, mm, dd);
      if (Date.UTC(c.y, c.m - 1, c.d) < Date.UTC(y, m - 1, d)) yy++;
      ({ y, m, d } = calendar(yy, mm, dd)); eat(x[0].length); return true;
    }
    x = dayRe.exec(s);
    if (x) {
      const w = x[2].toLowerCase();
      if (w === "tonight") tonight = true;
      else if (w === "tomorrow" || w === "tmrw") ({ y, m, d } = calendar(y, m, d + 1));
      else if (w !== "today") {
        let n = (WEEKDAYS[w.slice(0, 3)] - today.wd + 7) % 7;
        if (x[1]?.toLowerCase() === "next" && n === 0) n = 7;
        ({ y, m, d } = calendar(y, m, d + n));
      }
      eat(x[0].length); return true;
    }
    return false;
  };
  const readClock = (): boolean => {
    const x = clockRe.exec(s);
    if (!x) return false;
    if (x[1]) {
      let h = +x[1]; const mi = +(x[2] ?? 0);
      if (h < 1 || h > 12 || mi > 59) return false;
      if (h === 12) h = 0;
      if (x[3].startsWith("p")) h += 12;
      hour = h; min = mi;
    } else if (x[4]) {
      const h = +x[4], mi = +x[5];
      if (h > 23 || mi > 59) return false;
      hour = h; min = mi;
    } else if (x[6]) hour = 12;
    else if (x[7]) hour = 0;
    else {
      let h = +x[8]; // a bare hour is a time only after "tonight"
      if (!tonight || h < 1 || h > 12) return false;
      if (h < 12) h += 12;
      hour = h;
    }
    haveClock = true;
    eat(x[0].replace(/[ ,.;!?)]+$/, "").length);
    return true;
  };
  skip("on", "at");
  if (readDay()) { haveDay = true; skip("at", "on"); readClock(); }
  else if (readClock()) { skip("on", "at"); if (readDay()) haveDay = true; }
  s = s.replace(/^[ .,]+|[ .,]+$/g, "");
  if (s || (!haveDay && !haveClock)) return undefined;
  if (!haveClock) return `${y}-${pad(m)}-${pad(d)}`;
  return rfc3339(wallToMs(y, m, d, hour, min, tz), tz);
}

function* matches(re: RegExp, s: string) {
  re.lastIndex = 0;
  for (let x = re.exec(s); x; x = re.exec(s)) {
    yield x as RegExpExecArray & { indices: [number, number][] };
    if (x[0] === "") re.lastIndex++;
  }
}

/** A sentence ends at a new line, ! or ?, or a full stop followed by a space and a capital. */
function sentence(s: string, i: number): [number, number] {
  const end = (j: number) => {
    const c = s[j];
    if (c === "\n" || c === "!" || c === "?") return true;
    if (c !== ".") return false;
    let k = j + 1;
    if (k < s.length && s[k] !== " ") return false;
    while (k < s.length && s[k] === " ") k++;
    return k < s.length && s[k] >= "A" && s[k] <= "Z";
  };
  let a = 0, b = s.length;
  for (let j = i - 1; j >= 0; j--) if (end(j)) { a = j + 1; break; }
  for (let j = i; j < s.length; j++) if (end(j)) { b = j; break; }
  return [a, b];
}

/** The tags in a text, in the order they appear. `now` and `tz` are the house clock. */
export function findTags(text: string, vocab: Vocab, now: Date = new Date(), tz: string = houseZone()): Tag[] {
  let work = text;
  const blank = (a: number, b: number) => { work = work.slice(0, a) + work.slice(a, b).replace(/[^\n]/g, " ") + work.slice(b); };
  for (const re of [codeRe, urlRe]) for (const x of [...work.matchAll(re)]) blank(x.index!, x.index! + x[0].length);
  const out: Tag[] = [];
  const add = (t: Omit<Tag, "text">) => { out.push({ ...t, text: text.slice(t.start, t.end) } as Tag); blank(t.start, t.end); };
  for (const x of [...matches(wikiRe, work)]) {
    const name = text.slice(...x.indices[1]).trim();
    const [start, end] = x.indices[0];
    const app = lookup(vocab.apps, name), place = app ? undefined : lookup(vocab.places, name);
    const t: Omit<Tag, "text"> = app ? { kind: "app", value: app.id, name: app.name, start, end } : place ? { kind: "place", value: place.id, name: place.name, start, end } : { kind: "link", value: tagId(name), start, end };
    if (t.value) add(t);
  }
  // [plex]: single brackets are common in plain writing ([sic], [INFO], [x]), so only names the lists know are tags.
  for (const x of [...matches(squareRe, work)]) {
    const name = text.slice(...x.indices[1]).trim(), start = x.indices[1][0] - 1, end = x.indices[1][1] + 1;
    const app = lookup(vocab.apps, name), place = app ? undefined : lookup(vocab.places, name);
    if (app) add({ kind: "app", value: app.id, name: app.name, start, end });
    else if (place) add({ kind: "place", value: place.id, name: place.name, start, end });
  }
  for (const x of [...matches(braceRe, work)]) {
    const inner = text.slice(...x.indices[1]);
    if (!braceOK.test(inner) || !/[A-Za-z0-9]/.test(inner)) continue;
    add({ kind: "time", value: when(inner, now, tz) ?? "", exact: true, start: x.indices[0][0], end: x.indices[0][1] });
  }
  for (const x of [...matches(hashRe, work)]) {
    const name = text.slice(...x.indices[2]), [start, end] = x.indices[1];
    const place = lookup(vocab.places, name);
    add(place ? { kind: "place", value: place.id, name: place.name, start, end } : { kind: "topic", value: tagId(name), start, end });
  }
  for (const x of [...matches(mentionRe, work)]) add({ kind: "mention", value: text.slice(...x.indices[2]).toLowerCase(), start: x.indices[1][0], end: x.indices[1][1] });
  for (const x of [...matches(plainRe, work)]) {
    const [start, end] = x.indices[1] ?? x.indices[2];
    const v = when(text.slice(start, end), now, tz);
    if (v) add({ kind: "time", value: v, start, end });
  }
  const times = out.filter((t) => t.kind === "time");
  if (times.length) for (const x of [...matches(quoteRe, work)]) {
    const raw = text.slice(...x.indices[2]), words = raw.trim();
    if (!words || words !== raw) continue;
    const [start, end] = x.indices[1], [a, b] = sentence(text, start);
    if (times.some((t) => t.start >= a && t.end <= b)) out.push({ kind: "event", value: words.toLowerCase(), text: text.slice(start, end), start, end });
  }
  return out.sort((p, q) => p.start - q.start);
}

/** The tags as one line a model can read next to the text, with the times worked out. "" when there are none. */
export function tagNote(ts: Tag[]): string {
  const bits = ts.map((t) => {
    if (t.kind === "time") return `time ${t.text} = ${t.value || "not a time I can read"}${t.exact ? ", marked exact" : ""}`;
    if (t.kind === "event") return `event ${JSON.stringify(t.value)}`;
    if (t.kind === "mention") return `asks @${t.value}`;
    return `${t.kind} ${t.value}${t.name && t.name !== t.value ? ` (${t.name})` : ""}`;
  });
  return bits.length ? `Tags: ${bits.join("; ")}` : "";
}

/** Whether ts has a tag of this kind and value (any case; "T.I.T.A.N" finds titan). */
export function hasTag(ts: Tag[], kind: TagKind, value: string) {
  return ts.some((t) => t.kind === kind && (t.value === value || (key(value) !== "" && key(t.value) === key(value))));
}
