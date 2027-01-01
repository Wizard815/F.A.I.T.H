import { readFileSync, existsSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { parse } from "yaml";

/** Tiers a family member can have (docs/setup.md, "Who can do what"):
 *   admin     runs FAITH; everything a parent can do, plus the admin page
 *   parent    a grown-up: their own things, approves the kids' and the shared screen's changes
 *   kid-pro   a teenager: their own notes and photos, shopping adds, a few more devices
 *   kid-lite  a young child (about six): lights, media and fans; most changes wait for a parent
 *  Old names still load: "adult" is parent, "child" is kid-lite (the safer kid tier).
 *  "household" is not a role a person has: it is the policy used when nobody is
 *  signed in (the shared hub view). */
export type Role = "admin" | "parent" | "kid-pro" | "kid-lite";
/** "parents" is the policy of the parents-only group chat (only admins and parents read it). */
export type PolicyName = Role | "household" | "parents" | "guest";
export const ROLES: Role[] = ["admin", "parent", "kid-pro", "kid-lite"];
export const POLICIES: PolicyName[] = [...ROLES, "household", "parents", "guest"];
export const KID_ROLES: Role[] = ["kid-pro", "kid-lite"];
/** Both kid tiers. Every children-only rule checks this, never one tier's name. */
export const isKid = (r: string | undefined | null): boolean => r === "kid-pro" || r === "kid-lite";
/** Old and loose spellings of a person's role. "child" is the safer kid tier. */
const ROLE_ALIASES: Record<string, Role> = { adult: "parent", grownup: "parent", child: "kid-lite", kid_lite: "kid-lite", kidlite: "kid-lite", kid_pro: "kid-pro", kidpro: "kid-pro", teen: "kid-pro" };
export function roleOf(v: unknown): Role | undefined {
  const r = String(v ?? "").trim().toLowerCase();
  return (ROLES as string[]).includes(r) ? (r as Role) : ROLE_ALIASES[r];
}
/** A list of who may use something (connector roles, camera who, cards, apps, skills).
 *  There "child" and "kids" mean both kid tiers: what a child could use, a teen can too. */
export function policyList(v: unknown, where: string): PolicyName[] {
  const out: PolicyName[] = [];
  for (const x of list(v)) {
    const k = x.trim().toLowerCase();
    const add = k === "child" || k === "kids" ? KID_ROLES : (POLICIES as string[]).includes(k) ? [k as PolicyName] : roleOf(k) ? [roleOf(k)!] : null;
    if (!add) throw new ConfigError(`${where}: "${x}" isn't a role. Use ${POLICIES.join(", ")} (or kids for both kid tiers).`);
    for (const a of add) if (!out.includes(a)) out.push(a);
  }
  return out;
}
/** Never for either kid tier, whatever roles: says: locks, the alarm, covers and the garage. */
export const KID_NEVER_DOMAINS = ["lock", "alarm_control_panel", "cover", "garage_door"];
/** Never for either kid tier, whatever roles: says: money. */
export const KID_NEVER_TOOLS = ["coinpile_*", "firefly_*"];

export type Person = {
  id: string;                 // same id as the wiki's schema/family.md member
  name: string;
  role: Role;
  color?: string;
  allglance_owner_id?: string; // ALLGlance roster id (allglance_list_users), if it differs from id
  ha_user_id?: string;         // Home Assistant user id: Assist requests from this HA user act as this person
  face_names?: string[];       // names a camera face-recognition sensor reports for this person
  omi_uid?: string;            // their Omi account's uid: only their own Omi's webhook is accepted for them
  immich_user?: string;        // their Immich account's email: FAITH checks IMMICH_KEY_<ID> is that account
  hermes_profile?: string;     // Hermes profile to use for this person (defaults to id)
  firefly_account?: string;    // the kid's card: their Firefly III asset account (id or exact name)
  ha_person?: string;          // their HA person entity, for who's home (default person.<id>; "" turns it off)
  mattermost_username?: string; // their Mattermost account: their DMs with FAITH act as them
  ha_notify?: string[];         // HA notify services for their phone, e.g. notify.mobile_app_wizard_phone
  speaker?: string;             // where their routines are said aloud: assist_satellite.*, notify.* (Fully Kiosk TTS) or media_player.*
  speaker_tts?: string;         // the HA voice for a media_player speaker, e.g. tts.piper
  cards?: string[];             // their dashboard cards, in order (ids from dashboard.cards); default: all
  authentik?: string;           // their Authentik username, for sign-in through the gated proxy (default: id)
};

export type McpConnector = {
  id: string; type: "mcp"; url: string;
  url_env?: string;              // the address from an env var instead (servers whose URL is the secret, like ha-mcp's)
  auth?: "token" | "none";       // "none": the server needs no token (then limit it with roles:)
  household_token_env?: string;  // the blanket family token: shared things only
  person_token_env?: string;     // per-person token, e.g. WIKI_TOKEN_{ID}: that person's private things too
  parents_token_env?: string;    // optional: what the parents-only chat may see (defaults to the household token)
  /** optional: a shared token per group (groups:), e.g. WIKI_TOKEN_GROUP_{ID}: what a screen bound to
   *  that group shows when nobody's signed in (the wiki's shared agent that reads groups/<id>/). */
  group_token_env?: string;
  tools?: string[];              // globs of the server's tool names to offer the model (default: all)
  roles?: PolicyName[];          // who gets this connector at all (default: everyone)
  prefix?: string;               // tool name prefix (default "<id>_", skipped when the name already has it)
  description?: string;          // one line for the model: what this source is
  /** Tools whose `person` argument FAITH sets to whoever is telling it (the signed-in person, or the
   *  speaker in a group chat or by voice), e.g. the wiki's memory_log: a note goes in the teller's own
   *  notes, never someone else's. "household" is kept. */
  teller_tools?: string[];
  /** Globs of tools always offered, whatever the question (the router doesn't drop them). */
  always?: string[];
  /** Check each token with the server's whoami before using it (the wiki: a person's view gets only
   *  their own token, a shared view a shared agent's, never the master key). Default: whenever the
   *  server has a whoami that says whose token it is. false turns it off; true insists on it. */
  check_identity?: boolean;
  /** What this source returns was heard, not said to FAITH (Omi's recordings: other people, the TV).
   *  Like a video's sound, it's context: any change later in that turn waits for the person's own Yes. */
  heard?: boolean;
};
export type HomeAssistantConnector = {
  id: string; type: "homeassistant"; url: string;
  token_env: string;               // long-lived token of a non-admin HA user for FAITH (household)
  person_token_env?: string;       // optional per-person HA tokens so HA's logbook shows who did it
  expose: { domains: string[]; entities: string[]; exclude: string[] };
  confirm_domains: string[];       // actions on these always wait for an on-screen Yes
  shopping_lists: string[];        // todo.* entities (Mealie's shopping lists appear as these)
  meal_calendars: string[];        // calendar.* entities (Mealie's meal plan appears as these)
  mealie_config_entry_id?: string; // enables meal_plan / recipes_search through HA's Mealie actions
  trust_ha_users: boolean;         // Assist from a mapped HA user acts as that person (else household)
  /** Use HA's own Assist API through the FAITH integration (0.4+): its house overview, areas,
   *  aliases and intents, limited by HA's "Expose to Assist" list. Replaces home_find/state/control. */
  assist_api: boolean;
  /** Simple commands ("turn off the kitchen light") go to HA's own sentence matcher
   *  first, with FAITH's rules checked on what it would touch: no model, so it's instant.
   *  Needs assist_api. Default on with it. */
  fast_path: boolean;
  /** Cameras FAITH may look through (camera_look), and who may ask. A camera isn't
   *  reachable unless it's listed here. */
  cameras: { entity: string; name: string; who: PolicyName[];
    /** HA's face recognition for this camera (Frigate, Double Take): a sensor whose state is the name it saw. */
    face_entity?: string }[];
  /** The family's calendars (calendar.* entities) for the wall calendar (docs/wall.md) and the
   *  calendar_events / calendar_add tools. A calendar isn't shown unless it's listed here. */
  calendars: WallCalendar[];
  roles?: PolicyName[];
};
/** One calendar on the wall. `person` gives it that person's colour; `private` shows it only to
 *  that person, signed in; `countdown` lists its all-day days as countdowns; `add` lets FAITH add to it. */
export type WallCalendar = { entity: string; name: string; person?: string; color?: string; private: boolean; countdown: boolean; add: boolean };
export type HermesConnector = {
  id: string; type: "hermes"; url: string; model: string;
  key_env?: string;                // HERMES_API_KEY_{PROFILE}: each profile's own API_SERVER_KEY (Hermes refuses a shared one)
  household_profile?: string;      // profile for the household view; unset = no Hermes when nobody is signed in
  parents_profile?: string;        // with projects_only: the Parents project's profile; unset = no Hermes there
  projects_only?: boolean;         // only project threads and coordinators get it, never a chat (FAITH's own Hermes)
  owner?: string;                  // only this person gets it (e.g. the admin's own Hermes cluster)
  roles?: PolicyName[];
};
export type StudioConnector = {
  id: string; type: "studio"; url: string;
  user_env: string;              // per-person Studio account, e.g. STUDIO_USER_{ID}
  password_env: string;          // e.g. STUDIO_PASSWORD_{ID}
  owner?: string;                // only this person links Studio, with one account (STUDIO_USER, STUDIO_PASSWORD)
  roles?: PolicyName[];
};
export type MealieConnector = {
  id: string; type: "mealie"; url: string;
  token_env: string;             // a Mealie API token (profile > API Tokens), e.g. MEALIE_TOKEN
  roles?: PolicyName[];
};
export type ImmichConnector = {
  id: string; type: "immich"; url: string;
  public_url?: string;           // Immich's address for people (links), e.g. https://photos.example.org
  person_key_env: string;        // each person's own Immich API key, e.g. IMMICH_KEY_{ID}
  household_key_env?: string;    // a family account's key for the shared screens (none: no photos there)
  parents_key_env?: string;      // the parents chat's (default: household_key_env)
  share_days: number;            // how long a share link works by default
  roles?: PolicyName[];
};
export type HomeboxConnector = {
  id: string; type: "homebox"; url: string;
  user_env: string;              // the household's Homebox account (email), e.g. HOMEBOX_USER
  password_env: string;          // e.g. HOMEBOX_PASSWORD
  token_env?: string;            // or a ready token instead of the login
  private_tags: string[];        // items with one of these tags are for grown-ups only (default: private)
  roles?: PolicyName[];
};
/** FAITH's helper on another PC (faith-remote): it dials in and offers that PC's own MCP servers.
 *  Tokens work as for an mcp connector: each view's token decides, on the remote, which tools it gets. */
export type RemoteConnector = {
  id: string; type: "remote"; url: string;   // url is internal (remote://<id>); the remote calls in
  link_token_env: string;        // the remote's own token for dialing in (FAITH_REMOTE_LINK_{ID}); tools need the view tokens too
  household_token_env?: string;  // as mcp: what the shared view may use there
  person_token_env?: string;     // e.g. PC2_TOKEN_{ID}
  parents_token_env?: string;
  tools?: string[];
  roles?: PolicyName[];
  prefix?: string;
  description?: string;
  always?: string[];
};
export type Connector = RemoteConnector | McpConnector | HomeAssistantConnector | HermesConnector | StudioConnector | MealieConnector | ImmichConnector | HomeboxConnector;

/** An app on the family homepage (the launcher). */
export type AppLink = { id: string; name: string; url: string; icon?: string; who: "anyone" | "person"; roles?: PolicyName[]; people?: string[] };

export type RolePolicy = {
  connectors?: string[];     // only these connectors (default: all that allow the role)
  deny_tools?: string[];     // globs of FAITH tool names
  /** allow: changes happen; allowlist: only allow_writes; deny: none;
   *  approve: changes wait until a family member approves them (the household view's default). */
  writes: "allow" | "allowlist" | "deny" | "approve";
  allow_writes: string[];    // globs, used when writes = allowlist
  /** globs, used when writes = allowlist: these aren't refused, they wait for a parent's
   *  approval and then run with the household's tokens (shared things only, like the shopping list). */
  approve_writes: string[];
  approve_skip: string[];    // globs that skip approval when writes = approve (e.g. shopping_add)
  ha_domains?: string[];     // Home Assistant domains this role may control (default: all exposed)
  ha_entities?: string[];    // or exact entities / globs
  prompt?: string;           // extra system prompt lines for this role
};

export type HubDevice = {
  id: string; name: string;
  /** The HA account that is this tablet (a kiosk user). Signed in as it, the tablet counts as this
   *  screen without typing a pairing code. Only that one HA account counts, and only through HA's token. */
  ha_user_id?: string;
  /** Who may sign in on this screen (person ids), and whose faces and voices it matches. Unset: everyone in
   *  people (or the group's members, with group:). []: nobody signs in (a family-only tablet). */
  people?: string[];
  presence_entity?: string;  // e.g. binary_sensor.kitchen_person_occupancy (camera or mmWave)
  face_entity?: string;      // e.g. sensor.kitchen_last_face (Frigate face recognition / Double Take)
  /** FAITH's own face ID (face_id:): "card" = the FAITH card on this tablet sends front-camera frames;
   *  a camera.* entity = FAITH takes HA snapshots of it (Fully Kiosk's camera, an IP camera, a phone). */
  face_camera?: string;
  face_unlock: boolean;      // a recognized face signs in without PIN (off: it only suggests the tile)
  /** A group (groups:) this screen belongs to: its shared view uses the group's tokens (group_token_env). */
  group?: string;
  /** Voice satellites next to this screen (HA device ids or assist_satellite.* entities): its camera's face checks their voices too. */
  satellites: string[];
  /** When the voice and the face agree, answer that one question as that person, without signing in.
   *  Off by default; needs face_unlock. Changes that need a Yes still need a sign-in. */
  voice_and_face: boolean;
};

/** Some of the family who share things: a couple, the kids. Like the wiki's groups (same ids). */
/** guest: a group for people who aren't in people: (relatives on the Family tablet). Its screens use the
 *  guest policy: only the sources listed in roles.guest.connectors, only with the group's own token
 *  (group_token_env; never the household's), and no changes. */
/** shopping_list: this group's own list (a todo.* in the homeassistant connector's shopping_lists). On a
 *  screen bound to the group, "the grocery list" means it (Kiosk 1 = Household groceries, not Mealie's).
 *  also_lists: other groups' lists this screen may use when they're asked for by name ("the family groceries" on Kiosk 1).
 *  Any other group's own list is refused there.
 *  calendars: the only calendars that screen shows (from the homeassistant connector's calendars), a private one too if it's named.
 *  chore_lists: todo.* lists that screen shows as its chores, instead of ALLGlance's.
 *  task_list: the todo.* list "the task list", "the to-do list" or "the chores" means on its screens (its own, like own_lists).
 *  own_lists: other todo.* lists (the couple's tasks) that no other group's screen may open. */
export type Group = { id: string; name: string; members: string[]; guest?: boolean; shopping_list?: string; also_lists?: string[]; own_lists?: string[]; task_list?: string; calendars?: string[]; chore_lists?: string[] };

export type Card = { id: string; title: string; tool?: string; args?: Record<string, unknown>; who: "anyone" | "person" | "household"; people?: string[]; roles?: PolicyName[]; builtin?: "today" | "chores" | "meals" | "shopping" | "home" | "approvals" };

export type Config = {
  name: string;              // what the assistant calls itself
  family_name: string;
  port: number;
  public_url: string;        // https://faith.example.lan, needed for passkeys (Face ID)
  /** More tools than max: offer only the most relevant per question (harness/router.ts). */
  tools: { max: number; always: string[] };
  /** Small models (phone-class, like Gemma 4 E2B/E4B): a short prompt, a handful of tools, a short memory
   *  (harness/lean.ts, docs/lean.md). `channels` turns it on: a list of channels, or "*" for every turn. */
  /** House tags (docs/tags.md): the apps [[plex]] and places #kitchen point at, on top of the house's own apps
   *  and Home Assistant's areas. Entries are names, aliases after "|" ("Home Assistant|ha"). */
  tags: { apps: string[]; places: string[]; ha_areas: boolean };
  lean: { channels: string[]; model?: string; max_tools: number; always: string[];
    /** A fixed tool list for the small model: when set, every lean turn offers exactly these (globs), in the
     *  toolbox's order, with no picking per question, so the model server keeps its cached prompt (docs/lean.md). */
    tools: string[]; history_messages: number; context_chars: number; max_rounds: number; describe_chars: number;
    /** With lean.model set: the small model answers first and hands a bigger question to model.model (docs/lean.md). */
    escalate: boolean;
    /** lean.model can read pictures: photos go to it instead of the vision model, on any channel. */
    images: boolean;
    /** Plain look-ups (the grocery list, the weather, what's on a day) are answered from the data, without a model. */
    direct: boolean };
  model: { base_url: string; model: string; vision_model?: string; embed_model?: string; api_key_env?: string; max_rounds: number; temperature?: number; history_messages: number; context_chars: number; timeout_s: number;
    /** A chat answer that takes longer is a bigger job: "I'll send it when it's done", and it carries on (0 = always wait). */
    answer_within_s: number;
    /** Model calls at once. A local GPU usually serves one; quick questions go ahead of big jobs in the queue. */
    parallel: number;
    /** false: ask the model to answer without thinking first (much faster with Qwen3-style models). Unset: the model server decides. */
    thinking?: boolean };
  people: Person[];
  groups: Group[];
  roles: Record<PolicyName, RolePolicy>;
  connectors: Connector[];
  hub: { idle_seconds: number; away_seconds: number; max_idle_seconds: number; max_hours: number; new_face_signs_out: boolean; show_people_to_unpaired: boolean; pin_on_personal_devices: boolean; devices: HubDevice[] };
  personal: { idle_days: number; max_days: number };
  voice: { confirm_on_voice: boolean; stt_model: string; /** What people speak to it, sent to speech-to-text ("en"); "auto" lets the model work it out. */ language: string; tts_model: string; tts_voice: string; speak_replies: boolean;
    /** Spoken requests (HA Assist) wait less: a bigger job says so and goes to the person's chat and phone. */
    answer_within_s: number };
  /** Live conversations (docs/live-talk.md): quiet that ends their turn, quiet that ends the conversation,
   *  and whether the small model is asked what to do with a question that comes in while FAITH talks. */
  live: { end_ms: number; quiet_s: number; decide_with_model: boolean };
  dashboard: { entities: string[]; cards: Card[] };
  apps: AppLink[];
  approvals: { approvers: Role[]; ttl_hours: number };
  embed: { allow_from: string[]; cookie_samesite: "strict" | "lax" | "none" };
  mattermost?: MattermostConfig;
  skills: { dir: string; packs: { dir: string; who?: PolicyName[] }[] }; // your own skills (Markdown); packs: SKILL.md folders (e.g. homeassistant-ai/skills)
  voice_id?: { url: string; token_env?: string; threshold: number; trust_for_changes: boolean;
    /** voiceid's fake-voice check: this sure or more that it's an AI voice (a clone, text-to-speech) and the voice counts as nobody. 1 turns it off. */
    fake_above: number;
    /** How far under the threshold a voice may be when the camera there sees that same person's face. */
    face_helps: number };
  /** FAITH's own face matching, through the voice ID service's /face (voice_id.url). */
  face_id?: { threshold: number; margin: number; keep: number; every_s: number };
  /** FAITH as a Wyoming speech-to-text service for HA's voice pipeline (and voice ID on satellites). */
  wyoming?: { port: number; host: string; languages: string[]; allow_from: string[] };
  /** A person's chat, once put away ("new topic" or quiet), is filed in their own wiki folder for Ingest (the wiki's conversation_log). */
  memory: { file_conversations: boolean;
    /** Once a day, one line in the household's daily note about what happened at home (journal.ts). Unset = off. */
    house_summary?: { at: string; entities: string[] } };
  rewards: { allowed_points: number[]; currency: string; payout: "manual" | "firefly"; firefly?: { url: string; token_env: string; from_account: string } };
  notifications: { approvals_push: boolean; ntfy?: NtfyConfig };
  /** Checking every source on a schedule and telling the parents when one goes down (health.ts). 0 = off. */
  health: { interval_s: number };
  /** Web search through your own SearXNG. Off until `url` (or the url_env variable) is set. */
  web: { url: string; url_env: string; results: number; timeout_s: number };
  /** The info board for FAITH's apps (board/), brought over from Pondering Orb. */
  board: BoardConfig;
  /** Family projects (projects/): a background project per person, plus Family and Parents. */
  projects: ProjectsConfig;
  /** The family wall calendar (faith-wall-card, docs/wall.md). Its calendars are on the homeassistant connector. */
  wall: WallConfig;
  /** The dark-room checker (harness/checker.ts, docs/checker.md): before an outward action runs on the
   *  model's word alone, a second model call with no tools quotes the person's own words that asked for
   *  it, and FAITH checks the quote in code. No quote: it waits for the person's Yes. */
  checker: { enabled: boolean; model?: string; tools: string[] };
  /** Each person's goals file (goals.ts, docs/goals.md): what they're working toward, kept by FAITH,
   *  read only by them. */
  goals: { enabled: boolean; max_chars: number; prompt_chars: number };
};

/** The wall card's extras (docs/wall.md). */
export type WallConfig = {
  week_starts: "sunday" | "monday"; countdown_days: number; chores: boolean;
  /** Where the shared screen may be used from. "lan" = private and loopback addresses. Empty: anywhere. */
  nets: string[];
  /** Notes on the wall: anyone at the screen may add one. */
  notes: { enabled: boolean; max: number; days: number };
  /** Zone Mode: a chore timer that takes over the screen. `script`: an HA script told when it starts and ends. */
  zone: { minutes: number[]; script?: string };
  /** The idle photo screen: after `after_minutes` with no touch, photos from Immich (an album, or the household's). */
  photos: { enabled: boolean; album?: string; after_minutes: number; seconds: number };
};

/** Family projects (docs/projects.md). Threads run in the background with the project owner's own tokens. */
export type ProjectsConfig = {
  enabled: boolean;
  /** Threads working at once in one project. */
  max_working: number;
  /** When a thread finishes, its project's coordinator gets a turn to report or start the next step. */
  wake_coordinator: boolean;
  /** How many follow-up threads a chain of wake-ups may start (stops a coordinator looping). */
  max_depth: number;
  /** Throwaway threads are deleted this many hours after they last changed (or when put away). */
  throwaway_hours: number;
  /** Done threads that someone has read are put away by themselves after this many days (0: never). */
  auto_resolve_days: number;
};

/** The info board (docs/dashboard.md). Everything here is optional; a part that isn't set up doesn't show. */
export type BoardConfig = {
  /** An HA weather entity (weather.home). Home Assistant fetches the forecast; FAITH only reads HA. */
  weather_entity: string;
  /** RSS or Atom feeds. Off until you add one. These are fetched from wherever they point (the internet,
   *  unless you use a local reader such as FreshRSS or Miniflux). */
  news: { feeds: string[]; items: number };
  /** Uptime Kuma's published status page: its address and slug, and who sees it. */
  uptime?: { url: string; slug: string; roles: PolicyName[]; ignore: string[] };
  /** FAITH's own machine (load, memory, disks) and FAITH's sources: who sees it. */
  system: { roles: PolicyName[]; disks: string[] };
  /** The morning brief: written each morning for these people (ids), at this time (HH:MM, TZ). Empty: on request only. */
  brief: { time: string; days: string; people: string[]; send: boolean };
  /** The longest log entry, in characters (Orb's logMax). */
  log_max: number;
};

/** ntfy (your own server on the LAN) as one more way to reach phones: each person's own
 *  topic, one household topic for the family's messages. */
export type NtfyConfig = {
  url: string;
  /** Each person's topic: {id} is their id, {ID} the same in capitals. Default faith-{id}. */
  topic: string;
  /** The family's messages ("to everyone"). None: they don't go to ntfy. */
  household_topic?: string;
  /** An ntfy access token (tk_…) with write access to these topics, sent as Bearer. */
  token_env?: string;
};

/** FAITH as a Mattermost bot: a DM with each person, a family channel, a parents channel. */
export type MattermostConfig = {
  url: string; token_env: string; team: string;
  family_channel: { name: string; display_name: string };
  parents_channel: { name: string; display_name: string };
  answer_in_groups: "mention" | "always";   // in the two group channels: only when @mentioned (default) or every message
  manage_members: boolean;                   // add the right people and remove anyone else from the two channels
  new_topic_after_minutes: number;           // a chat quiet this long starts fresh next time (0 = never); "new topic" does it any time
  /** Spoken answers (local text-to-speech through the model server): to a voice message (default), always, or never. */
  voice_replies: "voice" | "always" | "never";
};

export class ConfigError extends Error {}

const KID_RULES = "Never talk about money, locks, the alarm or the garage, or anyone else's private things, and never the parents' notes. If they ask for something you can't do, suggest they ask a parent.";
const KID_DENY = ["hermes_*", "studio_*", ...KID_NEVER_TOOLS, "photos_share"];
const HA_BASICS = ["home_control", "HassTurnOn", "HassTurnOff", "HassLightSet", "HassMedia*", "HassSetVolume*"];

/** The role policy defaults: the one place each tier's rules are set. roles: in
 *  faith.yaml overrides them per field. KID_NEVER_* above apply to both kid tiers
 *  whatever this says. */
export const DEFAULT_ROLES: Record<PolicyName, RolePolicy> = {
  admin: { writes: "allow", allow_writes: [], approve_writes: [], approve_skip: [] },
  parent: { writes: "allow", allow_writes: [], approve_writes: [], approve_skip: [] },
  // A teenager: their own notes and photo albums, shopping adds and a few more devices.
  "kid-pro": {
    writes: "allowlist",
    allow_writes: ["shopping_add", ...HA_BASICS, "HassFanSetSpeed", "HassVacuum*", "wiki_memory_capture", "wiki_memory_log", "wiki_memory_add_source", "photos_album_add", "points_claim", "reward_redeem", "message_send"],
    approve_writes: ["shopping_done", "meal_plan", "recipe_add", "recipe_import"],
    approve_skip: [],
    deny_tools: KID_DENY,
    ha_domains: ["light", "media_player", "fan", "scene", "vacuum"],
    prompt: `You are talking with a teenager. Be friendly, clear and straight with them. ${KID_RULES}`,
  },
  // A young child (about six): lights, media and fans; no notes, no web; the shopping list waits for a parent.
  "kid-lite": {
    writes: "allowlist",
    allow_writes: [...HA_BASICS, "points_claim", "reward_redeem", "message_send"],
    approve_writes: ["shopping_add", "meal_plan"],
    approve_skip: [],
    deny_tools: [...KID_DENY, "photos_album_add", "web_*", "*_web_*", "*websearch*", "*web_search*", "*web_fetch*"],
    ha_domains: ["light", "media_player", "fan"],
    prompt: `You are talking with a young child, about six years old. Answer in one or two short, kind sentences with easy words. ${KID_RULES}`,
  },
  // Nobody signed in: changes are asked for, and a family member approves them.
  household: { writes: "approve", allow_writes: [], approve_writes: [], approve_skip: [] },
  // The parents-only chat: only grown-ups read it, so changes go straight through.
  parents: { writes: "allow", allow_writes: [], approve_writes: [], approve_skip: [] },
  // A guest group's screen (the Family tablet): relatives FAITH doesn't know. Nothing until roles.guest.connectors
  // names a source, which then answers with the group's own token only; never a change.
  guest: {
    connectors: [], writes: "deny", allow_writes: [], approve_writes: [], approve_skip: [],
    deny_tools: [...KID_NEVER_TOOLS, "hermes_*", "studio_*", "photos_*", "Hass*", "home_*", "camera*", "inventory_*"],
    prompt: "You are talking with a relative on the family's shared screen. For anything about the family, use only what your tools show (the family's shared notes and calendar); everyday questions you may answer from what you know. Never talk about the house, its devices, money, or anyone's private things. If they ask for something you can't do, say so kindly and suggest they ask the household.",
  },
};
/** Old names under roles: in faith.yaml. */
const POLICY_ALIASES: Record<string, PolicyName> = { adult: "parent", child: "kid-lite" };

const DEFAULT_CARDS: Card[] = [
  { id: "today", title: "Today", builtin: "today", who: "anyone" },
  { id: "meals", title: "Meals", builtin: "meals", who: "anyone" },
  { id: "shopping", title: "Shopping", builtin: "shopping", who: "anyone" },
  { id: "chores", title: "Chores", builtin: "chores", who: "anyone" },
  { id: "home", title: "Home", builtin: "home", who: "anyone" },
  { id: "approvals", title: "Waiting for approval", builtin: "approvals", who: "anyone" },
];

const str = (v: unknown, d = "") => (typeof v === "string" ? v : v == null ? d : String(v));
const num = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && Number.isFinite(Number(v)) ? Number(v) : d);
const bool = (v: unknown, d: boolean) => (typeof v === "boolean" ? v : v === "true" ? true : v === "false" ? false : d);
/** on/off (or true/false); unset leaves it to the model server. YAML reads a bare off as the string "off". */
function thinking(v: unknown, where: string): boolean | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  if (v === true || v === "on" || v === "true") return true;
  if (v === false || v === "off" || v === "false") return false;
  throw new ConfigError(`${where} must be on or off (or leave it out to let the model server decide).`);
}
/** A tag list: YAML list or "Plex, Home Assistant|ha". */
const tagList = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : typeof v === "string" ? v.split(",") : []).map((x) => x.trim()).filter(Boolean);
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String(x)) : typeof v === "string" && v ? [v] : []);
const LEAN_CHANNELS = ["*", "hub", "personal", "api", "voice", "mattermost", "ha", "routine"];
/** `lean:` (docs/lean.md). Off unless `channels` is set; FAITH_LEAN=voice,ha (or *) sets it from the env. */
function parseLean(l: any = {}, env: NodeJS.ProcessEnv = {}): Config["lean"] {
  const channels = env.FAITH_LEAN ? env.FAITH_LEAN.split(",").map((x) => x.trim()).filter(Boolean) : list(l.channels);
  const bad = channels.find((c) => !LEAN_CHANNELS.includes(c));
  if (bad) throw new ConfigError(`lean.channels: "${bad}" isn't a channel. Use any of ${LEAN_CHANNELS.join(", ")}.`);
  const whole = (v: unknown, d: number, min: number) => Math.max(min, Math.floor(num(v, d)));
  return { channels, model: l.model ? String(l.model) : undefined, max_tools: whole(l.max_tools, 8, 1), always: list(l.always), tools: list(l.tools),
    history_messages: whole(l.history_messages, 6, 0), context_chars: whole(l.context_chars, 1200, 0), max_rounds: whole(l.max_rounds, 3, 1),
    describe_chars: whole(l.describe_chars, 140, 40), escalate: bool(l.escalate, true), images: bool(l.images, false), direct: bool(l.direct, true) };
}
const ID = /^[a-z0-9][a-z0-9_-]{0,31}$/;

