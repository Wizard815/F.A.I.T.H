import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Child } from "../src/child.js";

const quiet = () => { const lines: string[] = []; return { lines, log: { info: (m: string) => lines.push(m), warn: (m: string) => lines.push(m) } }; };
const wait = async (ok: () => boolean, ms = 5000) => { const end = Date.now() + ms; while (!ok() && Date.now() < end) await new Promise((r) => setTimeout(r, 10)); return ok(); };

test("child: starts again after it stops", async () => {
  const dir = mkdtempSync(join(tmpdir(), "faith-child-"));
  const script = join(dir, "s.mjs"), starts = join(dir, "starts");
  writeFileSync(script, `import { appendFileSync } from "node:fs"; appendFileSync(${JSON.stringify(starts)}, "x\\n"); process.exit(1);`);
  const { log, lines } = quiet();
  const c = new Child({ name: "wake words", command: process.execPath, args: [script], file: script, pause: 20, log });
  c.start();
  const count = () => existsSync(starts) ? readFileSync(starts, "utf8").split("\n").length - 1 : 0;
  assert.ok(await wait(() => count() >= 3), `started ${count()} times`);
  await c.stop();
  assert.ok(lines.some((l) => l.includes("starting it again")));
});

test("child: stopping FAITH stops it, and it isn't started again", async () => {
  const dir = mkdtempSync(join(tmpdir(), "faith-child-"));
  const script = join(dir, "s.mjs"), started = join(dir, "started");
  writeFileSync(script, `import { writeFileSync } from "node:fs"; writeFileSync(${JSON.stringify(started)}, "1"); setInterval(() => {}, 1000);`);
  const { log } = quiet();
  const c = new Child({ name: "wake words", command: process.execPath, args: [script], file: script, pause: 20, log });
  c.start();
  assert.ok(await wait(() => existsSync(started)));
  const t = Date.now();
  await c.stop();
  assert.ok(Date.now() - t < 5000, "it should stop on SIGTERM");
  await new Promise((r) => setTimeout(r, 100));
  assert.equal(c.starts, 1);
});

test("child: a missing script is a warning, not a crash", () => {
  const { log, lines } = quiet();
  const c = new Child({ name: "wake words", command: "python3", args: ["/nope/server.py"], file: "/nope/server.py", log });
  c.start();
  assert.equal(c.starts, 0);
  assert.match(lines[0], /isn't there/);
});
