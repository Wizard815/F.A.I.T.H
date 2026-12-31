/** `GET /api/ha/live` (websocket): a live conversation, relayed by Home Assistant for a screen.
 *  It asks with HA's own token and the HA user, so a screen hears only what its cards may see.
 *  Binary messages are sound (16 kHz mono 16-bit); text messages are JSON (session.ts). */
import websocket from "@fastify/websocket";
import type { FastifyBaseLogger, FastifyInstance, FastifyRequest } from "fastify";
import type { Config } from "../config.js";
import { envValue } from "../config.js";
import { modelHeaders } from "../harness/argos.js";
import type { Caller } from "../scope.js";
import { synthesize, transcribe, wav, speakable } from "../speech.js";
import { RATE } from "./hearing.js";
import { LiveSession, type Decision, type FromDevice } from "./session.js";

/** Said to the model on every live turn: it's a conversation, not an announcement. */
export const LIVE_STYLE = "This is a live spoken conversation and they can talk over you. Talk like a person: one to three short sentences, plain words, no lists. " +
  "If there is a lot to tell, give the first part and ask if they want the rest.";
const MAX_SESSIONS = 4;

export type LiveRouteDeps = {
  cfg: () => Config; env: NodeJS.ProcessEnv; log: FastifyBaseLogger; needModelCalls: () => void;
  caller: (req: FastifyRequest) => Caller;
  converse: (req: FastifyRequest, body: object, onText: (d: string) => void, live: { signal: AbortSignal; onTool: () => void; note?: string }) => Promise<void>;
  cutOff: (req: FastifyRequest, user: string | undefined, extId: string, o: { text: string; heard: string; saved: boolean }) => void;
};

/** A new question while she has much left to say: stop, finish first, or work it in. */
export async function decide(cfg: Config, env: NodeJS.ProcessEnv, o: { asked: string; saying: string; left: string; heard: string }): Promise<Decision> {
  const model = cfg.lean.model || cfg.model.model;
  const r = await fetch(`${cfg.model.base_url}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(2500), headers: modelHeaders(envValue(cfg.model.api_key_env, env)),
    body: JSON.stringify({ model, temperature: 0, max_tokens: 8, chat_template_kwargs: { enable_thinking: false }, messages: [
      { role: "system", content: "You are talking out loud and someone spoke over you. Reply with one word. STOP: what they said can't wait, or your answer no longer matters. FINISH: the rest is short or important, say it first and answer after. FOLD: finish your sentence, then answer them." },
      { role: "user", content: `They asked: ${o.asked}\nYou have said: ${o.saying}\nStill to say: ${o.left || "(still writing)"}\nThey now said: ${o.heard}` },
    ] }),
  });
  if (!r.ok) throw new Error(`model answered ${r.status}`);
  const word = /\b(STOP|FINISH|FOLD)\b/i.exec(String(((await r.json()) as any)?.choices?.[0]?.message?.content ?? ""))?.[1]?.toLowerCase();
  return (word as Decision) || "fold";
}

export function registerLive(app: FastifyInstance, d: LiveRouteDeps) {
  let open = 0;
  app.register(async (scope) => {
    await scope.register(websocket, { options: { maxPayload: 256 * 1024 } });
    scope.get("/api/ha/live", { websocket: true, preValidation: async (req) => { d.caller(req); d.needModelCalls(); } }, (socket, req) => {
      if (open >= MAX_SESSIONS) { socket.send(JSON.stringify({ type: "error", message: "Too many live conversations are open." })); socket.close(1013); return; }
      open++;
      const q = req.query as { user_id?: string; conversation_id?: string };
      const user = q.user_id && /^[A-Za-z0-9_-]{1,64}$/.test(q.user_id) ? q.user_id : undefined;
      const conversation = q.conversation_id && /^[A-Za-z0-9_-]{1,64}$/.test(q.conversation_id) ? q.conversation_id : `live-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      const live = d.cfg().live;
      const session = new LiveSession({
        send: (m) => {
          if (socket.readyState !== socket.OPEN) return;
          socket.send(JSON.stringify(m));
          if (m.type === "end") socket.close(1000);
        },
        transcribe: (pcm) => transcribe(d.cfg(), d.env, wav(pcm, RATE, 2, 1), "audio/wav"),
        voice: (text) => synthesize(d.cfg(), d.env, speakable(text), "mp3"),
        answer: ({ text, note, signal, onText, onTool }) => d.converse(req, { text, user_id: user, conversation_id: conversation }, onText, { signal, onTool, note: [LIVE_STYLE, note].filter(Boolean).join("\n") }),
        cutOff: (o) => d.cutOff(req, user, `ha:${conversation}`, o),
        ...(live.decide_with_model ? { decide: (o) => decide(d.cfg(), d.env, o) } : {}),
        log: (msg, o) => d.log.warn(o ?? {}, msg),
      }, { endMs: live.end_ms, quietS: live.quiet_s });
      socket.on("message", (data: Buffer, binary: boolean) => {
        if (binary) return session.audio(data);
        try {
          const m = JSON.parse(data.toString()) as FromDevice;
          if (m.type === "stop" || ((m.type === "playing" || m.type === "played") && Number.isInteger(m.reply) && Number.isInteger(m.seq))) session.from(m);
        } catch { /* not ours */ }
      });
      socket.on("close", () => { open--; session.close(); });
      socket.on("error", () => socket.terminate());
    });
  });
}
