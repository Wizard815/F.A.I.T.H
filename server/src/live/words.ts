/** What someone meant by talking over FAITH, from the words alone. Rules first: they are instant and
 *  can be tested; a model is asked only when a new question arrives while she has much left to say. */
export type Meant =
  | "echo"          // her own voice come back through the microphone
  | "backchannel"   // "uh-huh", "yeah": carry on
  | "stop"
  | "bye"
  | "wait"          // hold that thought
  | "go_on"
  | "correction"    // "no, Friday": stop and redo
  | "addition"      // "and add eggs": fold it in
  | "question";     // anything else

const words = (s: string) => s.toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9]+/).filter(Boolean);

const BACK = new Set("uh huh uhhuh mhm mm mmm hmm hm yeah yea yep yes ok okay kay right sure cool nice wow great good gotcha got it i see oh ah really interesting haha ha alright".split(" "));
const STOP = /^(?:(?:ok|okay|faith|hey faith|please) )*(?:stop|stop it|stop talking|shush|shh|quiet|be quiet|shut up|never ?mind|forget it|thats enough|enough|cancel|cancel that)(?: (?:please|faith|now|talking))*$/;
const BYE = /^(?:(?:ok|okay|alright|thanks|thank you|no|nope) )*(?:bye|goodbye|good ?night|thats all|thats it|were done|im done|im good|see you|talk (?:to you )?later)(?: (?:for now|thanks|thank you|faith|bye))*$/;
const WAIT = /^(?:(?:ok|okay|faith|hey faith|oh) )*(?:wait|wait wait|hold on|hang on|one sec|one second|give me a (?:sec|second|minute)|just a (?:sec|second|minute))(?: (?:a )?(?:sec|second|minute|please|faith))*$/;
const GO_ON = /^(?:(?:ok|okay|alright|yeah|yes|sorry) )*(?:go on|go ahead|continue|keep going|carry on|im back|as you were)(?: (?:please|faith))*$/;
const CORRECTION = /^(?:no+\b|nope\b|actually\b|thats (?:wrong|not)\b|not (?:that|the)\b|i (?:meant|said|mean)\b|wrong\b)/;
const ADDITION = /^(?:and\b|also\b|oh and\b|plus\b|and also\b|one more thing\b|while youre at it\b)/;

/** Her words heard again: a run of them as she said them (the odd word misheard). Sharing a few words
 *  isn't enough: "when is the dentist" is a question, not her "...is the dentist at nine". */
export function isEcho(heard: string, said: string): boolean {
  const h = words(heard), s = words(said);
  if (h.length < 3 || !s.length) return false;
  // The longest unbroken run of their words in hers, and how many of theirs are hers in order (gaps allowed).
  let row = new Array(s.length + 1).fill(0), run = new Array(s.length + 1).fill(0), longest = 0;
  for (const w of h) {
    let diag = 0, runDiag = 0;
    for (let j = 1; j <= s.length; j++) {
      const keep = row[j], keepRun = run[j], same = w === s[j - 1];
      row[j] = same ? diag + 1 : Math.max(row[j], row[j - 1]); diag = keep;
      run[j] = same ? runDiag + 1 : 0; runDiag = keepRun;
      longest = Math.max(longest, run[j]);
    }
  }
  return longest === h.length || (h.length >= 6 && longest >= 4 && row[s.length] / h.length >= 0.8);
}

/** `said`: what she has spoken lately (for the echo check). */
export function meant(heard: string, said = ""): Meant {
  const t = words(heard).join(" ");
  if (!t) return "backchannel";
  if (STOP.test(t)) return "stop";
  if (BYE.test(t)) return "bye";
  if (WAIT.test(t)) return "wait";
  if (GO_ON.test(t)) return "go_on";
  if (isEcho(heard, said)) return "echo";
  const w = t.split(" ");
  if (w.length <= 4 && w.every((x) => BACK.has(x))) return "backchannel";
  if (CORRECTION.test(t)) return "correction";
  if (ADDITION.test(t)) return "addition";
  return "question";
}

/** A sentence that stops in the middle: they're thinking, not finished. */
export const unfinished = (heard: string) => /(?:\b(?:and|but|or|so|because|um+|uh+|like|the|a|an|to|of|with|for|my|if|then)|,)\s*(?:\.\.\.|…)?\s*$/i.test(heard.trim());

/** Cuts an answer that streams in into sentences, so each can be spoken (and dropped) on its own. */
export class Sentences {
  private buf = "";
  constructor(private out: (sentence: string) => void, private min = 16) {}
  add(delta: string) {
    this.buf += delta;
    for (;;) {
      let cut = -1;
      const end = /[.!?…]+["'”’)\]]*(?=\s)|\n+/g;
      for (let m = end.exec(this.buf); m; m = end.exec(this.buf)) {
        const at = m.index + m[0].length, head = this.buf.slice(0, at);
        if (/\b(?:mr|mrs|ms|dr|st|vs|etc|e\.g|i\.e|a\.m|p\.m)\.$/i.test(head) || /^\s*\d+\.$/.test(head)) continue;
        if (head.trim().length < this.min) continue;
        cut = at; break;
      }
      if (cut < 0) return;
      this.emit(this.buf.slice(0, cut));
      this.buf = this.buf.slice(cut);
    }
  }
  end() { this.emit(this.buf); this.buf = ""; }
  private emit(s: string) { if (s.trim()) this.out(s.trim()); }
}
