import type { Config, Person } from "../config.js";

export type HaStateReader = (entityId: string) => Promise<{ state: string; attributes?: Record<string, any> } | null>;
type DevState = { present: boolean | null; since: number; face: string | null; faceAt: number; scanAt?: number };
/** FAITH's own face ID for a camera.* entity: who it sees now (a person id), null for nobody it knows. */
export type CameraScan = (deviceId: string, camera: string) => Promise<string | null>;

const PRESENT = new Set(["on", "home", "detected", "occupied", "true", "present"]);
const ABSENT = new Set(["off", "not_home", "clear", "away", "false", "absent", "0"]);

/** Watches each hub's presence sensor (a camera's person detection, mmWave...)
 *  and face sensor through Home Assistant. Polls every few seconds; a sensor
 *  that's unavailable counts as unknown, and then only the idle timer applies. */
export class Presence {
  private states = new Map<string, DevState>();
  private timer?: NodeJS.Timeout;
  constructor(private cfg: () => Config, private read: HaStateReader | undefined, private now: () => number = Date.now) {}
  /** Set by the app when face_id is on: snapshots of a screen's face_camera, matched by FAITH. */
  scan?: CameraScan;

  state(deviceId: string): DevState | undefined { return this.states.get(deviceId); }

  // ---- who's home: HA's person entities (phones, routers...). Only home or away, never where. ----
  private homes = new Map<string, { home: boolean | null; since: number }>();
  private entityOf = (p: Person) => (p.ha_person === "" ? undefined : p.ha_person || `person.${p.id}`);
  async pollPeople() {
    if (!this.read) return;
    for (const p of this.cfg().people) {
      const e = this.entityOf(p); if (!e) continue;
      let home: boolean | null = null;
      try { const s = await this.read(e); const v = String(s?.state ?? "").toLowerCase(); home = v === "home" ? true : v && !["unknown", "unavailable"].includes(v) ? false : null; } catch { home = null; }
      const prev = this.homes.get(p.id);
      if (!prev || prev.home !== home) this.homes.set(p.id, { home, since: this.now() });
    }
  }
  /** For tests: set whether someone is home. */
  setHome(personId: string, home: boolean | null) { this.homes.set(personId, { home, since: this.now() }); }
  whoIsHome() {
    const people = this.cfg().people;
    return { home: people.filter((p) => this.homes.get(p.id)?.home === true), away: people.filter((p) => this.homes.get(p.id)?.home === false) };
  }
  /** One line for FAITH's instructions, or nothing when HA doesn't know. */
  homeLine() {
    const { home, away } = this.whoIsHome();
    if (!home.length && !away.length) return undefined;
    return `At home right now: ${home.map((p) => p.name).join(", ") || "nobody"}.${away.length ? ` Away: ${away.map((p) => p.name).join(", ")}.` : ""}`;
  }

  /** The person id whose face the hub's face sensor reported in the last 30 seconds. */
  face(deviceId: string): string | undefined {
    const s = this.states.get(deviceId);
    if (!s?.face || this.now() - s.faceAt > 30_000) return undefined;
    const name = s.face.toLowerCase();
    return this.cfg().people.find((p) => p.id === name || p.name.toLowerCase() === name || p.face_names?.some((f) => f.toLowerCase() === name))?.id;
  }

  /** When the face that face() reports was last seen (0: none). */
  faceAt(deviceId: string): number { return this.face(deviceId) ? this.states.get(deviceId)!.faceAt : 0; }

  /** FAITH's own face ID saw this (a person id), or nobody it knows (null: an earlier sighting stops counting). */
  saw(deviceId: string, personId: string | null) {
    const prev = this.states.get(deviceId) ?? { present: null, since: this.now(), face: null, faceAt: 0 };
    this.states.set(deviceId, { ...prev, face: personId, faceAt: personId ? this.now() : 0 });
  }

  /** Snapshots of each face_camera while someone's there (or all the time when the screen has no presence sensor). */
  async scanCameras() {
    if (!this.scan || !this.cfg().face_id) return;
    const every = (this.cfg().face_id!.every_s) * 1000;
    for (const d of this.cfg().hub.devices) {
      if (!d.face_camera?.startsWith("camera.")) continue;
      const st = this.states.get(d.id);
      if (d.presence_entity && st?.present !== true) continue;
      if (st?.scanAt && this.now() - st.scanAt < every) continue;
      this.states.set(d.id, { ...(st ?? { present: null, since: this.now(), face: null, faceAt: 0 }), scanAt: this.now() });
      try { this.saw(d.id, await this.scan(d.id, d.face_camera)); } catch { /* camera away: keep the last */ }
    }
  }

  async poll() {
    await this.pollSensors();
    await this.scanCameras();
  }
  private async pollSensors() {
    if (!this.read) return;
    const read = this.read;
    for (const d of this.cfg().hub.devices) {
      const prev = this.states.get(d.id) ?? { present: null, since: this.now(), face: null, faceAt: 0 };
      const next = { ...prev };
      if (d.presence_entity) {
        let present: boolean | null = null;
        try {
          const s = await read(d.presence_entity);
          const v = String(s?.state ?? "").toLowerCase();
          present = PRESENT.has(v) || (Number(v) > 0) ? true : ABSENT.has(v) ? false : null;
        } catch { present = null; }
        if (present !== prev.present) { next.present = present; next.since = this.now(); }
      }
      if (d.face_entity) {
        try {
          const s = await read(d.face_entity);
          const v = String(s?.state ?? "");
          if (v && !["unknown", "unavailable", "none", ""].includes(v.toLowerCase()) && v !== prev.face) { next.face = v; next.faceAt = this.now(); }
          else if (v && v === prev.face && s?.attributes?.last_seen) next.faceAt = Date.parse(s.attributes.last_seen) || prev.faceAt;
        } catch { /* keep the last */ }
      }
      this.states.set(d.id, next);
    }
  }

  /** For tests and HA webhooks: set a device's presence directly. */
  set(deviceId: string, present: boolean | null, face?: string) {
    const prev = this.states.get(deviceId);
    this.states.set(deviceId, { present, since: prev?.present === present ? prev.since : this.now(), face: face ?? prev?.face ?? null, faceAt: face ? this.now() : prev?.faceAt ?? 0 });
  }

  private peopleTimer?: NodeJS.Timeout;
  start(everyMs = 4000) {
    if (this.read && this.cfg().hub.devices.some((d) => d.presence_entity || d.face_entity || d.face_camera?.startsWith("camera."))) this.timer = setInterval(() => { this.poll().catch(() => {}); }, everyMs).unref();
    if (this.read) { this.pollPeople().catch(() => {}); this.peopleTimer = setInterval(() => { this.pollPeople().catch(() => {}); }, 60_000).unref(); }
  }
  stop() { if (this.timer) clearInterval(this.timer); if (this.peopleTimer) clearInterval(this.peopleTimer); }
}
