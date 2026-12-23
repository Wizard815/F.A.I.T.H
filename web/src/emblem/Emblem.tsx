import { useEffect, useRef } from "react";
import { EmblemRenderer, type EmblemState, type EmblemTone } from "./renderer";

export type { EmblemState, EmblemTone };

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** What the rings mean, in words. */
export const WORKING = { 1: "", 2: ", small model", 3: ", big model" } as const;

/** FAITH's emblem as a square canvas. `state` shows what the agent is doing. */
export function Emblem({ size = 160, state = "idle", level, tone = "dark", still, className, rings = 1, jobs = 0 }: { size?: number; state?: EmblemState; level?: number | (() => number | undefined); tone?: EmblemTone; still?: boolean; className?: string; rings?: 1 | 2 | 3; jobs?: number }) {
  const ref = useRef<HTMLCanvasElement>(null), r = useRef<EmblemRenderer>();
  useEffect(() => {
    r.current = new EmblemRenderer(ref.current!, { state, level, tone, rings, jobs, still: still ?? reduced() });
    return () => r.current?.destroy();
  }, []);
  useEffect(() => { r.current?.set({ state, level, tone, rings, jobs, still: still ?? reduced() }); }, [state, level, tone, still, rings, jobs]);
  return <canvas ref={ref} className={className} style={{ width: size, height: size, display: "block" }} role="img" aria-label={`FAITH (${state}${state === "thinking" ? WORKING[rings] : ""})`} />;
}
