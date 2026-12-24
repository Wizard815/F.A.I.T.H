import test from "node:test";
import assert from "node:assert/strict";
import { HURRY, LANDING_GAP, TALKS_AFTER, comeHome, exitDistance, flightTime, flown, speed } from "../../web/src/emblem/flight-math.js";

// The emblem's bees: off the screen when a task goes out, home when the answer is ready.
const tablet = { w: 1280, h: 800 }, x = 200, y = 300, M = 40;
const near = (a: number, b: number, by = 0.01) => assert.ok(Math.abs(a - b) < by, `${a} is about ${b}`);

test("every way out ends past the edge, however the bee heads", () => {
  for (let a = 0; a < 6.28; a += 0.1) {
    const d = exitDistance(x, y, a, tablet, M), px = x + d * Math.cos(a), py = y + d * Math.sin(a);
    near(Math.max(-px, px - tablet.w, -py, py - tablet.h), M);
  }
});

test("a further edge takes longer, and time and distance agree both ways", () => {
  const v = speed(tablet);
  assert.ok(flightTime(exitDistance(x, y, 0, tablet, M), v) > flightTime(exitDistance(x, y, Math.PI, tablet, M), v), "right is further than left");
  for (const d of [1, 100, 1500]) near(flown(flightTime(d, v), v), d);
  assert.equal(flown(0, v), 0);
});

test("bees land one right after the other, never before they could have flown back", () => {
  const v = speed(tablet), bees = [{ ang: 0, turn: 1 as const, start: 0 }, { ang: Math.PI, turn: -1 as const, start: 0.25 }, { ang: 2, turn: 1 as const, start: 0.5 }];
  for (const now of [0.1, 3, 30]) {
    const home = comeHome(bees, now, x, y, tablet, M), lands = home.map((h) => h.land).sort((a, b) => a - b);
    near(lands[1] - lands[0], LANDING_GAP); near(lands[2] - lands[1], LANDING_GAP);
    home.forEach((h, i) => {
      const away = bees[i].start + flightTime(exitDistance(x, y, bees[i].ang, tablet, M), v), back = flightTime(exitDistance(x, y, h.ang, tablet, M), h.v);
      assert.ok(h.v >= v && h.v <= v * HURRY + 0.001);
      assert.ok(h.land - back >= Math.max(now, away) - 0.001, "out of sight first, and only once the answer is there");
    });
    assert.ok(lands[2] - now < 4, "soon after the answer");
    if (now > 2) assert.ok(lands[0] - now <= TALKS_AFTER + 0.3, "home about when FAITH starts talking");
  }
});

test("a quick answer brings a bee back close to where it left, a slow one further round", () => {
  const b = [{ ang: 1, turn: 1 as const, start: 0 }], turned = (now: number) => comeHome(b, now, x, y, tablet, M)[0].ang - 1;
  assert.ok(turned(0.1) > 0 && turned(0.1) < 0.5);
  assert.ok(turned(3) > turned(0.1));
});
