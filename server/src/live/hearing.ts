/** Hearing for a live conversation: where someone starts and stops talking. 16 kHz mono 16-bit PCM in.
 *  An energy detector that follows the room's level, like the tablet button's (same numbers). */
export const RATE = 16000;
const FRAME = 480;   // 30 ms
export const FRAME_MS = 30;

export type Heard =
  | { type: "start" }
  /** Still talking: `ms` of speech so far. */
  | { type: "talking"; ms: number }
  /** A cough or a click: too short to be words. */
  | { type: "blip" }
  | { type: "end"; audio: Buffer; speechMs: number };

export type EarOpts = { minSpeechMs?: number; ratio?: number; minLevel?: number; prerollMs?: number; maxMs?: number };

export class Ear {
  private rest: Buffer = Buffer.alloc(0);
  private preroll: Buffer[] = [];
  private kept: Buffer[] = [];
  private room = -1;
  private speech = 0;
  private quiet = 0;
  private started = false;
  constructor(private o: EarOpts = {}) {}

  /** `endMs`: the quiet that ends a turn. `louder`: ask more of the level (FAITH is talking and some of her may leak through). */
  feed(pcm: Buffer, endMs: number, louder = 1): Heard[] {
    const { minSpeechMs = 240, ratio = 3, minLevel = 0.01, prerollMs = 300, maxMs = 20_000 } = this.o;
    const out: Heard[] = [];
    this.rest = this.rest.length ? Buffer.concat([this.rest, pcm]) : pcm;
    let at = 0;
    for (; at + FRAME * 2 <= this.rest.length; at += FRAME * 2) {
      const frame = Buffer.from(this.rest.subarray(at, at + FRAME * 2));
      let sum = 0;
      for (let i = 0; i < FRAME; i++) { const s = frame.readInt16LE(i * 2) / 32768; sum += s * s; }
      const level = Math.sqrt(sum / FRAME);
      const loud = level > louder * Math.max(minLevel, this.room < 0 ? 0 : this.room * ratio);
      if (!loud) this.room = this.room < 0 ? level : this.room * 0.95 + level * 0.05;
      if (loud || this.speech || this.started) this.kept.push(frame);
      else { this.preroll.push(frame); if (this.preroll.length > prerollMs / FRAME_MS) this.preroll.shift(); }
      if (loud) {
        this.speech += FRAME_MS; this.quiet = 0;
        if (!this.started && this.speech >= minSpeechMs) { this.started = true; out.push({ type: "start" }); }
        if (this.started) out.push({ type: "talking", ms: this.speech });
      } else if (this.speech || this.started) {
        this.quiet += FRAME_MS;
        if (!this.started && this.quiet >= 300) { this.reset(); out.push({ type: "blip" }); }
      }
      if (this.started && (this.quiet >= endMs || this.kept.length * FRAME_MS >= maxMs)) {
        out.push({ type: "end", audio: Buffer.concat([...this.preroll, ...this.kept]), speechMs: this.speech });
        this.reset();
      }
    }
    this.rest = Buffer.from(this.rest.subarray(at));
    return out;
  }
  get hearing() { return this.started; }
  private reset() { this.kept = []; this.preroll = []; this.speech = 0; this.quiet = 0; this.started = false; }
}
