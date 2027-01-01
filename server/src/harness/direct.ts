/** The tablets' everyday look-ups, answered from the data without a model: what's on the grocery
 *  list, the weather now, what's on a day, when something is. A small model got these wrong about
 *  one time in three (an empty list that wasn't, the wrong weekday), and the big one takes ten
 *  seconds or more. Only plain questions match; anything with more to it goes to a model. */

export type Direct =
  | { kind: "groceries"; tool: "shopping_list"; args: Record<string, unknown>; name?: string; count?: boolean }
  | { kind: "tasks"; tool: "task_list"; args: Record<string, unknown>; name?: string }
  | { kind: "next"; tool: "calendar_events"; args: { start: string; days: number } }
  | { kind: "item"; tool: "shopping_list"; args: Record<string, unknown>; words: string[]; said: string }
  | { kind: "weather"; tool: "board_weather"; args: Record<string, unknown>; day?: string; about?: "rain" | "coat"; asked?: "rain" | "snow" }
  | { kind: "days"; tool: "calendar_events"; args: { start: string; days: number }; label: string; calendar?: string }
  | { kind: "when"; tool: "calendar_events"; args: { start: string; days: number }; words: string[]; said?: string };

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const HOLIDAYS: [RegExp, number, number][] = [
  [/^christmas eve$/, 12, 24], [/^christmas(?: day)?$/, 12, 25], [/^new year'?s eve$/, 12, 31], [/^new year'?s(?: day)?$/, 1, 1],
  [/^(?:the )?(?:fourth of july|4th of july|independence day)$/, 7, 4], [/^valentine'?s(?: day)?$/, 2, 14], [/^halloween$/, 10, 31],
];
/** The fixed holidays by date, to put next to their day ("Friday 2026-12-25 (Christmas Day)"). */
export const HOLIDAY: Record<string, string> = { "12-24": "Christmas Eve", "12-25": "Christmas Day", "12-31": "New Year's Eve", "01-01": "New Year's Day", "07-04": "Independence Day", "02-14": "Valentine's Day", "10-31": "Halloween" };
const iso = (d: Date) => d.toISOString().slice(0, 10);
const plus = (day: string, n: number) => { const d = new Date(`${day}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
/** ", in 6 days": a small model counted these wrong (live 2026-12-24). Nothing for today and tomorrow. */
export const daysAway = (day: string, today: string) => Math.round((Date.parse(`${day}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000);
const away = (day: string, today: string) => { const n = daysAway(day, today); return n >= 2 ? `, in ${n} days` : ""; };
const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();
/** "Wednesday, December 23", with today and tomorrow said as such. */
export function sayDay(day: string, today: string) {
  const d = new Date(`${day}T00:00:00Z`), full = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(d);
  return day === today ? `today, ${full}` : day === plus(today, 1) ? `tomorrow, ${full}` : full;
}

/** The days a phrase means: "today", "friday", "this week", "christmas", "december 28". */
function span(phrase: string, today: string): { start: string; days: number; label: string } | undefined {
  const p = phrase.trim().replace(/^(?:on|for|over|during|at|by)\s+/, "").replace(/^the\s+/, "").replace(/^(?:this )?coming\s+(?=week$)/, "this ").replace(/^(?:this )?coming\s+/, "").replace(/\s+(?:morning|afternoon|evening|night)$/, "");
  const one = (start: string) => ({ start, days: 1, label: sayDay(start, today) });
  if (p === "day after tomorrow") return one(plus(today, 2));
  // "The day after Christmas", "the day before the 28th", "a week from Wednesday".
  const off = p.match(/^(?:day (after|before)|(?:a |one |1 )?(week) (?:from|after)|(?:two|2) (weeks) (?:from|after)) (.+)$/);
  if (off) {
    const base = span(off[4], today);
    if (!base || base.days !== 1) return undefined;
    const day = plus(base.start, off[1] === "after" ? 1 : off[1] === "before" ? -1 : off[2] ? 7 : 14);
    return day >= today ? one(day) : undefined;
  }
  const nth = p.match(/^(\d{1,2})(?:st|nd|rd|th)$/);
  if (nth) {   // "the 28th": this month's, or next month's when it has passed
    const d = Number(nth[1]);
    for (let i = 0; i < 3; i++) {
      const m = new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 + i, d)), day = iso(m);
      if (m.getUTCDate() === d && day >= today) return one(day);
    }
    return undefined;
  }
  if (!p || p === "today" || p === "tonight" || p === "now") return one(today);
  if (p === "tomorrow") return one(plus(today, 1));
  if (p === "this week" || p === "week") return { start: today, days: 7, label: "in the next 7 days" };
  const next = p.match(/^next (\d{1,2}|two|three|four|few) (days|weeks)$/);
  if (next) {
    const n = ({ two: 2, three: 3, four: 4, few: 3 } as Record<string, number>)[next[1]] ?? Number(next[1]), days = next[2] === "weeks" ? n * 7 : n;
    return days >= 1 && days <= 42 ? { start: today, days, label: `in the next ${days} days` } : undefined;
  }
  if (/^(?:end of (?:the|this) month|rest of the month)$/.test(p)) {
    const last = iso(new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 0))), from = p.startsWith("rest") || plus(last, -6) < today ? today : plus(last, -6);
    return { start: from, days: Math.round((Date.parse(last) - Date.parse(from)) / 86400_000) + 1, label: `by ${sayDay(last, today)}` };
  }
  if (p === "next week") return { start: plus(today, ((8 - weekday(today)) % 7) || 7), days: 7, label: "next week" };   // from Monday
  if (p === "weekend" || p === "this weekend") {
    const w = weekday(today);
    return w === 0 ? one(today) : { start: plus(today, 6 - w), days: 2, label: "this weekend" };
  }
  // "Next Monday" said on a Tuesday can only be the coming one. "Next Friday" then could be either: a model asks.
  const nextDay = DAYS.indexOf(p.match(/^next (\w+)$/)?.[1] ?? "");
  if (nextDay >= 0) return (nextDay + 6) % 7 <= (weekday(today) + 6) % 7 ? one(plus(today, ((nextDay - weekday(today) + 7) % 7) || 7)) : undefined;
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

