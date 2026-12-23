/** An answer that will be read aloud, without the marks a voice would stumble over: the big model
 *  is told "no lists or markdown" and still wrote seven bullets with asterisks (2026-12-22). */
export function plainSpeech(text: string): string {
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
    this.say(plainSpeech(this.raw.replace(/(?:[^\S\n]*\n\s*(?:[#>*+•-]+[ \t]*|\d{1,2}[.)]?[ \t]*)?|!?\[[^\]\n]*(?:\](?:\([^)\n]*)?)?|[\s*`_~]+)$/, "").replace(/^\s*(?:[#>+•-]+|\d{1,2}[.)]?)$/, "")));
  }
  end() { this.say(plainSpeech(this.raw).trimEnd()); }
  private say(now: string) {
    if (now.length <= this.said.length || !now.startsWith(this.said)) return;
    const more = now.slice(this.said.length);
    this.said = now;
    this.out(more);
  }
}
