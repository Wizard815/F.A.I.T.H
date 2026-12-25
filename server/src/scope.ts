import type { Config, Person, PolicyName } from "./config.js";

/** Whose eyes a request has. Household = nobody signed in: the blanket family
 *  tokens, which the backends themselves stop from reading anyone's private
 *  things. Person = one signed-in member: their own tokens. */
export type Scope = { kind: "household" } | { kind: "person"; person: Person };

/** Where the request comes from. Confirmations need someone who can answer
 *  (a screen, or a Mattermost chat where they reply "yes"). */
export type Channel = "hub" | "personal" | "api" | "voice" | "mattermost" | "ha" | "routine";

export type Caller = {
  scope: Scope;
  channel: Channel;
  deviceId?: string;
  /** Home Assistant's device id for the satellite or phone the request came from (Assist knows its room and timers). */
  haDevice?: string;
  sessionHash?: string;
  label: string;           // for logs: "wizard on kitchen", "household on kitchen", "token:ha"
  /** Group chats: who wrote the message. The scope stays "household" because
   *  everyone in the chat reads the answer; the speaker only decides whose
   *  changes need approval. */
  speaker?: Person;
  /** Known by voice and face together (a screen's voice_and_face), not signed in: their own view
   *  for this question, but nothing that waits for a Yes. */
  byVoiceAndFace?: boolean;
  /** A screen bound to a group (hub.devices[].group), nobody signed in: the household view, but with
   *  that group's shared tokens where a source has them (group_token_env), else the household's. */
  group?: string;
  /** That group is a guest group (groups[].guest: relatives FAITH doesn't know): the guest policy, the
   *  group's own tokens only (never the household's), and no changes. See guestCaller. */
  guest?: boolean;
  /** Group chats: who reads the answer. */
  audience?: "family" | "parents";
  /** A family project's background work (projects/): its coordinator's turn, or one of its threads.
   *  Threads get no project tools, so a thread can't start more threads. */
  /** Background project work. `throwaway`: a thread that keeps nothing, so it gets no write tools. */
  work?: { project: string; thread?: string; depth: number; throwaway?: boolean };
  /** A token or /mcp link that narrows FAITH's sources (an own-tools token, ?connectors=, ?skip=,
   *  ?skip_tools=). It holds for everything this caller does, faith_ask and /v1/chat/completions
   *  included, so a question in plain words can't reach a source the link leaves out. */
  link?: Link;
};
export type Link = { only: string[] | null; skip: string[]; skipTools: string[]; own: boolean };

/** The role policy that applies: the parents' chat has its own. */
export const policyOf = (c: Caller): PolicyName => (c.guest && c.scope.kind === "household" ? "guest" : c.audience === "parents" ? "parents" : policyName(c.scope));

/** The group fields for a shared screen's caller: its group, and guest when that group is a guest group. */
export const groupOf = (cfg: Config, group: string | undefined): { group?: string; guest?: boolean } =>
  group ? { group, ...(cfg.groups.find((g) => g.id === group)?.guest ? { guest: true } : {}) } : {};

export const policyName = (s: Scope): PolicyName => (s.kind === "person" ? s.person.role : "household");
export const scopeKey = (s: Scope) => (s.kind === "person" ? `person:${s.person.id}` : "household");
export const who = (s: Scope) => (s.kind === "person" ? s.person.id : "household");

/** Who is speaking on a shared channel, for logs and approval requests:
 *  "Sam in the family chat" (Mattermost), or "Sam (by voice)" (a screen or satellite). */
export const speakerLabel = (c: Caller, by: "id" | "name" = "name") => {
  if (!c.speaker) return undefined;
  const n = by === "id" ? c.speaker.id : c.speaker.name;
  return c.channel === "mattermost" ? `${n} in the ${c.audience} chat` : `${n} (by voice)`;
};

export function personById(cfg: Config, id: string | undefined | null) {
  return id ? cfg.people.find((p) => p.id === id) : undefined;
}