const DAY_WORDS = `(?:${DAYS.join("|")}|christmas(?: eve| day)?|new year'?s(?: eve| day)?|halloween|valentine'?s(?: day)?|the \\d{1,2}(?:st|nd|rd|th)|(?:${MONTHS.map((m) => `${m}|${m.slice(0, 3)}`).join("|")}) \\d{1,2}(?:st|nd|rd|th)?)`;
const PHRASE = new RegExp(`\\b(?:the day after tomorrow|(?:(?:the )?day (?:after|before)|(?:a|one|two|2) weeks? (?:from|after)) (?:tomorrow|today|${DAY_WORDS})|tomorrow|this weekend|${DAY_WORDS})\\b`, "gi");
/** The dates behind a question's words, worked out here because models get them wrong:
 *  "the day after Christmas = Saturday, December 26 (2026-12-26)". Undefined when it names none. */
export function dateNote(text: string, today: string): string | undefined {
  const notes = new Map<string, string>();
  for (const [m] of text.replace(/[\u2018\u2019]/g, "'").matchAll(PHRASE)) {
    const s = span(m.toLowerCase(), today);
    // The day count too: a model counts these wrong ("45 days" to March 15, it was 74).
    if (s) notes.set(m.toLowerCase(), `${m} = ${s.days === 1 ? `${sayDay(s.start, today)} (${s.start}${away(s.start, today)})` : `${sayDay(s.start, today)} (${s.start}) for ${s.days} days`}`);
  }
  return notes.size ? `[${[...notes.values()].slice(0, 4).join("; ")}.]` : undefined;
}

/** A few words that trail off ("And wonder that...") and ask for nothing: room talk after a false wake, or someone cut
 *  short. The small model answered that one with a made-up day for Christmas (2026-12-24). */
