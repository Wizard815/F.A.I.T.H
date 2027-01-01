/** One live conversation with FAITH: the microphone stays open, and talking over her is normal.
 *
 *  The device sends sound and says which sentence it is playing. This decides what happens when
 *  someone talks: carry on, stop, finish then answer, or work the new words into the answer.
 *  Everything outside (speech-to-text, the answer, the voice) is handed in, so tests use fakes. */
import { Ear } from "./hearing.js";
import { meant, Sentences, unfinished, type Meant } from "./words.js";

export type Decision = "stop" | "finish" | "fold";
export type Say = { type: "say"; reply: number; seq: number; text: string; audio: string; mime: string };
export type ToDevice =
  | Say
  | { type: "state"; state: "listening" | "thinking" | "speaking" }
  | { type: "heard"; text: string; meant: Meant }
  | { type: "duck" | "unduck" | "pause" | "resume" }
  /** Stop talking now and forget what's queued. */
  | { type: "hush" }
  /** Finish sentence `seq`, then forget the rest. */
  | { type: "drop_after"; reply: number; seq: number }
  | { type: "end"; reason: "bye" | "quiet" | "long" }
  | { type: "error"; message: string };
export type FromDevice = { type: "playing" | "played"; reply: number; seq: number } | { type: "stop" };

export type LiveDeps = {
  send: (m: ToDevice) => void;
  transcribe: (pcm: Buffer) => Promise<string>;
  voice: (text: string) => Promise<{ audio: Buffer; mime: string }>;
  /** FAITH's answer to `text`. `note` tells her how the words came in. */
  answer: (o: { text: string; note?: string; signal: AbortSignal; onText: (d: string) => void; onTool: () => void }) => Promise<void>;
  /** Keep only what was heard of the last answer. `saved`: the whole answer had already been written down. */
  cutOff: (o: { text: string; heard: string; saved: boolean }) => void | Promise<void>;
  /** A new question while she has much left to say: what would a person do? */
  decide?: (o: { asked: string; saying: string; left: string; heard: string }) => Promise<Decision>;
  log?: (msg: string, o?: object) => void;
};
export type LiveOpts = { endMs?: number; bargeEndMs?: number; holdMs?: number; pauseAfterMs?: number; quietS?: number; maxS?: number };

type Reply = {
  id: number; asked: string;
  sentences: string[];          // what has been sent to the device, in order (seq = index)
  writing: boolean;             // the model is still writing
  voicing: number;              // sentences still being made into sound
  playing: number; played: number;
  until?: number;               // drop_after: nothing past this sentence is spoken
  dropped: boolean; usedTool: boolean; saved: boolean;
  abort: AbortController;
  done: Promise<void>;
};

export class LiveSession {
  private ear = new Ear();
  private reply?: Reply;
  private ids = 0;
  private chain: Promise<void> = Promise.resolve();   // one answer at a time, in order
  private hearingQueue: Promise<void> = Promise.resolve();
  private held?: { text: string; timer: ReturnType<typeof setTimeout> };
  private queued: { text: string; note?: string }[] = [];
  private ducked = false;
  private paused = false;
  private waiting = false;       // they said "wait"
  private closed = false;
  private quietTimer?: ReturnType<typeof setTimeout>;
  private maxTimer: ReturnType<typeof setTimeout>;
  private lastSaid = "";

  constructor(private d: LiveDeps, private o: LiveOpts = {}) {
    this.maxTimer = setTimeout(() => this.end("long"), (o.maxS ?? 15 * 60) * 1000);
    d.send({ type: "state", state: "listening" });
    this.waitForThem();
  }

  close() {
    this.closed = true;
    clearTimeout(this.quietTimer); clearTimeout(this.maxTimer); clearTimeout(this.held?.timer);
    if (this.reply && !this.reply.usedTool) this.reply.abort.abort();
  }

  /** Is there an answer on its way or being spoken? */
  private get talking() { const r = this.reply; return !!r && !r.dropped && r.sentences.length > 0 && r.played < r.sentences.length - 1 + (r.writing || r.voicing ? 1 : 0); }

