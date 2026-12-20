import { envValue, type Config, type HubDevice, type Person } from "./config.js";
import type { Db } from "./db.js";
import { VoiceError } from "./voice.js";

export type FaceSeen = { box: [number, number, number, number]; person?: Person; score?: number };

/** FAITH's own face ID. The voiceid service (voiceid/) finds the faces in a
 *  picture and turns each into 128 numbers; FAITH keeps a few of those per
 *  person (never the picture) and compares. Like a voice, a face only says who
 *  is *probably* there: it suggests a sign-in tile, checks a voice, and signs
 *  in by itself only on a screen with face_unlock. A printed photo can fool it. */
export class Faces {
  constructor(private db: Db, private cfg: () => Config, private env: NodeJS.ProcessEnv = process.env) {
    db.exec("CREATE TABLE IF NOT EXISTS faceprints (id INTEGER PRIMARY KEY AUTOINCREMENT, person_id TEXT NOT NULL, print TEXT NOT NULL, created_at INTEGER NOT NULL)");
    db.exec("CREATE INDEX IF NOT EXISTS faceprints_person ON faceprints (person_id)");
  }
  enabled() { return !!(this.cfg().face_id && this.cfg().voice_id); }

  /** The faces in a picture (biggest first), as voiceid sees them. */
  async embed(image: Buffer, mime: string): Promise<{ embedding: number[]; box: [number, number, number, number] }[]> {
    const v = this.cfg().voice_id;
    if (!v || !this.cfg().face_id) throw new VoiceError(503, "Face ID isn't set up (face_id: and voice_id.url in faith.yaml).");
    const token = envValue(v.token_env, this.env);
    let r: Response;
    try { r = await fetch(`${v.url}/face`, { method: "POST", body: new Uint8Array(image), headers: { "Content-Type": mime || "image/jpeg", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, signal: AbortSignal.timeout(20_000) }); }
    catch (e: any) { throw new VoiceError(502, `Couldn't reach the face ID service (${e?.cause?.code || e?.message}). Check that the voiceid container is running.`); }
    const d: any = await r.json().catch(() => ({}));
    if (r.status === 503) throw new VoiceError(503, "The voiceid service has no face models. Rebuild its image (voiceid/Dockerfile fetches them).");
    if (!r.ok) throw new VoiceError(r.status === 400 || r.status === 415 ? 400 : 502, d?.error || `The face ID service answered ${r.status}.`);
    if (!Array.isArray(d.faces)) throw new VoiceError(502, "The face ID service sent no faces list.");
    return d.faces.filter((f: any) => Array.isArray(f?.embedding) && f.embedding.length).map((f: any) => ({ embedding: f.embedding.map(Number), box: (Array.isArray(f.box) ? f.box : [0, 0, 0, 0]).slice(0, 4).map(Number) }));
  }

  /** Add a photo to someone's face. It must show one face only, so nobody else's face is taught as theirs. */
  async enroll(person: Person, image: Buffer, mime: string) {
    const faces = await this.embed(image, mime);
    if (!faces.length) throw new VoiceError(400, "No face in that picture. Face the camera in good light, a little closer.");
    if (faces.length > 1) throw new VoiceError(400, `That picture has ${faces.length} faces. Take it with only ${person.name} in view.`);
    this.db.prepare("INSERT INTO faceprints (person_id, print, created_at) VALUES (?, ?, ?)").run(person.id, JSON.stringify(unit(faces[0].embedding)), Date.now());
    // Keep the newest few: faces change (haircut, glasses), and old prints only add noise.
    const keep = this.cfg().face_id?.keep ?? 12;
    this.db.prepare("DELETE FROM faceprints WHERE person_id = ? AND id NOT IN (SELECT id FROM faceprints WHERE person_id = ? ORDER BY id DESC LIMIT ?)").run(person.id, person.id, keep);
    return { person: person.id, samples: this.count(person.id) };
  }
  forget(personId: string) { this.db.prepare("DELETE FROM faceprints WHERE person_id = ?").run(personId); }
  count(personId: string) { return Number((this.db.prepare("SELECT COUNT(*) AS n FROM faceprints WHERE person_id = ?").get(personId) as any)?.n ?? 0); }
  status() { return this.cfg().people.map((p) => ({ person: p.id, name: p.name, samples: this.count(p.id) })); }

  /** The closest person to one face, among `among` (ids; empty = everyone), or none.
   *  Each person scores by their two best prints, so one lucky print doesn't decide it. */
  match(e: number[], among: string[] = []) {
    const f = this.cfg().face_id, threshold = f?.threshold ?? 0.5, margin = f?.margin ?? 0.06, q = unit(e);
    const per = new Map<string, number[]>();
    for (const r of this.db.prepare("SELECT person_id, print FROM faceprints").all() as any[]) {
      if (among.length && !among.includes(r.person_id)) continue;
      const v = JSON.parse(r.print) as number[], s = v.reduce((a, x, i) => a + x * (q[i] ?? 0), 0);
      per.set(r.person_id, [...(per.get(r.person_id) ?? []), s]);
    }
    const scored = [...per].map(([id, ss]) => { const top = ss.sort((a, b) => b - a).slice(0, 2); return { id, score: top.reduce((a, b) => a + b, 0) / top.length }; }).sort((a, b) => b.score - a.score);
    const best = scored[0], second = scored[1]?.score ?? -1;
    // Too close to call between two people is no answer at all.
    if (!best || best.score < threshold || best.score - second < margin) return undefined;
    const person = this.cfg().people.find((p) => p.id === best.id);
    return person ? { person, score: best.score } : undefined;
  }

  /** Who is in this picture, among the people a screen knows. */
  async identify(image: Buffer, mime: string, among: string[] = []): Promise<FaceSeen[]> {
    return (await this.embed(image, mime)).map((f) => { const m = this.match(f.embedding, among); return { box: f.box, ...(m ? { person: m.person, score: m.score } : {}) }; });
  }
}

const unit = (v: number[]) => { const n = Math.hypot(...v) || 1; return v.map((x) => x / n); };

/** Whether a screen has any way to see faces: HA's face sensor, or FAITH's own face ID. */
export const hasFace = (dev: HubDevice | undefined) => !!(dev?.face_entity || dev?.face_camera);

/** Whose faces and voices a screen matches: its people: (or its group's members; config fills that in).
 *  [] means everyone: unset people, or a family-only screen where nobody signs in but a voice can still say who's talking. */
export const peopleAt = (dev: HubDevice | undefined) => dev?.people ?? [];

/** The one person a screen's camera sees, or none. Two people in view: the biggest face (the one at the
 *  screen) counts only when it's clearly bigger; otherwise nobody, so a passer-by can't speak for them. */
export function oneAt(seen: FaceSeen[]): Person | undefined {
  if (!seen.length) return undefined;
  const area = (f: FaceSeen) => f.box[2] * f.box[3];
  if (seen.length > 1 && area(seen[1]) > area(seen[0]) * 0.5) return undefined;
  return seen[0].person;
}
