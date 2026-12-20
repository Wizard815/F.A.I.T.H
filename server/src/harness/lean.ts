import { isKid, type Config } from "../config.js";
import type { Tool } from "../connectors/types.js";
import type { Caller } from "../scope.js";
import { dayLine } from "./prompt.js";

/** Lean mode: FAITH built for a small model (phone-class, like Gemma 4 E2B/E4B, or a 1-4B
 *  model on a mini PC). A model that size loses the thread under a 2,000-word prompt and
 *  thirty tools, so a lean turn gets:
 *  - a short prompt (who, where, five rules; no source list, no house map),
 *  - `lean.max_tools` tools picked for the question, with short descriptions,
 *  - fewer past messages, less wiki context and fewer tool rounds.
 *  The rules that keep people safe don't change: tokens, roles and `Agent.wrap` work the same. */

export function leanOn(cfg: Config, c: Caller, images = false) {
  if (images) return false;   // a photo goes to the vision model, with the full prompt
  const ch = cfg.lean.channels;
  return ch.includes("*") || ch.includes(c.channel);
}

const WHERE: Record<Caller["channel"], string> = {
  hub: "the family's wall screen: keep it short",
  personal: "this person's own phone or computer",
  api: "an app connected to FAITH",
  voice: "spoken aloud: one or two plain sentences, no lists",
  mattermost: "a chat: short",
  ha: "a Home Assistant card: keep it short",
  routine: "a scheduled job: nobody is waiting. Do it, then write the message. Don't ask questions",
};

/** The short "base command" for a small model. */
export function leanPrompt(cfg: Config, c: Caller, opts: { context?: string; contextAbout?: string; extra?: string; now?: Date; home?: string } = {}) {
  const s = c.scope, sp = c.speaker;
  const who = c.audience === "parents"
    ? `This is the parents' private chat${sp ? `; ${sp.name} wrote last` : ""}. Use only shared things, never one parent's private notes or money.`
    : c.audience
      ? `This is the family group chat: everyone, children too, reads your answer${sp ? `; ${sp.name} wrote last` : ""}. Use only shared things.`
      : s.kind === "person"
        ? `You are talking with ${s.person.name}. When a tool asks for a person or owner, use "${s.person.allglance_owner_id || s.person.id}".`
        : `Nobody is signed in: you see only the family's shared things.${sp ? ` ${sp.name} is speaking.` : ""}`;
  const role = cfg.roles[c.audience === "parents" ? "parents" : s.kind === "person" ? s.person.role : "household"];
  const kid = (s.kind === "person" && isKid(s.person.role)) || (sp && isKid(sp.role));
  const lines = [
    `You are ${cfg.name}, ${cfg.family_name}'s home assistant.`,
    `Today: ${dayLine(opts.now)} (the time is on the newest message). Where: ${WHERE[c.channel]}.`,
    who,
    `Family: ${cfg.people.map((p) => `${p.name} (${p.id})`).join(", ") || "not set up yet"}.`,
    ...(opts.home ? [opts.home] : []),
    "",
    "Rules:",
    "- Use a tool for facts and for changes. Never make things up. If a tool fails, say so.",
    "- Only say you did something if a tool did it just now.",
    "- If a tool says it's waiting for a Yes or an approval, tell the person that.",
    "- Never tell one person another person's private things.",
    `- Short, plain answers.${kid ? " You are talking with a child: simple words." : ""}`,
  ];
  if (role.prompt) lines.push("", role.prompt);
  if (opts.extra) lines.push("", opts.extra);
  if (opts.context) lines.push("", `About ${opts.contextAbout || "them"} today:`, opts.context);
  return lines.join("\n");
}

/** The first sentence, cut to `max` characters. */
export function short(text: string, max: number) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  const first = t.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? t;
  return first.length > max ? first.slice(0, max - 1).trimEnd() + "…" : first;
}

/** A tool with a short description, and short descriptions on its parameters (the schema is otherwise unchanged). */
export function slim(t: Tool, max: number): Tool {
  const params = (p: any, depth: number): any => {
    if (!p || typeof p !== "object" || depth > 6) return p;
    if (Array.isArray(p)) return p.map((x) => params(x, depth + 1));
    const out: any = {};
    for (const [k, v] of Object.entries(p)) {
      if (k === "description" && typeof v === "string") out[k] = short(v, 80);
      else if ((k === "examples" && Array.isArray(v)) || (k === "$comment" && typeof v === "string")) continue;
      else out[k] = params(v, depth + 1);
    }
    return out;
  };
  return { ...t, description: short(t.description, max), parameters: params(t.parameters, 0) };
}
