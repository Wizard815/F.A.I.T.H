import { parse, stringify } from "yaml";

/** GetLiveContext lists every exposed entity with its state. Where someone is never leaves
 *  through FAITH: people and trackers become home or away, and location sensors go.
 *  HA's integration (assist.py) does this too, but HA changes its result shape between
 *  versions (2026.12: {data: {result}}), so FAITH does it again on whatever comes back. */
const WHERE_NAME = /(geocoded|location|address|latitude|longitude|gps|\bzone\b)/i;

export function redactLiveText(text: string): string {
  if (!/domain:/.test(text)) return text;
  const nl = text.indexOf("\n");
  const head = nl >= 0 ? text.slice(0, nl) : "", rest = nl >= 0 ? text.slice(nl + 1) : text;
  let list: unknown;
  try { list = parse(rest); } catch { return head || "Live context left out: FAITH couldn't read it safely."; }
  if (!Array.isArray(list)) return head || "Live context left out: FAITH couldn't read it safely.";
  const out = list.flatMap((e: any) => {
    if (!e || typeof e !== "object") return [e];
    const names = [].concat(e.names ?? e.name ?? []).join(" ");
    if (e.domain === "person" || e.domain === "device_tracker") {
      const { attributes: _a, ...rest } = e;
      return [{ ...rest, state: e.state === "home" ? "home" : "away" }];
    }
    if (e.domain === "sensor" && WHERE_NAME.test(names)) return [];
    return [e];
  });
  return `${head}${head ? "\n" : ""}${stringify(out)}`;
}

/** The same on any result shape: a string, JSON text, or objects holding them. */
export function redactLive(v: unknown, depth = 0): unknown {
  if (depth > 6) return v;
  if (typeof v === "string") {
    const t = v.trim();
    if (t.startsWith("{") || t.startsWith("[")) { try { return JSON.stringify(redactLive(JSON.parse(t), depth + 1)); } catch { /* not JSON */ } }
    return redactLiveText(v);
  }
  if (Array.isArray(v)) return v.map((x) => redactLive(x, depth + 1));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, redactLive(x, depth + 1)]));
  return v;
}

export const isLiveContext = (name: string) => /^(?:[a-z0-9_]+__)*GetLiveContext$/.test(name);