  audio(pcm: Buffer) {
    if (this.closed) return;
    const over = this.talking && !this.paused;
    for (const e of this.ear.feed(pcm, over ? this.o.bargeEndMs ?? 500 : this.o.endMs ?? 900, over ? 1.6 : 1)) {
      if (e.type === "start") {
        clearTimeout(this.quietTimer);
        if (this.held) clearTimeout(this.held.timer);
        if (this.talking && !this.paused) { this.ducked = true; this.d.send({ type: "duck" }); }
      } else if (e.type === "talking") {
        // Still going after a second: that's no "uh-huh". Stop talking over them.
        if (this.ducked && !this.paused && e.ms >= (this.o.pauseAfterMs ?? 1000)) { this.paused = true; this.d.send({ type: "pause" }); }
      } else if (e.type === "end") {
        const audio = e.audio;
        this.hearingQueue = this.hearingQueue.then(async () => {
          let text = "";
          try { text = (await this.d.transcribe(audio)).trim(); }
          catch (err: any) { this.d.log?.("live: speech-to-text failed", { err: err?.message }); this.d.send({ type: "error", message: "I couldn't make out the words. Say that again?" }); }
          if (!this.closed) await this.said(text);
        }).catch((err) => this.d.log?.("live: handling speech failed", { err: err?.message }));
      }
    }
  }

  from(m: FromDevice) {
    if (this.closed) return;
    if (m.type === "stop") return this.stop();
    const r = this.reply;
    if (!r || m.reply !== r.id) return;
    if (m.type === "playing") r.playing = Math.max(r.playing, m.seq);
    else { r.played = Math.max(r.played, m.seq); this.settle(); }
  }

