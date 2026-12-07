/** Headers for every model call. Argos (docs/kb/guides/routing/apps-and-the-scheduler.md)
 *  shows usage and applies rules per app by X-Argos-App, and its scheduler reads
 *  X-Argos-Priority: "low" never makes it unload another app's model, the call
 *  waits for room instead. FAITH sends low for work nobody is reading along with
 *  (project threads, a turn that went to the background). Other OpenAI-compatible
 *  servers ignore both headers. */
export function modelHeaders(key?: string, o: { background?: boolean } = {}): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "X-Argos-App": "FAITH",
    ...(o.background ? { "X-Argos-Priority": "low" } : {}),
    ...(key ? { Authorization: `Bearer ${key}` } : {}),
  };
}