export function trailedOff(text: string, today: string): boolean {
  const q = text.trim().replace(/["'”’]+$/, "");
  if (!/(?:\.{2,}|…)$/.test(q)) return false;
  const words = q.toLowerCase().match(/[\p{L}\p{N}'’]+/gu) ?? [];
  if (!words.length || words.length > 5 || dateNote(text, today)) return false;
  return !words.some((w) => /^(?:who|what|when|where|why|how|which|is|are|do|does|did|can|could|will|would|should|yes|yeah|yep|no|nope|ok|okay|sure|please|stop|wait|cancel|never|nevermind|help|add|put|remind|remember|delete|remove|turn|set|start|play|pause|call|text|send|tell|show|read|check|open|close|lock|dim|make|find|good|hi|hello|hey|thanks|thank|weather|time|today|tonight|lights?|list)(?:['’]\w+)?$/.test(w));
}

/** The look-up a question was, even if a model answered it, so a follow-up ("and the day after?") has a day to go from. */
export function askedBefore(text: string, today: string): Direct | undefined {
  const ask = directAsk(text, today);
  if (ask) return ask;
  const all = [...text.replace(/[\u2018\u2019]/g, "'").matchAll(PHRASE)].map(([m]) => span(m.toLowerCase(), today)).filter((s) => !!s);
  const s = all.length === 1 ? all[0] : undefined;   // two days named: which one the follow-up means isn't clear
  if (!s) return undefined;
  return /\b(?:weather|rain|snow|forecast|cold|hot|warm)\b/i.test(text) ? (s.days === 1 ? { kind: "weather", tool: "board_weather", args: {}, day: s.start } : undefined)
    : { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label };
}

/** Asking to see money: accounts, spending, subscriptions, bills. Not "add pay the bills to the list". */
export const asksMoney = (text: string) => /\b(?:subscriptions?|money tab|bank (?:account|balance)|account balances?|budgets?|transactions?|coinpile|firefly|credit card|(?:how much|what) (?:money|did (?:we|i) spend|have (?:we|i) spent|do (?:we|i) owe)|bills? (?:are |is )?(?:due|upcoming|coming)|(?:upcoming|unpaid) bills)\b/i.test(text)
  && !/^\W*(?:please )?(?:add|put|remind|remember|note|create|schedule|cancel)\b/i.test(text);

const SMALL = new Set("the a an our my next is day days it on in for of to event s".split(" "));
const stem = (w: string) => w.replace(/(?:ing|es|s)$/, "");
const wordsOf = (t: string) => t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/'s\b/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(stem);

/** What a plain question asks for, or undefined when a model should answer it. `today` is YYYY-MM-DD at home.
 *  `last`: the look-up just before it in this chat, for "and the day after?" and "what about Friday?". */
const TASKS = "(?:tasks?|to-? ?dos?|chores?)";
const FOR = "(?: for (?:the |our )?([a-z]+))?";
const FOR_NOBODY = new Set(["today", "now", "us", "me", "everyone", "everybody", "tonight"]);
export function directAsk(text: string, today: string, last?: Direct): Direct | undefined {
  const q = text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim()
    .replace(/^(?:hey|ok|okay|hi) \w+[,.!]? /, "").replace(/^(?:so|um|please),? /, "").replace(/[?.!]+$/, "").replace(/,? please$/, "").trim();
  if (q.length > 90) return undefined;
  if (/^(?:what(?:'s| is| do we have| do we need)|show(?: me)?|check(?: me)?|read(?: me)?|tell me(?: what's| what is)?|(?:is there |do we have )?anything)(?: on| in)? (?:the |our )?(?:grocery|groceries|shopping)(?: list)?(?: right now)?$/.test(q)
    || /^what (?:groceries do we need|do we need (?:to (?:buy|get)|(?:from|at) the (?:grocery )?store)|are we out of|should (?:i|we) (?:buy|get|pick up) (?:from|at) the (?:grocery )?store)$/.test(q)
    || /^(?:do (?:we|i|you) need |is there |are we out of |need )?(?:anything|any groceries|something)(?: we need)?(?: to (?:buy|get))?(?: (?:from|at) the (?:grocery )?store| on the (?:grocery|shopping) list)$/.test(q)
    || /^(?:do we need (?:any )?groceries|are we out of anything)$/.test(q)
    // "What do I need to grab at the store?", "what should I pick up on the way home?"
    || /^what (?:do|should|can) (?:i|we) (?:need to )?(?:grab|get|pick up|buy)(?: (?:at|from) the (?:grocery )?store| on (?:the|my|our) way home| (?:on the way )?(?:home|back))$/.test(q)) return { kind: "groceries", tool: "shopping_list", args: {} };
  if (/^how (?:many|much) (?:things|items|stuff)? ?(?:is|are|do we have) (?:there )?on (?:the |our )?(?:grocery |shopping )?list$/.test(q)) return { kind: "groceries", tool: "shopping_list", args: {}, count: true };
  // A list by its name: "what is in the family groceries?". The tool decides whether this screen may see it.
  const named = q.match(/^(?:what(?:'s| is| do we have)|show(?: me)?|check(?: me)?|read(?: me)?|tell me what's|(?:is there |do we have )?anything)(?: on| in)? (?:the |our )?([a-z]+)(?:'s)? (?:grocery|groceries|shopping)(?: list)?(?: right now)?$/);
  if (named && !SMALL.has(named[1])) return { kind: "groceries", tool: "shopping_list", args: { list: named[1] }, name: named[1] };
  // The task list, this screen's own or one by its name. "My to-do list" is somebody's own: a model asks whose.
  const task = q.match(new RegExp(`^(?:what(?:'s| is| are| do we have)|show(?: me)?|check(?: me)?|read(?: me)?|tell me(?: what's| what is)?|(?:is there |are there |do we have )?any(?:thing)?)(?: left)?(?: on| in)? (?:(?:the|our) )?(?:([a-z]+)(?:'s)? )?(${TASKS})(?: list)?(?: (?:left(?: today)?|today|right now|(?:left )?to do|(?:do we|are|we) (?:have )?(?:left|(?:left )?to do)))?${FOR}$`))
    ?? q.match(new RegExp(`^(?:what|which|how many) ()(${TASKS}) (?:are (?:there|left)|do we have|are (?:there|still) (?:left|to do)|are still left|do we (?:still )?(?:have|need) (?:left|to do)|are on the list|need(?:s)? (?:doing|to be done))(?: left| to do| today)?${FOR}$`));
  // "What chores are left for the family?": the same as "the family chores". "For today" or "for us" names no list.
  if (task?.[3] === "tomorrow") return undefined;
  const whose = task && (task[1] || (task[3] && !FOR_NOBODY.has(task[3]) ? task[3] : ""));
  if (task && whose !== "my" && !(task[3] && task[1]) && !(whose && SMALL.has(whose))) return { kind: "tasks", tool: "task_list", args: whose || /^chore/.test(task[2]) ? { list: `${whose ? `${whose} ` : ""}${task[2]}` } : {}, ...(whose ? { name: whose } : {}) };
  const item = q.match(/^(?:is|are|do we have) (?:there )?(?:any )?(.+?) (?:already )?on (?:the|our) (?:grocery |shopping )?list$/) ?? q.match(/^do we need (?:any |more |any more )?(?!to\b|an? )(.+)$/);
  if (item && !/\b(?:and|or|anything|something|on|for|to|at)\b/.test(item[1])) {
    const words = wordsOf(item[1]).filter((w) => !SMALL.has(w));
    if (words.length && words.length <= 3) return { kind: "item", tool: "shopping_list", args: {}, words, said: item[1] };
  }
  // The weather on a day, rain, and whether to take a coat.
  const wx = (phrase: string | undefined, about?: "rain" | "coat"): Direct | undefined => {
    const s = span(phrase ?? "today", today);
    return s?.days === 1 ? { kind: "weather", tool: "board_weather", args: {}, day: s.start, ...(about ? { about } : {}) } : undefined;
  };
  const rain = q.match(/^(?:is it (?:going to|gonna|supposed to)|will it) (?:rain|snow)(?: (.+))?$/) ?? q.match(/^(?:do (?:i|we) need|should (?:i|we) (?:take|bring|grab)) an? umbrella(?: (.+))?$/);
  if (rain) { const w = wx(rain[1], "rain"); return w && { ...w, asked: /snow/.test(q) ? "snow" : /rain|umbrella/.test(q) ? "rain" : undefined } as Direct; }
  const coat = q.match(/^(?:do (?:i|we) need|should (?:i|we) (?:take|bring|wear|grab)) a (?:jacket|coat|sweater)(?: (.+))?$/);
  if (coat) return wx(coat[1]?.replace(/^(?:outside|out)\s*/, ""), "coat");
  const fore = q.match(/^(?:what(?:'s| is| will)|how(?:'s| is))(?: (?:it )?(?:going to|gonna) be)? the (?:weather|forecast)(?: (?:going to |gonna )?be)?(?: like| look(?:ing)? like)? (.+)$/);
  const poss = q.match(/^(?:what(?:'s| is)|how(?:'s| is)) (.+?)'s (?:weather|forecast)(?: (?:going to |gonna )?(?:be |look(?:ing)? )?(?:like)?)?$/) ?? q.match(/^how (?:cold|hot|warm) (?:(?:is it (?:going to|gonna)|will it) (?:be|get)) (.+)$/);
  if (poss && !/^(?:outside|out|right now|now|today|outdoors)/.test(poss[1])) return wx(poss[1]);
  if (fore && !/^(?:outside|out|right now|now|today|outdoors)/.test(fore[1])) return wx(fore[1]);
  if (/^(?:what(?:'s| is) the (?:temperature|temp|weather)(?: like)?|what temp(?:erature)? is it|how (?:cold|hot|warm)(?: is it)?|how(?:'s| is) the weather)(?: outside| outdoors| out| out there)?(?: right now| now| today)?$/.test(q)
    // "What's the temperature" alone may mean the thermostat.
    && (/outside|outdoors|out\b|^how (?:cold|hot|warm) is it/.test(q) || /weather/.test(q))) return { kind: "weather", tool: "board_weather", args: {} };
  // "What's next on the calendar?": the one thing.
  if (/^what(?:'s| is| do we have)(?: (?:up|coming up))? next(?: up)?(?: (?:on|in) (?:the|our) (?:calendar|schedule)| for us)?$/.test(q)) return { kind: "next", tool: "calendar_events", args: { start: today, days: 42 } };
  const cal = q.match(/^(?:what(?:'s| is)(?: (?:happening|going on|coming up|planned))?|what do (?:we|i) have(?: coming up| planned)?|show(?: me)?|check(?: me)?|read(?: me)?|tell me what's|(?:is there |do we have )?anything(?: coming up)?)(?: on| in)? (?:the |our )?(?:([a-z]+) )?(?:calendar|schedule|agenda)(?: (.+))?$/);
  if (cal && cal[1] !== "my") { const s = span(cal[2] ?? "this week", today); return s && { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label, ...(cal[1] ? { calendar: cal[1] } : {}) }; }
  const up = q.match(/^(?:what(?:'s| is)|what do (?:we|i) have|(?:is there |do we have )?anything) coming up(?: (.+))?$/), soon = up && (!up[1] || !/^after /.test(up[1])) && span(up[1] ?? "this week", today);
  if (soon) return { kind: "days", tool: "calendar_events", args: { start: soon.start, days: soon.days }, label: soon.label };
  // "What's coming up after Christmas?": the week from the day after it.
  const after = q.match(/^(?:what(?:'s| is)|(?:do we have |is there )?anything) (?:coming up |happening |going on |planned |on )?after (.+)$/), base = after && span(after[1], today);
  if (base?.days === 1) return { kind: "days", tool: "calendar_events", args: { start: plus(base.start, 1), days: 7 }, label: `in the week after ${sayDay(base.start, today)}` };
  const looks = q.match(/^what does (.+?) look like(?: for us)?$/), ahead = looks && span(looks[1], today);
  if (ahead) return { kind: "days", tool: "calendar_events", args: { start: ahead.start, days: ahead.days }, label: ahead.label };
  const on = q.match(/^(?:what(?:'s| is) (?:happening|going on|planned|on)|what do (?:we|i) have(?: going on| planned)?|what are we doing|(?:do we have |is there |is |have we got |are we doing )?anything(?: happening| going on| planned| on the calendar| scheduled)?|are we (?:busy|free)|do we have plans|any plans) (.+)$/);
  if (on) { const s = span(on[1], today); return s && { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label }; }
  // "And the day after?", "what about Friday?": the look-up before, for another day.
  const more = q.match(/^(?:and|what about|how about|and what about) (.+)$/);
  if (more && last && (last.kind === "days" || last.kind === "weather")) {
    const from = last.kind === "days" ? plus(last.args.start, last.args.days - 1) : last.day ?? today;
    const s = /^(?:the )?(?:day after|next day)(?: that)?$/.test(more[1]) ? { start: plus(from, 1), days: 1, label: sayDay(plus(from, 1), today) } : span(more[1], today);
    if (!s) return undefined;
    return last.kind === "weather" ? (s.days === 1 ? { ...last, day: s.start } : undefined) : { ...last, args: { start: s.start, days: s.days }, label: s.label };
  }
  // "What about this coming week?" out of the blue: several days can only be the calendar.
  if (more && !last) { const s = span(more[1], today); if (s && s.days > 1) return { kind: "days", tool: "calendar_events", args: { start: s.start, days: s.days }, label: s.label }; }
  const when = q.replace(/ (?:again|exactly|this year)$/, "").match(/^(?:when(?:'s| is)|what day is) (.+)$/)
    ?? (/\b(?:trash|garbage|recycling|bins?)\b/.test(q) ? q.match(/^(?:when|what day) (?:does|do|is|should) (?:we |i |the )?(?:(?:take|put|roll) (?:out )?(?:the )?)?((?:trash|garbage|recycling|bins?)(?: cans?)?)(?: (?:go|get|be) .*| out| come| picked up| day)?$/) : null);
  if (when && !/\b(?:dinner|lunch|breakfast|home|best|good|due|over|open|close|you|i|he|she|they|and|or|after|before|if)\b/.test(when[1])) {
    const words = wordsOf(when[1]).filter((w) => !SMALL.has(w));
    if (words.length && words.length <= 4) return { kind: "when", tool: "calendar_events", args: { start: today, days: 42 }, words, said: when[1] };
  }
  return undefined;
}

/** The one day an answer was about, so "and the day after?" goes from there ("When is the dentist?" -> that day). */
export function settledOn(a: Direct, out: any, today: string): Direct {
  if (a.kind !== "when") return a;
  const days = new Set((out?.events ?? []).filter((e: any) => { const t = new Set(wordsOf(String(e.title))); return a.words.every((w) => t.has(w)); }).map((e: any) => String(e.start).slice(0, 10)));
  const day = [...days].sort()[0] as string | undefined;   // the next one, which is what the answer said
  return day ? { kind: "days", tool: "calendar_events", args: { start: day, days: 1 }, label: sayDay(day, today) } : a;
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

/** Putting things on the grocery list or taking them off, in so many words. `whole` is what was named as one
 *  thing ("mac and cheese"), `items` the same split up. Undefined for anything a model should read. */
export type ListChange = { op: "add" | "done"; whole: string; items: string[]; list?: string; tasks?: boolean };
const PAIRS = /\b(?:mac(?:aroni)? and cheese|half and half|salt and (?:pepper|vinegar)|peanut butter and jelly|pork and beans|cookies and cream|surf and turf|head and shoulders|arm and hammer|m and ms?|a and w)\b/;
export function listChange(text: string): ListChange | undefined {
  const q = text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim().replace(/^(?:hey|ok|okay|hi) \w+[,.!]? /, "").replace(/[?.!]+$/, "")
    .replace(/,? (?:please|for me|thanks)$/, "").replace(/^(?:(?:so|um|please|and|then|also),? )+/, "").replace(/^(?:(?:can|could|will|would) you |i need you to |go ahead and )(?:please )?/, "").trim();
  if (q.length > 140) return undefined;
  // "We need milk", "we're out of eggs": short things only; "we need to talk" isn't one.
  const need = q.match(/^we(?:'re| are) (?:all |almost |nearly |running |completely )*(?:out of|low on) (.+)$/) ?? q.match(/^we need (?:to (?:buy|get|pick up) )?(?!(?:to|an?|the)\b)(.+?)(?: (?:from|at) the (?:grocery )?store)?$/);
  if (need) {
    const items = PAIRS.test(need[1]) ? (need[1].replace(PAIRS, "").trim() ? [] : [need[1]]) : need[1].split(/,? and |, ?/).map((s) => s.replace(/^(?:and |the |some |any |a |an |more )+/, "").trim()).filter(Boolean);
    return items.length && items.length <= 8 && !items.some((i) => i.split(" ").length > 3) && !/\b(?:to|on|off|in|at|by|for|from|with|you|your|it|this|that|them|those|these|we|i|help|plans?|talk|time|date|rain|heat|light|lights|idea|reminder|appointment|new|if|when|before|after|everything|anything|something|nothing|list|budget|money|gas|sleep|luck|town|office|state|work|school|here|patience|music|directions|space|room)\b/.test(need[1]) ? { op: "add", whole: items.join(" and "), items } : undefined;
  }
  const t = q.match(new RegExp(`^(add|put|remove|delete|erase|take|cross|check|tick|mark|complete|finish) (?:off )?(.+?) (to|on|onto|into|in|from|off(?: of)?) (?:the |our )?(?:(?!my )([a-z]+)(?:'s)? )?(${TASKS})(?: list)?$`));
  if (t) {
    if (t[4] && SMALL.has(t[4])) return undefined;
    const add = /^(?:add|put)$/.test(t[1]), off = /^(?:from|off)/.test(t[3]);
    if (add ? off : /^(?:to|onto|into)$/.test(t[3])) return undefined;
    // A task is a sentence of its own ("wash and fold the towels"): added whole, never split.
    const whole = (add ? t[2] : t[2].replace(/^(?:the |a |an )/, "").replace(/ off$/, "").replace(/ (?:as )?(?:done|completed?|finished)$/, "")).trim();
    if (!whole || whole.split(" ").length > 12 || /^(?:it|this|that|them|those|these|something|everything|all|both|a task|a chore)\b|\b(?:list|add|remove|instead)\b/.test(whole)) return undefined;
    const at = text.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").toLowerCase().indexOf(whole), said = at < 0 ? whole : text.replace(/\s+/g, " ").slice(at, at + whole.length);
    const list = t[4] || /^chore/.test(t[5]) ? `${t[4] ? `${t[4]} ` : ""}${t[5]}` : undefined;
    return { op: add ? "add" : "done", whole, items: add ? [cap(said)] : whole.split(/,? and |, ?/).map((s) => s.replace(/^(?:the |a |an )/, "").trim()).filter(Boolean), tasks: true, ...(list ? { list } : {}) };
  }
  // "Put paper towels on the list": short things to buy, like "we need milk", go on the grocery list. A model had said
  // it would and didn't (live 2026-12-24). Anything that reads like a task goes to a model.
  const bare = q.match(/^(?:add|put) (.+?) (?:to|on|onto) (?:the|our) list$/);
  if (bare) {
    const items = bare[1].split(/,? and |, ?/).map((s) => s.replace(/^(?:and |the |some |any |a |an |more )+/, "").trim()).filter(Boolean);
    return items.length && items.length <= 4 && !items.some((i) => i.split(" ").length > 3) && !PAIRS.test(bare[1]) && !/\b(?:to|on|off|in|at|by|for|from|with|you|your|it|this|that|them|those|these|we|i|call|pay|fix|clean|wash|book|email|text|buy|return|pick|take|make|do|get|renew|cancel|schedule|appointment|reminder|everything|anything|something|nothing)\b/.test(bare[1]) ? { op: "add", whole: items.join(" and "), items } : undefined;
  }
  const m = q.match(/^(add|put|remove|delete|erase|take|cross|check|tick|mark) (?:off )?(.+?) (to|on|onto|into|in|from|off(?: of)?) (?:the |our |my )?(?:([a-z]+)(?:'s)? )?(?:grocery|groceries|shopping)(?: list)?$/);
  if (!m || (m[4] && SMALL.has(m[4]))) return undefined;
  const op = /^(?:add|put)$/.test(m[1]) ? "add" : "done", off = /^(?:from|off)/.test(m[3]);
  if (op === "add" ? off : /^(?:to|onto|into)$/.test(m[3])) return undefined;
  const clean = (s: string) => s.replace(/^(?:and |the |some |any |a |an |more )+/, "").replace(/ off$/, "").trim(), whole = clean(m[2]);
  // "Everything", "it", "the last two", or a sentence in there: a model reads it.
  if (!whole || /\b(?:everything|all|both|it|them|that|those|these|last|first|other|rest|same|except|but|if|when|then|we|i|you|what|whatever|remove|add|instead)\b/.test(whole)) return undefined;
  const items = PAIRS.test(whole) ? (whole.replace(PAIRS, "") ? [] : [whole]) : whole.split(/,? and |, ?/).map(clean).filter(Boolean);
  if (!items.length || items.length > 8 || items.some((i) => i.split(" ").length > 4)) return undefined;
  return { op, whole, items, ...(m[4] ? { list: m[4] } : {}) };
}
/** Which things on the list were meant, and which aren't there. Undefined when one name fits several. */
export function pickItems(c: ListChange, on: string[]): { hits: string[]; missing: string[] } | undefined {
  const find = (said: string) => {
    const same = on.filter((o) => o.trim().toLowerCase() === said);
    if (same.length) return [same[0]];
    const want = wordsOf(said).filter((w) => !SMALL.has(w));
    return want.length ? [...new Set(on.filter((o) => { const h = new Set(wordsOf(o)); return want.every((w) => h.has(w)); }))] : [];
  };
  const one = find(c.whole);
  if (one.length === 1) return { hits: one, missing: [] };
  const hits: string[] = [], missing: string[] = [];
  for (const i of c.items) { const f = find(i); if (f.length > 1) return undefined; if (f[0]) hits.push(f[0]); else missing.push(i); }
  return { hits: [...new Set(hits)], missing };
}
export const sayList = (xs: string[]) => join(xs);

/** Read aloud, a long list of events is half a minute: the first few, and how many more. */
const ALOUD = 5;
/** The answer in words, or undefined when the data doesn't settle it (a model answers then). */
export function directSay(a: Direct, out: any, today: string, aloud = false, now = Date.now()): string | undefined {
  if (!out || typeof out !== "object" || out.error || (Array.isArray(out.errors) && out.errors.length)) return undefined;
  if (a.kind === "groceries") {
    if (!Array.isArray(out.items)) return undefined;
    const items = out.items.map((i: any) => String(i.item)), max = 15, which = `${a.name ? `${a.name} ` : ""}grocery list`;
    if (a.count) return !items.length ? `The ${which} is empty.` : `There ${items.length === 1 ? "is 1 thing" : `are ${items.length} things`} on the ${which}.`;
    return !items.length ? `The ${which} is empty.` : items.length > max ? `There are ${items.length} things on the ${which}: ${items.slice(0, max).join(", ")}, and ${items.length - max} more.` : `On the ${which}: ${join(items)}.`;
  }
  if (a.kind === "tasks") {
    if (!Array.isArray(out.items)) return undefined;
    const items = out.items.map((i: any) => String(i.item)), max = 10, which = `${a.name ? `${a.name} ` : ""}task list`;
    return !items.length ? `The ${which} is empty.` : items.length > max ? `There are ${items.length} things on the ${which}: ${items.slice(0, max).join(", ")}, and ${items.length - max} more.` : `On the ${which}: ${join(items)}.`;
  }
  if (a.kind === "item") {
    if (!Array.isArray(out.items)) return undefined;
    const hit = out.items.map((i: any) => String(i.item)).find((t: string) => { const h = new Set(wordsOf(t)); return a.words.every((w) => h.has(w)); });
    return hit ? `Yes, ${hit} is on the grocery list.` : `I don't see ${a.said} on the grocery list.`;
  }
  if (a.kind === "weather" && (a.about || (a.day && a.day !== today))) {
    const day = a.day ?? today, d = (out.days ?? []).find((x: any) => x.date === day), name = cap(sayDay(day, today).split(",")[0]);
    if (!d) return undefined;
    const sky = String(d.condition || "").replace(/^partlycloudy$/, "partly cloudy"), wet = typeof d.rain === "number" ? d.rain : undefined;
    if (a.about === "rain") {
      const falls = /rain|snow|pour|hail|lightning/.test(sky);
      if (wet === undefined && !sky) return undefined;
      // "Is it going to rain?" on a snowy day: snow, not rain (live 2026-12-24 said "Yes, probably").
      if (a.asked === "rain" && /snow/.test(sky) && !/rain|pour|sleet/.test(sky)) return `Snow, not rain. ${name}: ${[sky, wet !== undefined && `${wet}% chance of rain or snow`].filter(Boolean).join(", ")}.`;
      if (a.asked === "snow" && falls && !/snow|sleet|hail/.test(sky)) return `Rain, not snow. ${name}: ${[sky, wet !== undefined && `${wet}% chance of rain or snow`].filter(Boolean).join(", ")}.`;
      return `${falls || (wet ?? 0) >= 50 ? "Yes, probably" : (wet ?? 0) >= 25 ? "Maybe" : "It doesn't look like it"}. ${name}: ${[sky, wet !== undefined && `${wet}% chance of rain or snow`].filter(Boolean).join(", ")}.`;
    }
    if (typeof d.high !== "number") return undefined;
    const low = typeof d.low === "number" ? ` and a low of ${d.low}` : "";
    if (a.about === "coat") {
      const c = /F/i.test(String(out.unit)) ? (d.high - 32) * 5 / 9 : d.high;
      return `${c < 10 ? "Yes, a warm one" : c < 18 ? "Yes, a light one" : "Probably not"}. ${name} has a high of ${d.high}${out.unit || " degrees"}${low}.`;
    }
    return `${name}: ${sky ? sky + ", with " : ""}a high of ${d.high}${out.unit || " degrees"}${low}${wet !== undefined && wet >= 25 ? `, and ${wet}% chance of rain or snow` : ""}.`;
  }
  if (a.kind === "weather") {
    if (typeof out.temperature !== "number") return undefined;
    const d = (out.days ?? []).find((x: any) => x.date === today), hilo = [typeof d?.high === "number" && `a high of ${d.high}`, typeof d?.low === "number" && `a low of ${d.low}`].filter(Boolean) as string[];
    return `It's ${out.temperature}${out.unit || " degrees"} outside${out.condition ? ` and ${String(out.condition).replace(/^partlycloudy$/, "partly cloudy")}` : ""}${hilo.length ? `, with ${join(hilo)} today` : ""}.`;
  }
  if (!Array.isArray(out.events)) return undefined;
  let events: Ev[] = out.events;
  if (a.kind === "next") {
    const ahead = events.filter((e) => (e.all_day ? e.start.slice(0, 10) > today : Date.parse(e.start) > now)).sort((x, y) => x.start.localeCompare(y.start)), first = ahead.filter((e) => e.start === ahead[0].start);
    if (!first.length) return "Nothing's coming up on the calendar in the next six weeks.";
    const day = sayDay(first[0].start.slice(0, 10), today);
    return first.length > 5 ? undefined : `Next up is ${join(first.map((e) => e.title))}, ${/^to/.test(day) ? "" : "on "}${day}${at(first[0])}.`;
  }
  if (a.kind === "when") {
    const hits = events.filter((e) => { const t = new Set(wordsOf(e.title)); return a.words.every((w) => t.has(w)); }).sort((x, y) => x.start.localeCompare(y.start));
    const first = [...new Map([...hits].reverse().map((e) => [e.title.trim().toLowerCase(), e])).values()].sort((x, y) => x.start.localeCompare(y.start));
    // A birthday or anniversary isn't something to guess: the model made one up (live 2026-12-24).
    if (!first.length && a.said && /\b(?:birthday|anniversary|bday)\b/.test(a.said)) return `I don't see ${cap(a.said.replace(/^(?:the |our |my )/, ""))} on the calendar in the next six weeks.`;
    if (!first.length || first.length > 3) return undefined;
    // An event that began before today (a trip already under way) isn't a "when" this can word well.
    if (first.some((e) => e.start.slice(0, 10) < today)) return undefined;
    return first.map((e) => `${e.title} is ${sayDay(e.start.slice(0, 10), today)}${at(e)}${away(e.start.slice(0, 10), today)}.`).join(" ");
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
  const all = [...events].sort((x, y) => x.start.localeCompare(y.start)), told = aloud && all.length > ALOUD + 1 ? all.slice(0, ALOUD) : all;
  for (const e of told) {
    const day = e.start.slice(0, 10) < a.args.start ? a.args.start : e.start.slice(0, 10);
    by.set(day, [...(by.get(day) ?? []), `${e.title}${at(e)}`]);
  }
  if (events.length > 20) return undefined;
  return [...by].map(([d, t]) => `${cap(sayDay(d, today))}: ${join(t)}.`).join(" ") + (told.length < all.length ? ` And ${all.length - told.length} more after that.` : "");
}
