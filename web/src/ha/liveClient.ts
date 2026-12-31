/** A live conversation from a dashboard (docs/live-talk.md): the microphone stays open over Home
 *  Assistant's websocket, FAITH's answer arrives a sentence at a time, and talking over her turns her
 *  down, pauses her or stops her. FAITH decides which; this only does as it's told. */
import type { Hass } from "./bridge";

export type LiveState = "starting" | "listening" | "thinking" | "speaking" | "ended";
export type LiveView = { state: LiveState; heard: string; saying: string; note: string };
type Say = { reply: number; seq: number; text: string; audio: string; mime: string };

const DUCKED = 0.15;
export const ENDED: Record<string, string> = { bye: "Bye for now.", quiet: "I'll be here. Tap to talk again.", long: "That was a long one. Tap to talk again." };

/** The sentences waiting to be spoken, played one at a time. The device says which one it's on,
 *  so FAITH knows how much was actually heard. */
export class Speaker {
  private queue: Say[] = [];
  private now?: { say: Say; audio: HTMLAudioElement };
  private volume = 1;
  private held = false;
  constructor(private report: (type: "playing" | "played", say: Say) => void, private showing: (text: string) => void,
    private make: (src: string) => HTMLAudioElement = (src) => new Audio(src)) {}
  add(say: Say) { this.queue.push(say); this.next(); }
  duck() { this.volume = DUCKED; if (this.now) this.now.audio.volume = DUCKED; }
  unduck() { this.volume = 1; if (this.now) this.now.audio.volume = 1; }
  pause() { this.held = true; this.now?.audio.pause(); }
  resume() {
    this.held = false;
    this.unduck();
    if (this.now) void this.now.audio.play().catch(() => this.finished());
    else this.next();
  }
  hush() {
    this.queue = [];
    this.held = false;
    this.volume = 1;
    if (this.now) { this.now.audio.onended = this.now.audio.onerror = null; this.now.audio.pause(); this.now = undefined; }
    this.showing("");
  }
  dropAfter(reply: number, seq: number) { this.queue = this.queue.filter((s) => s.reply !== reply || s.seq <= seq); }
  private next() {
    if (this.now || this.held) return;
    const say = this.queue.shift();
    if (!say) return;
    const audio = this.make(`data:${say.mime};base64,${say.audio}`);
    audio.volume = this.volume;
    this.now = { say, audio };
    audio.onended = audio.onerror = () => this.finished();
    this.showing(say.text);
    this.report("playing", say);
    void audio.play().catch(() => this.finished());
  }
  private finished() {
    const done = this.now;
    if (!done) return;
    done.audio.onended = done.audio.onerror = null;
    this.now = undefined;
    this.report("played", done.say);
    this.next();
  }
}

export class LiveTalk {
  private view: LiveView = { state: "starting", heard: "", saying: "", note: "" };
  private stream?: MediaStream;
  private ctx?: AudioContext;
  private unsubscribe?: () => unknown;
  private handler?: number;
  private over = false;
  private speaker = new Speaker(
    (type, say) => this.control({ type, reply: say.reply, seq: say.seq }),
    (saying) => this.set({ saying }));

  constructor(private hass: Hass, private changed: (v: LiveView) => void, private conversationId?: string) {}

  async start() {
    const conn = this.hass.connection;
    if (!conn) throw new Error("Home Assistant isn't ready yet.");
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("This screen can't use a microphone here. Open Home Assistant over https.");
    // Echo cancelling is what keeps her from interrupting herself.
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (this.over) return this.closeMic();
    this.ctx = new AudioContext({ sampleRate: 16000 });
    const source = this.ctx.createMediaStreamSource(this.stream);
    const proc = this.ctx.createScriptProcessor(1024, 1, 1);
    proc.onaudioprocess = (e) => {
      if (this.over || this.handler === undefined) return;
      const f = e.inputBuffer.getChannelData(0);
      const pcm = new DataView(new ArrayBuffer(f.length * 2));
      for (let i = 0; i < f.length; i++) { const s = Math.max(-1, Math.min(1, f[i])); pcm.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
      this.send(0, new Uint8Array(pcm.buffer));
    };
    source.connect(proc);
    proc.connect(this.ctx.destination);
    this.unsubscribe = await conn.subscribeMessage((e: any) => this.on(e), { type: "faith/live", ...(this.conversationId ? { conversation_id: this.conversationId } : {}) }, { resubscribe: false });
    if (this.over) this.release();
  }

  /** Tapping while she talks: stop her and keep listening. */
  hush() { this.speaker.hush(); this.control({ type: "stop" }); }

  stop(note = "") {
    if (this.over) return;
    this.over = true;
    this.speaker.hush();
    this.closeMic();
    this.release();
    this.set({ state: "ended", note });
  }

  private on(e: any) {
    if (this.over) return;
    switch (e.type) {
      case "ready": this.handler = e.handler_id; break;
      case "state": this.set({ state: e.state, note: "" }); break;
      case "heard": if (e.meant !== "echo" && e.meant !== "backchannel") this.set({ heard: e.text }); break;
      case "say": this.speaker.add(e); break;
      case "duck": this.speaker.duck(); break;
      case "unduck": this.speaker.unduck(); break;
      case "pause": this.speaker.pause(); break;
      case "resume": this.speaker.resume(); break;
      case "hush": this.speaker.hush(); break;
      case "drop_after": this.speaker.dropAfter(e.reply, e.seq); break;
      case "error": this.set({ note: e.message }); break;
      case "end": this.stop(ENDED[e.reason] ?? ""); break;
      case "closed": this.stop("The conversation dropped. Tap to start again."); break;
    }
  }
  private control(o: object) { this.send(1, new TextEncoder().encode(JSON.stringify(o))); }
  /** HA's binary messages: the handler's number, then our own "sound or control" byte. */
  private send(kind: 0 | 1, body: Uint8Array) {
    const socket = this.hass.connection?.socket;
    if (this.handler === undefined || !socket || socket.readyState !== 1) return;
    const out = new Uint8Array(2 + body.length);
    out[0] = this.handler; out[1] = kind; out.set(body, 2);
    socket.send(out);
  }
  private set(v: Partial<LiveView>) { this.view = { ...this.view, ...v }; this.changed(this.view); }
  private closeMic() {
    this.stream?.getTracks().forEach((t) => t.stop());
    void this.ctx?.close().catch(() => {});
    this.stream = this.ctx = undefined;
  }
  private release() {
    const u = this.unsubscribe;
    this.unsubscribe = undefined;
    this.handler = undefined;
    if (u) void Promise.resolve(u()).catch(() => {});
  }
}