  /** Their words, once written out. */
  private async said(raw: string) {
    let text = raw;
    if (this.held) { clearTimeout(this.held.timer); text = `${this.held.text} ${raw}`.trim(); this.held = undefined; }
    const r = this.reply, talking = this.talking, thinking = !!r && !r.dropped && !talking && (r.writing || r.voicing > 0);
    let kind = meant(text, this.lastSaid);
    // "Yes" or "okay" to her own question is an answer, not a noise.
    if (kind === "backchannel" && text && /\?["”']?$/.test((talking ? r!.sentences[r!.playing] : this.lastSaid)?.trim() ?? "")) kind = "question";
    if (text) this.d.send({ type: "heard", text, meant: kind });

    if (!text || kind === "echo" || kind === "backchannel") return this.carryOn();
    if (kind === "stop") return this.stop();
    if (kind === "bye") { this.stop(); return this.end("bye"); }
    if (kind === "wait") {
      this.waiting = true;
      if (talking && !this.paused) { this.paused = true; this.d.send({ type: "pause" }); }
      return this.waitForThem();
    }
    if (kind === "go_on") { this.waiting = false; if (talking) return this.carryOn(); kind = "question"; }

    if (talking && r) {
      const heardSoFar = r.sentences.slice(0, r.playing + 1).join(" ");
      if (kind === "correction") return this.interrupt(text, "now", "They stopped you to correct something.");
      if (kind === "addition") return this.interrupt(text, "sentence", "They cut in to add something. Work it in; don't repeat what they already heard.");
      if (this.waiting) return this.interrupt(text, "now", "They asked you to wait, then said this.");
      const nearlyDone = !r.writing && !r.voicing && r.sentences.length - 1 - Math.max(r.playing, 0) <= 1;
      let what: Decision = nearlyDone ? "finish" : "fold";
      if (!nearlyDone && this.d.decide) what = await this.d.decide({ asked: r.asked, saying: heardSoFar, left: r.sentences.slice(r.playing + 1).join(" "), heard: text }).catch(() => "fold" as const);
      if (this.closed) return;
      if (r !== this.reply || !this.talking) return this.ask(text);   // she finished while we thought about it
      if (what === "finish") { this.queued.push({ text, note: "They said this while you were finishing your last answer." }); return this.carryOn(); }
      return this.interrupt(text, what === "stop" ? "now" : "sentence", "They cut in while you were talking. Answer them; only go back to what you were saying if it still matters.");
    }
    if (thinking && r) {
      // They went on before she could start: answer both together.
      this.drop(r);
      return this.ask(text, `Just before this they said: "${r.asked}". You haven't answered it yet; answer both together.`);
    }
    if (unfinished(text) && raw) {
      // They trailed off: give them a moment to finish.
      this.held = { text, timer: setTimeout(() => { this.held = undefined; if (!this.closed) this.ask(text); }, this.o.holdMs ?? 1500) };
      return;
    }
    this.waiting = false;
    this.ask(text);
  }

  private carryOn() {
    if (this.waiting) return this.waitForThem();
    if (this.ducked) { this.ducked = false; this.d.send({ type: "unduck" }); }
    if (this.paused) { this.paused = false; this.d.send({ type: "resume" }); }
    if (!this.talking && !this.reply) this.waitForThem();
  }

  private stop() {
    this.queued = []; this.waiting = false;
    clearTimeout(this.held?.timer); this.held = undefined;
    const r = this.reply;
    if (r) { this.drop(r); this.d.send({ type: "hush" }); this.reply = undefined; }
    this.ducked = this.paused = false;
    this.d.send({ type: "state", state: "listening" });
    this.waitForThem();
  }

  private interrupt(text: string, when: "now" | "sentence", note: string) {
    const r = this.reply!;
    this.waiting = false;
    // Paused between two words of a sentence, "finish the sentence" means: let it play out.
    if (when === "sentence" && r.playing >= 0 && r.played < r.playing) {
      this.drop(r, r.playing);
      this.d.send({ type: "drop_after", reply: r.id, seq: r.playing });
      this.carryOn();
    } else { this.drop(r); this.d.send({ type: "hush" }); this.ducked = this.paused = false; }
    this.ask(text, note);
  }

  /** Stop an answer: nothing more of it is spoken, and only what was heard is remembered. */
  private drop(r: Reply, upTo?: number) {
    if (r.dropped) return;
    r.dropped = true;
    r.until = upTo;
    const last = upTo ?? r.playing;
    const heard = r.sentences.slice(0, last + 1).join(" ") + (upTo === undefined && r.playing > r.played ? " …" : "");
    // A tool that has started must finish and be written down; otherwise stop the model at once.
    if (r.writing && !r.usedTool) r.abort.abort();
    this.lastSaid = heard;
    this.chain = this.chain.then(() => r.done).then(() => this.d.cutOff({ text: r.asked, heard: heard.trim(), saved: r.saved }))
      .catch((e) => this.d.log?.("live: couldn't trim the answer", { err: e?.message }));
  }

  private ask(text: string, note?: string) {
    clearTimeout(this.quietTimer);
    const r: Reply = { id: ++this.ids, asked: text, sentences: [], writing: true, voicing: 0, playing: -1, played: -1, dropped: false, usedTool: false, saved: false, abort: new AbortController(), done: Promise.resolve() };
    this.reply = r;
    this.d.send({ type: "state", state: "thinking" });
    const before = this.chain;
    r.done = before.then(() => this.run(r, note));
    this.chain = r.done;
  }

  private async run(r: Reply, note?: string) {
    if (r.dropped || this.closed) { r.writing = false; return; }
    let voiced: Promise<void> = Promise.resolve();
    const sentences = new Sentences((s) => {
      if (r.dropped) return;
      r.voicing++;
      const made = this.d.voice(s);   // made while the one before is still being sent
      made.catch(() => {});
      voiced = voiced.then(async () => {
        try {
          const { audio, mime } = await made;
          if (r.dropped || this.closed) return;
          r.sentences.push(s);
          if (r.sentences.length === 1) this.d.send({ type: "state", state: "speaking" });
          this.d.send({ type: "say", reply: r.id, seq: r.sentences.length - 1, text: s, audio: audio.toString("base64"), mime });
          this.lastSaid = r.sentences.slice(-3).join(" ");
        } catch (e: any) {
          this.d.log?.("live: text-to-speech failed", { err: e?.message });
          this.d.send({ type: "error", message: "I couldn't say that out loud." });
        } finally { r.voicing--; }
      });
    });
    try {
      await this.d.answer({ text: r.asked, note, signal: r.abort.signal, onText: (d) => sentences.add(d), onTool: () => { r.usedTool = true; } });
      r.saved = true;
      sentences.end();
    } catch (e: any) {
      if (!r.abort.signal.aborted) {
        this.d.log?.("live: the answer failed", { err: e?.message });
        this.d.send({ type: "error", message: e?.message || "Something went wrong." });
      }
    }
    await voiced;
    r.writing = false;
    this.settle();
  }

  /** Has she finished speaking? Then take the next thing, or wait for them. */
  private settle() {
    const r = this.reply;
    if (!r || r.dropped || r.writing || r.voicing || r.played < r.sentences.length - 1) return;
    this.reply = undefined;
    this.ducked = this.paused = false;
    const next = this.queued.shift();
    if (next) return this.ask(next.text, next.note);
    this.d.send({ type: "state", state: "listening" });
    this.waitForThem();
  }

  private waitForThem() {
    clearTimeout(this.quietTimer);
    if (this.closed) return;
    this.quietTimer = setTimeout(() => this.end("quiet"), (this.o.quietS ?? 60) * 1000 * (this.waiting ? 3 : 1));
  }

  private end(reason: "bye" | "quiet" | "long") {
    if (this.closed) return;
    this.d.send({ type: "end", reason });
    this.close();
  }
}
