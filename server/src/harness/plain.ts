/** An answer that will be read aloud, without the marks a voice would stumble over: the big model
 *  is told "no lists or markdown" and still wrote seven bullets with asterisks (2026-12-22). */
export function plainSpeech(text: string): string { return sayUnits(noMarks(text)); }

/** Units written out: the voice reads "72°F" as "seventy-two degrees F" and "mph" as three letters.
 *  A bare "72F" counts too, but not a seat or a room ("seat 12F"). "%" and a lone "°" are read right already. */
export function sayUnits(text: string): string {
  const per = (n: string | undefined, one: string, many: string) => (n === undefined ? many : `${n} ${n === "1" ? one : many}`);
  const deg = (scale: string) => (/[C℃]/.test(scale) ? "Celsius" : "Fahrenheit");
  return text
    .replace(/(?<![\w°/.])(\d+(?:\.\d+)?)[ \t]*[-–][ \t]*(\d+(?:\.\d+)?[ \t]*(?:°[ \t]*[FC]\b|[℉℃]|mph\b|km\/h\b))/g, "$1 to $2")
    .replace(/(?:(\d+(?:\.\d+)?)[ \t]*)?(?:°[ \t]*([FC])\b|([℉℃]))/g, (_, n, a, b) => { const u = deg(a ?? b); return per(n, `degree ${u}`, `degrees ${u}`); })
    .replace(/\b(degrees?) ([FC])\b(?!['’])/g, (_, d, u) => `${d} ${deg(u)}`)
    .replace(/(?<!\b(?:seat|room|gate|row|unit|size|apt\.?|apartment|suite|flight|exit|building|bay|lot) |[#.\d])\b(\d{1,3}(?:\.\d+)?) ?F\b(?!['’-])/gi, (m, n) => (m.endsWith("F") ? per(n, "degree Fahrenheit", "degrees Fahrenheit") : m))
    .replace(/(?:(\d+(?:\.\d+)?)[ \t]*)?\bmph\b|(\d+(?:\.\d+)?)mph\b/g, (_, a, b) => per(a ?? b, "mile per hour", "miles per hour"))
    .replace(/(?:(\d+(?:\.\d+)?)[ \t]*)?\bkm\/h\b|(\d+(?:\.\d+)?)km\/h\b/g, (_, a, b) => per(a ?? b, "kilometer per hour", "kilometers per hour"));
}
/** The end of a streamed piece that may still turn into a unit: the last word, and a number (or a range) before it. */
const UNIT_TAIL = /(?:(?<![\w°/.])\d[\d.]*[ \t]*(?:[-–][ \t]*[\d.]*[ \t]*)?)?(?:°[ \t]*)?[^\s.!?,;:]*$/;

function noMarks(text: string): string {
  return text
    .replace(/!?\[([^\]\n]*)\]\((?:[^)\n]*)\)/g, "$1")
    .replace(/^[ \t]*(?:#{1,6}[ \t]+|>[ \t]?|(?:[-*+•]|\d{1,2}[.)])[ \t]+)/gm, "")
    .replace(/\*+|`+|~~|__/g, "")
    // Each line a sentence, so the voice pauses between them.
    .replace(/([^\s.!?:;,])[ \t]*\n\s*/g, "$1. ")
    .replace(/[ \t]*\n\s*/g, " ")
    .replace(/[ \t]{2,}/g, " ");
}

/** The same for an answer that streams: holds back only what could still turn into a mark. */
export class PlainStream {
  private raw = "";
  private said = "";
  constructor(private out: (delta: string) => void) {}
  add(delta: string) {
    this.raw += delta;
    // Wait at a line's end or start, an open link, or a run of marks: what comes next decides.
    this.say(sayUnits(noMarks(this.raw.replace(/(?:[^\S\n]*\n\s*(?:[#>*+•-]+[ \t]*|\d{1,2}[.)]?[ \t]*)?|!?\[[^\]\n]*(?:\](?:\([^)\n]*)?)?|[\s*`_~]+)$/, "").replace(/^\s*(?:[#>+•-]+|\d{1,2}[.)]?)$/, "")).replace(UNIT_TAIL, "")));
  }
  end() { this.say(plainSpeech(this.raw).trimEnd()); }
  private say(now: string) {
    if (now.length <= this.said.length || !now.startsWith(this.said)) return;
    const more = now.slice(this.said.length);
    this.said = now;
    this.out(more);
  }
}
