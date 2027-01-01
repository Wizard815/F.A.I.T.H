/** custom:faith-live-card: tap once, then just talk. Talk over her any time. */
import { useEffect, useRef, useState } from "react";
import type { Api, CardConfig, Hass } from "./bridge";
import { Emblem, type EmblemState } from "../emblem/Emblem";
import { LiveTalk, type LiveView } from "./liveClient";

const WORDS = { starting: "Getting the microphone…", listening: "I'm listening", thinking: "Thinking…", speaking: "Talk over me any time", ended: "Tap to talk" } as const;
const EMBLEM: Record<LiveView["state"], EmblemState> = { starting: "thinking", listening: "listening", thinking: "thinking", speaking: "speaking", ended: "idle" };
const IDLE: LiveView = { state: "ended", heard: "", saying: "", note: "" };

export function LiveCard({ api, config }: { api: Api; config: CardConfig }) {
  const [view, setView] = useState<LiveView>(IDLE);
  const talk = useRef<LiveTalk>();
  const end = () => { talk.current?.stop(); talk.current = undefined; };
  useEffect(() => end, []);
  // "Hey Faith" takes over: the tablet's own app is now listening, and two of her would talk at once.
  const wake = api.hass()?.states?.["sensor.faith_voice_state"] as { state: string; last_updated?: string; attributes?: { user_id?: string } } | undefined;
  const seen = useRef(wake?.last_updated);
  useEffect(() => {
    if (!wake || wake.last_updated === seen.current) return;
    seen.current = wake.last_updated;
    if (wake.state === "listening" && (!wake.attributes?.user_id || wake.attributes.user_id === api.user?.id)) end();
  }, [wake?.last_updated]);

  const start = () => {
    const hass = api.hass() as Hass | undefined;
    if (!hass) return;
    hass.auth?.external?.fireMessage({ type: "faith/stop_assist" });   // the app's own conversation, if one is going
    const t = new LiveTalk(hass, (v) => { if (talk.current === t) setView(v); });
    talk.current = t;
    setView({ ...IDLE, state: "starting" });
    t.start().catch((e) => {
      const why = e?.name === "NotAllowedError" ? "Allow the microphone for Home Assistant on this screen." : e?.message || "I couldn't start listening.";
      t.stop(why);
    });
  };
  const live = view.state !== "ended";
  const tap = () => (!live ? start() : view.state === "speaking" ? talk.current?.hush() : end());

  return (
    <ha-card>
      <div className="talk">
        <button type="button" className="livebtn" onClick={tap} aria-label={!live ? "Start talking with FAITH" : view.state === "speaking" ? "Stop her talking" : "End the conversation"}>
          <Emblem size={(config as any).size ?? 160} tone={api.dark ? "dark" : "light"} state={EMBLEM[view.state]} />
        </button>
        <div className="meta" role="status">{WORDS[view.state]}</div>
        {view.heard && live && <div className="meta">“{view.heard}”</div>}
        <div className="talk-quote" aria-live="polite">{view.saying || view.note}</div>
        {live && <button type="button" onClick={end}>End</button>}
      </div>
    </ha-card>
  );
}