/** A person's speaker: an HA entity their routines can be said on. */
function speakerOf(p: any, id: string): { speaker?: string; speaker_tts?: string } {
  if (!p.speaker) return {};
  const speaker = String(p.speaker).trim(), tts = p.speaker_tts ? String(p.speaker_tts).trim() : undefined;
  if (!/^(assist_satellite|notify|media_player)\.[a-z0-9_]+$/.test(speaker)) throw new ConfigError(`people.${id}.speaker is an assist_satellite, notify or media_player entity, not "${speaker}".`);
  if (speaker.startsWith("media_player.") && !/^tts\.[a-z0-9_]+$/.test(tts ?? "")) throw new ConfigError(`people.${id}.speaker is a media player, so it also needs speaker_tts (a tts entity, e.g. tts.piper).`);
  return { speaker, ...(tts ? { speaker_tts: tts } : {}) };
}

function houseSummary(raw: any): { house_summary?: { at: string; entities: string[] } } {
  if (!raw) return {};
  const at = String(raw.at ?? "21:00");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(at)) throw new ConfigError(`memory.house_summary.at "${at}" must be a time like "21:00" (with quotes).`);
  const entities = Array.isArray(raw.entities) ? raw.entities.map(String) : [];
  for (const e of entities) if (!/^[a-z_]+\.[a-z0-9_]+$/.test(e)) throw new ConfigError(`memory.house_summary.entities: "${e}" isn't a Home Assistant entity id.`);
  return { house_summary: { at, entities } };
}

