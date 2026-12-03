// A helper program FAITH runs inside its own container, so Unraid needs one
// FAITH container instead of two. Today that's the wake-word server
// (FAITH_WAKE in the all-in-one image, Dockerfile.all-in-one).
//
// It stays its own process with its own port. If it stops, it starts again
// after a pause; when FAITH stops, so does it.
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname } from "node:path";

export interface ChildOptions {
  name: string;          // for the log
  command: string;       // e.g. python3
  args: string[];        // e.g. ["/wake/server.py"]
  file?: string;         // wait until this file exists before starting (the script)
  pause?: number;        // ms between restarts (30 s)
  env?: NodeJS.ProcessEnv;
  log: { info(msg: string): void; warn(msg: string): void };
}

export class Child {
  private proc?: ChildProcess;
  private timer?: NodeJS.Timeout;
  private stopped = false;
  starts = 0;

  constructor(private o: ChildOptions) {}

  start(): void {
    if (this.stopped) return;
    if (this.o.file && !existsSync(this.o.file)) {
      this.o.log.warn(`${this.o.name}: ${this.o.file} isn't there, so it's off. Use the all-in-one image (Dockerfile.all-in-one) or unset its variable.`);
      return;
    }
    this.starts++;
    const p = spawn(this.o.command, this.o.args, {
      cwd: this.o.file ? dirname(this.o.file) : undefined,
      env: this.o.env ?? process.env,
      stdio: ["ignore", "inherit", "inherit"],
    });
    this.proc = p;
    p.on("error", (e) => this.o.log.warn(`${this.o.name} couldn't start: ${e.message}`));
    p.on("exit", (code, sig) => {
      this.proc = undefined;
      if (this.stopped) return;
      const pause = this.o.pause ?? 30_000;
      this.o.log.warn(`${this.o.name} stopped (${sig ?? `exit ${code}`}); starting it again in ${Math.round(pause / 1000)} s.`);
      this.timer = setTimeout(() => this.start(), pause);
    });
  }

  // Ask nicely, then insist after 10 s.
  async stop(): Promise<void> {
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    const p = this.proc;
    if (!p || p.exitCode !== null) return;
    await new Promise<void>((done) => {
      const kill = setTimeout(() => p.kill("SIGKILL"), 10_000);
      p.once("exit", () => { clearTimeout(kill); done(); });
      p.kill("SIGTERM");
    });
  }
}
