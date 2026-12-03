import type { Db } from "./db.js";
import { ModelError } from "./harness/llm.js";

/** The admin's "Model calls" switch. Off stops every call to the model server
 *  (chat, vision, speech in and out, the tool router's embeddings) before
 *  anything leaves FAITH, without stopping the container: sign-in, the board,
 *  approvals and the apps keep working. It is saved, so it stays off across
 *  restarts. One FAITH runs per process, so the switch is the process's. */
let off = false;

export const OFF_MESSAGE = "Model calls are switched off in FAITH, so she can't answer right now. An admin can turn them back on (Admin → Model calls).";

export function modelCallsOn() { return !off; }

/** Throws when model calls are off. Call it before any request to the model server. */
export function needModelCalls() {
  if (off) throw new ModelError(503, OFF_MESSAGE);
}

const KEY = "model_calls";
function table(db: Db) { db.exec("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)"); }

/** Apply the saved switch. startOff (FAITH_MODEL_CALLS=off) turns calls off and saves that. */
export function loadModelCalls(db: Db, startOff = false) {
  table(db);
  if (startOff) return setModelCalls(db, false);
  const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(KEY) as { value: string } | undefined;
  off = row?.value === "off";
}

export function setModelCalls(db: Db, on: boolean) {
  table(db);
  db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(KEY, on ? "on" : "off");
  off = !on;
}
