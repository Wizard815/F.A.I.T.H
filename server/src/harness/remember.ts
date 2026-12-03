import type { Tool } from "../connectors/types.js";

/** "Remember my project is due Friday": a request to write something down.
 *  Local models often answer "noted" without calling the wiki at all (every
 *  model in the lab's first month did), so FAITH spots the request in code,
 *  makes sure the save tool is offered, and holds the model to it.
 *
 *  It counts only when "remember" (or "don't forget", "make a note", ...) is
 *  the request: at the start of a sentence, after "please"/"can you"/the
 *  assistant's name, never "do you remember ..." or "remember when ...". */
export function wantsRemembering(text: string, name = "faith") {
  const who = name.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim() || "faith";
  const lead = `(?:^|[.!?,;:\\n]\\s*|\\b(?:please|pls|can you|could you|would you|will you|${who}|faith)\\s+)`;
  const ask = "(?:remember|don'?t forget|do not forget|make a note|note (?:that|down|this|it)|write (?:that|this|it) down|keep in mind)";
  return new RegExp(`${lead}(?:please\\s+)?${ask}\\b(?!\\s+(?:when|what|how|if|whether|who|where|why|which)\\b)`, "i").test(text.trim());
}

/** The tool that writes a note to the person's own wiki notes (memory_log, else memory_capture), whatever its prefix. */
export function memoryTool(tools: Tool[]) {
  return tools.find((t) => t.write && /(^|_)memory_log$/.test(t.name)) ?? tools.find((t) => t.write && /(^|_)memory_capture$/.test(t.name));
}

/** Said in the prompt for this turn, and again if the model stops without saving. */
export const rememberLine = (tool: string) =>
  `They asked you to remember something. Save it now with ${tool} (in the notes of whoever told you; section "follow_ups" for a date or something to do, else "decisions"), even if a note like it is already there. Then say in one short line what you saved.`;
export const rememberNudge = (tool: string) =>
  `(FAITH: nothing was saved yet. Call ${tool} now with what they asked you to remember. Don't say it's noted until the tool has saved it.)`;