/** Env var name for a per-person template: WIKI_TOKEN_{ID} -> WIKI_TOKEN_WIZARD. */
export function personEnv(template: string | undefined, personId: string) {
  if (!template) return undefined;
  return template.replace(/\{ID\}/g, personId.toUpperCase().replace(/[^A-Z0-9]/g, "_")).replace(/\{id\}/g, personId);
}
export const envValue = (name: string | undefined, env: NodeJS.ProcessEnv = process.env) => (name ? (env[name] || "").trim() || undefined : undefined);

export function parseConfig(raw: any, env: NodeJS.ProcessEnv = process.env): Config {
  if (!raw || typeof raw !== "object") throw new ConfigError("The config file is empty.");
  const m = raw.model || {};
  const people: Person[] = (raw.people || []).map((p: any, i: number) => {
    const id = str(p?.id).trim();
    if (!ID.test(id)) throw new ConfigError(`people[${i}].id "${id}" must be lowercase letters, digits, - or _ (the wiki's member id).`);
    const role = roleOf(str(p.role, "parent"));
    if (!role) throw new ConfigError(`people[${i}] (${id}): role must be admin, parent, kid-pro or kid-lite (adult and child still work: child means kid-lite).`);
    return { id, name: str(p.name, id), role, color: p.color ? str(p.color) : undefined, allglance_owner_id: p.allglance_owner_id ? str(p.allglance_owner_id) : undefined,
      ha_user_id: p.ha_user_id ? str(p.ha_user_id) : undefined, face_names: list(p.face_names), omi_uid: p.omi_uid ? str(p.omi_uid) : undefined, immich_user: p.immich_user ? str(p.immich_user).trim() : undefined, hermes_profile: p.hermes_profile ? str(p.hermes_profile) : undefined, firefly_account: p.firefly_account != null ? str(p.firefly_account) : undefined, ha_person: p.ha_person != null ? str(p.ha_person) : undefined,
      mattermost_username: p.mattermost_username ? str(p.mattermost_username).replace(/^@/, "").toLowerCase() : undefined,
      ha_notify: list(p.ha_notify).map((n) => (n.includes(".") ? n : `notify.${n}`)), cards: p.cards ? list(p.cards) : undefined,
      ...speakerOf(p, id),
      authentik: p.authentik ? str(p.authentik).trim().toLowerCase() : undefined };
  });
  const dup = people.map((p) => p.id).find((id, i, a) => a.indexOf(id) !== i);
  if (dup) throw new ConfigError(`Two people have the id "${dup}".`);

  const roles = { ...DEFAULT_ROLES } as Record<PolicyName, RolePolicy>;
  const seenRoles = new Map<PolicyName, string>();
  for (const [key, v] of Object.entries(raw.roles || {})) {
    const k = (POLICY_ALIASES[key] ?? key) as PolicyName;
    if (!(k in DEFAULT_ROLES)) throw new ConfigError(`roles.${key}: use ${POLICIES.join(", ")} (adult and child still work: child means kid-lite).`);
    if (seenRoles.has(k)) throw new ConfigError(`roles.${key} and roles.${seenRoles.get(k)} are the same tier (${k}). Keep one.`);
    seenRoles.set(k, key);
    const r: any = v || {}; const base = DEFAULT_ROLES[k];
    const writes = str(r.writes, base.writes) as RolePolicy["writes"];
    if (!["allow", "allowlist", "deny", "approve"].includes(writes)) throw new ConfigError(`roles.${k}.writes must be allow, allowlist, deny or approve.`);
    roles[k as PolicyName] = {
      connectors: r.connectors ? list(r.connectors) : base.connectors, deny_tools: r.deny_tools ? list(r.deny_tools) : base.deny_tools, writes,
      allow_writes: r.allow_writes ? list(r.allow_writes) : base.allow_writes, approve_writes: r.approve_writes ? list(r.approve_writes) : base.approve_writes, approve_skip: r.approve_skip ? list(r.approve_skip) : base.approve_skip, ha_domains: r.ha_domains ? list(r.ha_domains) : base.ha_domains,
      ha_entities: r.ha_entities ? list(r.ha_entities) : base.ha_entities, prompt: r.prompt != null ? str(r.prompt) : base.prompt,
    };
  }

  const connectors: Connector[] = (raw.connectors || []).map((c: any, i: number) => {
    const id = str(c?.id).trim(), type = str(c?.type, "mcp");
    if (!ID.test(id)) throw new ConfigError(`connectors[${i}].id "${id}" must be lowercase letters, digits, - or _.`);
    const roles0 = c.roles ? policyList(c.roles, `connectors.${id}.roles`) : undefined;
    if (type === "remote") {
      if (c.url) throw new ConfigError(`connectors.${id}: a remote has no url; it calls in to FAITH (see docs/remote.md).`);
      return { id, type, url: `remote://${id}`, link_token_env: str(c.link_token_env, `FAITH_REMOTE_LINK_${id.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`),
        household_token_env: c.household_token_env, person_token_env: c.person_token_env, parents_token_env: c.parents_token_env, tools: c.tools ? list(c.tools) : undefined, roles: roles0,
        prefix: c.prefix != null ? str(c.prefix) : undefined, description: c.description, always: c.always ? list(c.always) : undefined } as RemoteConnector;
    }
    const url = str(c.url ?? (c.url_env ? "http://from-env.invalid" : "")).replace(/\/+$/, "");
    if (!/^https?:\/\//.test(url)) throw new ConfigError(`connectors.${id}.url must start with http:// or https://.`);
    const roles = c.roles ? policyList(c.roles, `connectors.${id}.roles`) : undefined;
    if (type === "mcp" && c.auth === "none" && !c.roles) throw new ConfigError(`connectors.${id}: with auth: none, say who may use it (roles: [admin] or [admin, parents]); a token-less source would otherwise reach the shared view too.`);
    if (type === "mcp") return { id, type, url, url_env: c.url_env ? str(c.url_env) : undefined, auth: c.auth === "none" ? "none" : "token", household_token_env: c.household_token_env, person_token_env: c.person_token_env, parents_token_env: c.parents_token_env, ...(c.group_token_env ? { group_token_env: str(c.group_token_env) } : {}), tools: c.tools ? list(c.tools) : undefined, roles, prefix: c.prefix != null ? str(c.prefix) : undefined, description: c.description,
      teller_tools: c.teller_tools ? list(c.teller_tools) : undefined, always: c.always ? list(c.always) : undefined, heard: bool(c.heard, false), check_identity: c.check_identity === undefined ? undefined : bool(c.check_identity, true) } as McpConnector;
    if (type === "homeassistant") {
      const ex = c.expose || {};
      return { id, type, url, token_env: str(c.token_env, "HA_TOKEN"), person_token_env: c.person_token_env, roles,
        expose: { domains: ex.domains ? list(ex.domains) : ["light", "switch", "fan", "climate", "cover", "lock", "media_player", "scene", "script", "vacuum", "sensor", "binary_sensor", "weather", "person"], entities: list(ex.entities), exclude: list(ex.exclude) },
        confirm_domains: c.confirm_domains ? list(c.confirm_domains) : ["lock", "alarm_control_panel", "cover", "garage_door"],
        shopping_lists: list(c.shopping_lists), meal_calendars: list(c.meal_calendars), mealie_config_entry_id: c.mealie_config_entry_id ? str(c.mealie_config_entry_id) : undefined,
        trust_ha_users: bool(c.trust_ha_users, true), assist_api: bool(c.assist_api, false), fast_path: bool(c.fast_path, bool(c.assist_api, false)),
        cameras: (Array.isArray(c.cameras) ? c.cameras : []).map((k: any) => {
          const entity = str(typeof k === "string" ? k : k?.entity);
          if (!/^camera\.[a-z0-9_]+$/.test(entity)) throw new ConfigError(`connectors.${id}.cameras: "${entity}" isn't a camera entity (camera.front_door).`);
          const who: PolicyName[] = k?.who ? policyList(k.who, `connectors.${id}.cameras ${entity}: who`) : ["admin", "parent"];
          const face = k?.face_entity ? str(k.face_entity) : undefined;
          if (face && !/^[a-z_]+\.[a-z0-9_]+$/.test(face)) throw new ConfigError(`connectors.${id}.cameras ${entity}: face_entity "${face}" isn't an entity id (sensor.front_door_last_face).`);
          return { entity, name: str(k?.name, entity.slice(7).replace(/_/g, " ")), who, ...(face ? { face_entity: face } : {}) };
        }),
        calendars: (Array.isArray(c.calendars) ? c.calendars : []).map((k: any) => {
          const entity = str(typeof k === "string" ? k : k?.entity);
          const at = `connectors.${id}.calendars ${entity}`;
          if (!/^calendar\.[a-z0-9_]+$/.test(entity)) throw new ConfigError(`connectors.${id}.calendars: "${entity}" isn't a calendar entity (calendar.family).`);
          const person = k?.person ? str(k.person) : undefined;
          if (person && !people.some((p) => p.id === person)) throw new ConfigError(`${at}: no one with the id "${person}".`);
          if (k?.private && !person) throw new ConfigError(`${at}: a private calendar needs a person (whose it is).`);
          const color = k?.color ? str(k.color) : undefined;
          if (color && !/^#[0-9a-fA-F]{6}$/.test(color)) throw new ConfigError(`${at}: color is a hex colour like "#c0841a".`);
          return { entity, name: str(k?.name, entity.slice(9).replace(/_/g, " ")), ...(person ? { person } : {}), ...(color ? { color } : {}),
            private: bool(k?.private, false), countdown: bool(k?.countdown, false), add: bool(k?.add, false) };
        }) } as HomeAssistantConnector;
    }
    if (type === "studio") {
      const owner = c.owner ? str(c.owner) : undefined;
      if (owner && !people.some((p) => p.id === owner)) throw new ConfigError(`connectors.${id}.owner: no one with the id "${owner}". Use an id from people:.`);
      return { id, type, url, user_env: str(c.user_env, owner ? "STUDIO_USER" : "STUDIO_USER_{ID}"), password_env: str(c.password_env, owner ? "STUDIO_PASSWORD" : "STUDIO_PASSWORD_{ID}"),
        ...(owner ? { owner } : {}), roles: roles ?? ["admin", "parent"] } as StudioConnector;
    }
    if (type === "mealie") return { id, type, url, token_env: str(c.token_env, "MEALIE_TOKEN"), roles: roles ?? ["admin", "parent", "parents", "household"] } as MealieConnector;
    if (type === "homebox") return { id, type, url: url.replace(/\/api(\/v1)?$/, ""), user_env: str(c.user_env, "HOMEBOX_USER"), password_env: str(c.password_env, "HOMEBOX_PASSWORD"), token_env: c.token_env ? str(c.token_env) : undefined,
      private_tags: c.private_tags ? list(c.private_tags) : ["private"], roles } as HomeboxConnector;
    if (type === "immich") return { id, type, url: url.replace(/\/api$/, ""), public_url: c.public_url ? str(c.public_url).replace(/\/+$/, "") : undefined, person_key_env: str(c.person_key_env, "IMMICH_KEY_{ID}"),
      household_key_env: c.household_key_env ? str(c.household_key_env) : undefined, parents_key_env: c.parents_key_env ? str(c.parents_key_env) : undefined,
      share_days: Math.min(30, Math.max(1, num(c.share_days, 7))), roles } as ImmichConnector;
    if (type === "hermes") {
      const owner = c.owner ? str(c.owner) : undefined;
      if (owner && !people.some((p) => p.id === owner)) throw new ConfigError(`connectors.${id}.owner: no one with the id "${owner}". Use an id from people:.`);
      return { id, type, url, key_env: c.key_env, model: str(c.model, "hermes-agent"), household_profile: c.household_profile ? str(c.household_profile) : undefined,
        ...(c.parents_profile ? { parents_profile: str(c.parents_profile) } : {}), ...(c.projects_only === true ? { projects_only: true } : {}), ...(owner ? { owner } : {}), roles: roles ?? ["admin", "parent"] } as HermesConnector;
    }
    throw new ConfigError(`connectors.${id}.type must be mcp, remote, homeassistant, hermes, studio, mealie, immich or homebox.`);
  });
  const dupC = connectors.map((c) => c.id).find((id, i, a) => a.indexOf(id) !== i);
  if (dupC) throw new ConfigError(`Two connectors have the id "${dupC}".`);
  if (connectors.filter((c) => c.type === "homeassistant").length > 1) throw new ConfigError("Only one homeassistant connector is supported.");

  const groups: Group[] = (raw.groups || []).map((g: any, i: number) => {
    const id = str(g?.id).trim();
    if (!ID.test(id)) throw new ConfigError(`groups[${i}].id "${id}" must be lowercase letters, digits, - or _ (the wiki's group id).`);
    if (people.some((p) => p.id === id)) throw new ConfigError(`groups.${id}: a person has that id too. Give the group its own (the wiki refuses it as well).`);
    const members = [...new Set(list(g.members))];
    const stranger = members.find((x) => !people.some((p) => p.id === x));
    if (stranger) throw new ConfigError(`groups.${id}.members: no one with the id "${stranger}". Use ids from people:.`);
    const guest = bool(g.guest, false);
    if (!members.length && !guest) throw new ConfigError(`groups.${id} has no members. A group for people who aren't in people: (like the Family tablet) needs guest: true.`);
    if (members.length && guest) throw new ConfigError(`groups.${id}: a guest group has no members (its screens are shared by people FAITH doesn't know). Remove members: or guest: true.`);
    const shop = g.shopping_list != null ? str(g.shopping_list).trim() : undefined;
    if (shop !== undefined) {
      const lists = (connectors.find((c) => c.type === "homeassistant") as any)?.shopping_lists ?? [];
      if (!lists.includes(shop)) throw new ConfigError(`groups.${id}.shopping_list: "${shop}" isn't in the homeassistant connector's shopping_lists (${lists.join(", ") || "none"}). Add it there too.`);
    }
    const also = list(g.also_lists), shops = (connectors.find((c) => c.type === "homeassistant") as any)?.shopping_lists ?? [], noList = also.find((e) => !shops.includes(e));
    if (noList) throw new ConfigError(`groups.${id}.also_lists: "${noList}" isn't in the homeassistant connector's shopping_lists (${shops.join(", ") || "none"}). Add it there too.`);
    const cals = g.calendars != null ? list(g.calendars) : undefined, known = ((connectors.find((c) => c.type === "homeassistant") as any)?.calendars ?? []).map((c: WallCalendar) => c.entity);
    const noCal = cals?.find((e) => !known.includes(e));
    if (noCal) throw new ConfigError(`groups.${id}.calendars: "${noCal}" isn't in the homeassistant connector's calendars (${known.join(", ") || "none"}). Add it there too.`);
    const chores = g.chore_lists != null ? list(g.chore_lists) : undefined, badChore = chores?.find((e) => !/^todo\.[a-z0-9_]+$/.test(e));
    if (badChore) throw new ConfigError(`groups.${id}.chore_lists: "${badChore}" isn't a to-do list (todo.family_chores).`);
    const owns = list(g.own_lists), badOwn = owns.find((e) => !/^todo\.[a-z0-9_]+$/.test(e));
    if (badOwn) throw new ConfigError(`groups.${id}.own_lists: "${badOwn}" isn't a to-do list (todo.household_tasks).`);
    const task = g.task_list != null ? str(g.task_list).trim() : undefined;
    if (task !== undefined && !/^todo\.[a-z0-9_]+$/.test(task)) throw new ConfigError(`groups.${id}.task_list: "${task}" isn't a to-do list (todo.household_tasks).`);
    return { id, name: str(g.name, id), members, ...(guest ? { guest } : {}), ...(shop ? { shopping_list: shop } : {}), ...(also.length ? { also_lists: also } : {}), ...(owns.length ? { own_lists: owns } : {}), ...(task ? { task_list: task } : {}), ...(cals ? { calendars: cals } : {}), ...(chores ? { chore_lists: chores } : {}) };
  });
  const dupG = groups.map((g) => g.id).find((id, i, a) => a.indexOf(id) !== i);
  if (dupG) throw new ConfigError(`Two groups have the id "${dupG}".`);

  const h = raw.hub || {};
  const devices: HubDevice[] = (h.devices || []).map((d: any, i: number) => {
    const id = str(d?.id).trim();
    if (!ID.test(id)) throw new ConfigError(`hub.devices[${i}].id "${id}" must be lowercase letters, digits, - or _.`);
    const cam = d.face_camera ? str(d.face_camera).trim() : undefined;
    if (cam && cam !== "card" && !/^camera\.[a-z0-9_]+$/.test(cam)) throw new ConfigError(`hub.devices.${id}.face_camera "${cam}" must be card (the FAITH card's own camera) or a camera entity (camera.kiosk_1).`);
    if (cam && !raw.face_id) throw new ConfigError(`hub.devices.${id}.face_camera needs face_id: in faith.yaml (and voice_id.url, the service that reads faces).`);
    const group = d.group ? str(d.group).trim() : undefined;
    const g = group ? groups.find((x) => x.id === group) : undefined;
    if (group && !g) throw new ConfigError(`hub.devices.${id}.group: no group "${group}". Use an id from groups:.`);
    const own = Array.isArray(d.people) ? list(d.people) : undefined;
    const stranger = own?.find((x) => !people.some((p) => p.id === x));
    if (stranger) throw new ConfigError(`hub.devices.${id}.people: no one with the id "${stranger}". Use ids from people:.`);
    const dev: HubDevice = { id, name: str(d.name, id), ha_user_id: d.ha_user_id ? str(d.ha_user_id) : undefined, presence_entity: d.presence_entity ? str(d.presence_entity) : undefined, face_entity: d.face_entity ? str(d.face_entity) : undefined,
      ...(cam ? { face_camera: cam } : {}), face_unlock: bool(d.face_unlock, false),
      people: own ?? (g ? [...g.members] : undefined), ...(group ? { group } : {}),
      satellites: list(d.satellites), voice_and_face: bool(d.voice_and_face, false) };
    if (dev.voice_and_face && !((dev.face_entity || dev.face_camera) && dev.face_unlock)) throw new ConfigError(`hub.devices.${id}: voice_and_face needs a face (face_entity or face_camera) and face_unlock: true on that screen. If a face alone shouldn't sign in there, voice and face shouldn't either.`);
    return dev;
  });

  const d = raw.dashboard || {};
  const cards: Card[] = d.cards ? (d.cards as any[]).map((c, i) => {
    const id = str(c?.id, `card${i}`);
    const builtin = c.builtin ? str(c.builtin) : undefined;
    if (builtin && !["today", "chores", "meals", "shopping", "home", "approvals"].includes(builtin)) throw new ConfigError(`dashboard.cards.${id}.builtin must be today, chores, meals, shopping, home or approvals.`);
    if (!builtin && !c.tool) throw new ConfigError(`dashboard.cards.${id} needs a tool (a FAITH tool name) or a builtin.`);
    const who = str(c.who, "anyone");
    if (!["anyone", "person", "household"].includes(who)) throw new ConfigError(`dashboard.cards.${id}.who must be anyone, person or household.`);
    return { id, title: str(c.title, id), tool: c.tool ? str(c.tool) : undefined, args: c.args || undefined, who, builtin, people: c.people ? list(c.people) : undefined, roles: c.roles ? policyList(c.roles, `dashboard.cards.${id}.roles`) : undefined } as Card;
  }) : DEFAULT_CARDS;

  const apps: AppLink[] = (raw.apps || []).map((a: any, i: number) => {
    const id = str(a?.id, `app${i}`), url = str(a?.url);
    if (!/^https?:\/\//.test(url)) throw new ConfigError(`apps.${id}.url must start with http:// or https://.`);
    const who = str(a.who, "anyone");
    if (!["anyone", "person"].includes(who)) throw new ConfigError(`apps.${id}.who must be anyone or person.`);
    return { id, name: str(a.name, id), url, icon: a.icon ? str(a.icon) : undefined, who, roles: a.roles ? policyList(a.roles, `apps.${id}.roles`) : undefined, people: a.people ? list(a.people) : undefined } as AppLink;
  });
  const ap = raw.approvals || {};
  const approvers: Role[] = [];
  for (const a of ap.approvers ? list(ap.approvers) : ["admin", "parent"]) {
    const r = roleOf(a);
    if (!r) throw new ConfigError(`approvals.approvers: "${a}" isn't a role. Use admin and parent.`);
    if (isKid(r)) throw new ConfigError(`approvals.approvers: ${a} can't approve. Only admin and parent can approve changes.`);
    if (!approvers.includes(r)) approvers.push(r);
  }
  const samesite = str(raw.embed?.cookie_samesite, "strict");
  if (!["strict", "lax", "none"].includes(samesite)) throw new ConfigError("embed.cookie_samesite is strict, lax or none.");
  let mattermost: MattermostConfig | undefined;
  if (raw.mattermost?.url) {
    const mm = raw.mattermost, url = str(mm.url).replace(/\/+$/, "");
    if (!/^https?:\/\//.test(url)) throw new ConfigError("mattermost.url must start with http:// or https://.");
    if (!mm.team) throw new ConfigError("mattermost.team is the team (its URL name) FAITH's channels go in.");
    const chan = (v: any, name: string, display: string) => {
      const n = str(v?.name, name).toLowerCase();
      if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(n)) throw new ConfigError(`mattermost channel name "${n}": lowercase letters, digits, - or _.`);
      return { name: n, display_name: str(v?.display_name, display) };
    };
    const ans = str(mm.answer_in_groups, "mention");
    if (!["mention", "always"].includes(ans)) throw new ConfigError("mattermost.answer_in_groups is mention or always.");
    mattermost = { url, token_env: str(mm.token_env, "MATTERMOST_BOT_TOKEN"), team: str(mm.team).toLowerCase(),
      family_channel: chan(mm.family_channel, "faith-family", "Family"), parents_channel: chan(mm.parents_channel, "faith-parents", "Parents"),
      answer_in_groups: ans as MattermostConfig["answer_in_groups"], manage_members: bool(mm.manage_members, true),
      new_topic_after_minutes: Math.max(0, num(mm.new_topic_after_minutes, 240)), voice_replies: (() => {
        const v = str(mm.voice_replies, "voice");
        if (!["voice", "always", "never"].includes(v)) throw new ConfigError("mattermost.voice_replies is voice, always or never.");
        return v as MattermostConfig["voice_replies"];
      })() };
  }
  const publicUrl = str(env.FAITH_PUBLIC_URL || raw.public_url).replace(/\/+$/, "");
  return {
    name: str(raw.name, "Faith"), family_name: str(raw.family_name, "the family"),
    port: num(env.PORT || raw.port, 8097), public_url: publicUrl,
    tools: { max: num(raw.tools?.max, 32), always: list(raw.tools?.always) },
    lean: parseLean(raw.lean, env),
    tags: {
      apps: [...tagList(raw.tags?.apps), ...tagList(env.FAITH_TAG_APPS)],
      places: [...tagList(raw.tags?.places), ...tagList(env.FAITH_TAG_PLACES)],
      ha_areas: bool(raw.tags?.ha_areas, true),
    },
    model: {
      base_url: str(env.FAITH_MODEL_URL || m.base_url, "http://argos:8080/v1").replace(/\/+$/, ""), model: str(env.FAITH_MODEL || m.model, ""), vision_model: m.vision_model ? str(m.vision_model) : undefined, embed_model: m.embed_model ? str(m.embed_model) : undefined,
      api_key_env: m.api_key_env ? str(m.api_key_env) : "ARGOS_API_KEY", max_rounds: num(m.max_rounds, 6), temperature: m.temperature != null ? num(m.temperature, 0.4) : undefined,
      history_messages: num(m.history_messages, 16), context_chars: num(m.context_chars, 4000), timeout_s: num(m.timeout_s, 180),
      answer_within_s: Math.max(0, num(m.answer_within_s, 30)), parallel: Math.max(1, Math.floor(num(m.parallel, 1))),
      thinking: thinking(m.thinking, "model.thinking"),
    },
    people, groups, roles, connectors,
    hub: { idle_seconds: num(h.idle_seconds, 120), away_seconds: num(h.away_seconds, 45), max_idle_seconds: num(h.max_idle_seconds, 900), max_hours: num(h.max_hours, 8), new_face_signs_out: bool(h.new_face_signs_out, true),
      show_people_to_unpaired: bool(h.show_people_to_unpaired, false), pin_on_personal_devices: bool(h.pin_on_personal_devices, false), devices },
    personal: { idle_days: num(raw.personal?.idle_days, 14), max_days: num(raw.personal?.max_days, 30) },
    memory: { file_conversations: bool(raw.memory?.file_conversations, true), ...houseSummary(raw.memory?.house_summary) },
    voice: { confirm_on_voice: bool(raw.voice?.confirm_on_voice, false), stt_model: str(raw.voice?.stt_model, "whisper"), language: str(raw.voice?.language, list(raw.wyoming?.languages)[0] ?? "en").toLowerCase().split("-")[0], tts_model: str(raw.voice?.tts_model, "tts"), tts_voice: str(raw.voice?.tts_voice, ""), speak_replies: bool(raw.voice?.speak_replies, false), answer_within_s: Math.max(0, num(raw.voice?.answer_within_s, 10)) },
    live: { end_ms: Math.min(3000, Math.max(300, num(raw.live?.end_ms, 900))), quiet_s: Math.min(600, Math.max(10, num(raw.live?.quiet_s, 60))), decide_with_model: bool(raw.live?.decide_with_model, true) },
    dashboard: { entities: list(d.entities), cards },
    apps, approvals: { approvers, ttl_hours: num(ap.ttl_hours, 24) },
    embed: { allow_from: list(raw.embed?.allow_from), cookie_samesite: samesite as Config["embed"]["cookie_samesite"] },
    mattermost,
    skills: { dir: str(env.FAITH_SKILLS || raw.skills?.dir, "/config/skills"),
      packs: (raw.skills?.packs || []).map((p: any) => (typeof p === "string" ? { dir: p } : { dir: str(p.dir), who: p.who ? policyList(p.who, `skills.packs ${p.dir}: who`) : undefined })) },
    voice_id: raw.voice_id?.url ? { url: str(raw.voice_id.url).replace(/\/+$/, ""), token_env: raw.voice_id.token_env ? str(raw.voice_id.token_env) : undefined,
      threshold: num(raw.voice_id.threshold, 0.78), fake_above: Math.min(1, Math.max(0.05, num(raw.voice_id.fake_above, 0.2))), trust_for_changes: bool(raw.voice_id.trust_for_changes, true), face_helps: Math.min(0.2, Math.max(0, num(raw.voice_id.face_helps, 0.08))) } : undefined,
    face_id: raw.face_id ? (() => {
      if (!raw.voice_id?.url) throw new ConfigError("face_id needs voice_id.url: the same service (voiceid) reads faces.");
      const f = raw.face_id === true ? {} : raw.face_id;
      // SFace calls 0.363 the same person; a family's look-alikes need more.
      return { threshold: Math.min(0.9, Math.max(0.3, num(f.threshold, 0.5))), margin: Math.min(0.3, Math.max(0, num(f.margin, 0.06))), keep: Math.min(50, Math.max(1, num(f.keep, 12))), every_s: Math.max(2, num(f.every_s, 5)) };
    })() : undefined,
    wyoming: raw.wyoming ? { port: num(raw.wyoming.port, 10300), host: str(raw.wyoming.host, "0.0.0.0"), languages: list(raw.wyoming.languages).length ? list(raw.wyoming.languages) : ["en"], allow_from: list(raw.wyoming.allow_from) } : undefined,
    rewards: (() => {
      const r = raw.rewards || {}, payout = str(r.payout, "manual");
      if (!["manual", "firefly"].includes(payout)) throw new ConfigError("rewards.payout is manual or firefly.");
      if (payout === "firefly" && (!r.firefly?.url || !r.firefly?.from_account)) throw new ConfigError("rewards.payout: firefly needs rewards.firefly.url and rewards.firefly.from_account (the parents' account in Firefly).");
      const allowed = r.allowed_points ? (r.allowed_points as any[]).map(Number).filter((n) => n > 0) : [0.5, 1, 2];
      return { allowed_points: allowed, currency: str(r.currency, "$"), payout: payout as "manual" | "firefly",
        firefly: r.firefly?.url ? { url: str(r.firefly.url), token_env: str(r.firefly.token_env, "FIREFLY_TOKEN"), from_account: String(r.firefly.from_account) } : undefined };
    })(),
    notifications: { approvals_push: bool(raw.notifications?.approvals_push, true), ntfy: parseNtfy(raw.notifications?.ntfy, people) },
    health: { interval_s: num(raw.health?.interval_s, 120) },
    web: (() => {
      const w = raw.web || {}, url = str(w.url);
      if (url && !/^https?:\/\//.test(url)) throw new ConfigError("web.url must start with http:// or https://.");
      return { url, url_env: str(w.url_env, "SEARXNG_URL"), results: Math.max(1, Math.min(10, num(w.results, 5))), timeout_s: Math.max(1, Math.min(30, num(w.timeout_s, 8))) };
    })(),
    board: parseBoard(raw.board || {}, people),
    projects: (() => {
      const p = raw.projects || {};
      const max_working = num(p.max_working, 3), max_depth = num(p.max_depth, 2), throwaway_hours = num(p.throwaway_hours, 24), auto_resolve_days = num(p.auto_resolve_days, 3);
      if (!(max_working >= 1 && max_working <= 10)) throw new ConfigError("projects.max_working is 1 to 10.");
      if (!(max_depth >= 0 && max_depth <= 5)) throw new ConfigError("projects.max_depth is 0 to 5.");
      if (!(throwaway_hours >= 1 && throwaway_hours <= 168)) throw new ConfigError("projects.throwaway_hours is 1 to 168.");
      if (!(auto_resolve_days >= 0 && auto_resolve_days <= 60)) throw new ConfigError("projects.auto_resolve_days is 0 (never) to 60.");
      return { enabled: bool(p.enabled, true), max_working: Math.floor(max_working), wake_coordinator: bool(p.wake_coordinator, true), max_depth: Math.floor(max_depth), throwaway_hours, auto_resolve_days };
    })(),
    wall: (() => {
      const w = raw.wall || {};
      const ws = str(w.week_starts, "sunday").toLowerCase();
      if (ws !== "sunday" && ws !== "monday") throw new ConfigError("wall.week_starts is sunday or monday.");
      const nets = w.nets == null ? ["lan"] : list(w.nets);
      for (const n of nets) if (!netOk(n)) throw new ConfigError(`wall.nets: "${n}" isn't an address, a CIDR block (192.168.1.0/24) or "lan".`);
      const minutes = w.zone?.minutes == null ? [10, 15, 20] : (Array.isArray(w.zone.minutes) ? w.zone.minutes : [w.zone.minutes]).map((m: unknown) => num(m, 0));
      if (!minutes.length || minutes.some((m: number) => !(m >= 1 && m <= 120))) throw new ConfigError("wall.zone.minutes is a list of minutes, each 1 to 120.");
      const script = w.zone?.script ? str(w.zone.script) : undefined;
      if (script && !/^script\.[a-z0-9_]+$/.test(script)) throw new ConfigError(`wall.zone.script must be a script.* entity (got "${script}").`);
      return {
        week_starts: ws as "sunday" | "monday", countdown_days: Math.max(1, Math.min(366, num(w.countdown_days, 60))), chores: bool(w.chores, true), nets,
        notes: { enabled: bool(w.notes?.enabled, true), max: Math.max(1, Math.min(50, num(w.notes?.max, 12))), days: Math.max(1, Math.min(90, num(w.notes?.days, 14))) },
        zone: { minutes, ...(script ? { script } : {}) },
        photos: { enabled: bool(w.photos?.enabled, true), ...(w.photos?.album ? { album: str(w.photos.album) } : {}), after_minutes: Math.max(1, Math.min(240, num(w.photos?.after_minutes, 10))), seconds: Math.max(5, Math.min(600, num(w.photos?.seconds, 20))) },
      };
    })(),
    checker: (() => {
      const c = raw.checker || {};
      const tools = c.tools == null ? CHECKED_TOOLS : list(c.tools);
      return { enabled: bool(c.enabled, true), ...(c.model ? { model: str(c.model) } : {}), tools };
    })(),
    goals: { enabled: bool(raw.goals?.enabled, true), max_chars: Math.max(500, Math.min(50_000, num(raw.goals?.max_chars, 8000))), prompt_chars: Math.max(0, Math.min(4000, num(raw.goals?.prompt_chars, 600))) },
  };
}

/** Outward actions the dark-room checker looks at by default: things that leave the house or spend. */
export const CHECKED_TOOLS = ["*send*", "*email*", "*mail*", "*post*", "*publish*", "*share*", "*invite*", "*buy*", "*purchase*", "*order*", "*pay*", "*transfer*", "*sms*"];

const netOk = (n: string) => n === "lan" || /^[0-9a-f:.]+(\/\d{1,3})?$/i.test(n);

const TOPIC = /^[A-Za-z0-9_-]{1,64}$/;
/** A person's ntfy topic from the template. */
export const ntfyTopic = (n: NtfyConfig, personId: string) => personEnv(n.topic, personId)!;

function parseNtfy(n: any, people: Person[]): NtfyConfig | undefined {
  if (!n?.url) return undefined;
  const url = str(n.url).replace(/\/+$/, "");
  if (!/^https?:\/\//.test(url)) throw new ConfigError("notifications.ntfy.url must start with http:// or https:// (your own ntfy, e.g. http://<server-ip>:8091).");
  // Your own server only: ntfy.sh is a cloud service, and anyone who guesses a topic there reads it.
  if (/^https?:\/\/([^/]*\.)?ntfy\.sh(:|\/|$)/i.test(url)) throw new ConfigError("notifications.ntfy.url points at ntfy.sh, a cloud service. Use your own ntfy server on the LAN.");
  const topic = str(n.topic, "faith-{id}");
  if (!/\{id\}|\{ID\}/.test(topic)) throw new ConfigError(`notifications.ntfy.topic "${topic}" needs {id} in it: one topic per person, or everyone would read everyone's notifications.`);
  const cfg: NtfyConfig = { url, topic, household_topic: n.household_topic ? str(n.household_topic) : undefined, token_env: n.token_env ? str(n.token_env) : undefined };
  const topics = people.map((p) => ntfyTopic(cfg, p.id));
  for (const t of [...topics, ...(cfg.household_topic ? [cfg.household_topic] : [])]) if (!TOPIC.test(t)) throw new ConfigError(`notifications.ntfy: "${t}" isn't a usable topic (letters, digits, - and _, up to 64).`);
  const dupT = topics.find((t, i) => topics.indexOf(t) !== i);
  if (dupT) throw new ConfigError(`notifications.ntfy.topic gives two people the same topic (${dupT}).`);
  if (cfg.household_topic && topics.includes(cfg.household_topic)) throw new ConfigError(`notifications.ntfy.household_topic "${cfg.household_topic}" is also someone's own topic. Pick another name.`);
  return cfg;
}

function parseBoard(b: any, people: Person[]): BoardConfig {
  const roles = (v: unknown, d: PolicyName[], where: string) => (v == null ? d : policyList(v, where));
  const weather = str(b.weather_entity, "");
  if (weather && !/^weather\.[a-z0-9_]+$/.test(weather)) throw new ConfigError(`board.weather_entity must be a weather.* entity, like weather.home (got "${weather}").`);
  const feeds = list(b.news?.feeds);
  for (const f of feeds) if (!/^https?:\/\//.test(f)) throw new ConfigError(`board.news.feeds: "${f}" must start with http:// or https://.`);
  let uptime: BoardConfig["uptime"];
  if (b.uptime?.url) {
    const url = str(b.uptime.url).replace(/\/+$/, "");
    if (!/^https?:\/\//.test(url)) throw new ConfigError("board.uptime.url must start with http:// or https://.");
    if (!b.uptime.slug) throw new ConfigError("board.uptime.slug is the status page's slug in Uptime Kuma (its address ends in /status/<slug>).");
    uptime = { url, slug: str(b.uptime.slug), roles: roles(b.uptime.roles, ["admin"], "board.uptime.roles"), ignore: list(b.uptime.ignore) };
  }
  const time = str(b.brief?.time, "07:00");
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new ConfigError("board.brief.time is HH:MM (24-hour), e.g. 07:00, or empty for on request only.");
  const briefPeople = list(b.brief?.people);
  for (const id of briefPeople) if (!people.some((p) => p.id === id)) throw new ConfigError(`board.brief.people: no one with the id "${id}".`);
  return {
    weather_entity: weather,
    news: { feeds, items: Math.max(1, Math.min(30, num(b.news?.items, 8))) },
    uptime,
    system: { roles: roles(b.system?.roles, ["admin"], "board.system.roles"), disks: b.system?.disks ? list(b.system.disks) : ["/data"] },
    brief: { time, days: str(b.brief?.days, "daily"), people: briefPeople, send: bool(b.brief?.send, false) },
    log_max: Math.max(20, Math.min(500, num(b.log_max, 120))),
  };
}

export function loadConfig(path: string, env: NodeJS.ProcessEnv = process.env): Config {
  if (!existsSync(path)) throw new ConfigError(`No config at ${path}. Copy config/faith.example.yaml there and fill in your family.`);
  let raw: unknown;
  try { raw = parse(readFileSync(path, "utf8")); } catch (e: any) { throw new ConfigError(`${path} isn't valid YAML: ${e.message}`); }
  return parseConfig(withRoster(raw, path, env), env);
}

/** The private roster (docs/config.md): the family's names, roles and HA ids can live in their own
 *  file (people_file, or FAITH_PEOPLE), so faith.yaml can be shared or kept in git without them. */
export function withRoster(raw: any, configPath: string, env: NodeJS.ProcessEnv = process.env) {
  if (!raw || typeof raw !== "object") return raw;
  const named = raw.people_file ? String(raw.people_file) : env.FAITH_PEOPLE;
  const near = join(dirname(configPath), "people.local.yaml");
  const file = named ? (isAbsolute(named) ? named : join(dirname(configPath), named)) : existsSync(near) ? near : undefined;
  if (!file) return raw;
  if (!existsSync(file)) throw new ConfigError(`people_file: there's no ${file}. Make it (a list of people, like people: in faith.yaml) or take the line out.`);
  if (raw.people?.length) throw new ConfigError(`The family is in two places: people: in ${configPath} and ${file}. Keep one (the roster file keeps names out of faith.yaml).`);
  let roster: any;
  try { roster = parse(readFileSync(file, "utf8")); } catch (e: any) { throw new ConfigError(`${file} isn't valid YAML: ${e.message}`); }
  const people = Array.isArray(roster) ? roster : roster?.people;
  if (!Array.isArray(people) || !people.length) throw new ConfigError(`${file} has no people. It's a list: - id: wizard / name: Wizard / role: admin.`);
  const { people_file: _, ...rest } = raw;
  return { ...rest, people };
}

/** Glob match with * only (tool and entity names). */
export function glob(pattern: string, value: string) {
  const re = new RegExp("^" + pattern.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$");
  return re.test(value);
}
export const anyGlob = (patterns: string[] | undefined, value: string) => !!patterns?.some((p) => glob(p, value));
