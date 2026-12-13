import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { findTags, tagNote, hasTag, parseTagList, mergeTagLists, HOUSE_APPS, tagId, when } from "../src/tags.js";

// Shared with Radio Tower (internal/tags/testdata/cases.json): the same text gives the same tags in every app.
const shared = JSON.parse(readFileSync(new URL("./tags-cases.json", import.meta.url), "utf8"));

test("tags: the shared cases", () => {
  const vocab = { apps: parseTagList(shared.apps), places: parseTagList(shared.places) };
  const now = new Date(shared.now);
  assert.ok(shared.cases.length >= 30);
  for (const c of shared.cases) {
    const got = findTags(c.text, vocab, now, shared.tz);
    const pick = got.map((g, i) => ({ kind: g.kind, value: g.value, ...(c.want[i]?.text ? { text: g.text } : {}), ...(g.exact ? { exact: true } : {}) }));
    assert.deepEqual(pick, c.want, c.text);
    for (const g of got) assert.equal(c.text.slice(g.start, g.end), g.text, c.text);
  }
});

test("tags: the note a model reads, and lookups", () => {
  const ts = findTags(`"dinner" #kitchen {6:30pm} [[PLEX]]`, { apps: HOUSE_APPS, places: parseTagList("Kitchen") }, new Date("2026-12-12T20:00:00-06:00"), "America/Chicago");
  assert.equal(tagNote(ts), `Tags: event "dinner"; place kitchen (Kitchen); time {6:30pm} = 2026-12-12T18:30:00-06:00, marked exact; app plex (Plex)`);
  assert.ok(hasTag(ts, "app", "Plex") && !hasTag(ts, "app", "argos") && hasTag(ts, "place", "kitchen"));
  assert.equal(tagNote([]), "");
  for (const [a, b] of [["T.I.T.A.N", "titan"], ["Living Room", "living-room"], ["living_room", "living-room"], [" PLEX ", "plex"]]) assert.equal(tagId(a), b);
  const l = mergeTagLists(HOUSE_APPS, parseTagList("Plex|plex media server, Sonarr"));
  assert.equal(l.length, HOUSE_APPS.length + 1);
  assert.equal(findTags("[[Plex Media Server]]", { apps: l, places: [] })[0].value, "plex");
});

test("tags: times across a clock change and in UTC", () => {
  // US clocks go back on 2026-11-01: a time the day after is -06:00, the day before -05:00.
  assert.equal(when("tomorrow 9am", new Date("2026-10-31T12:00:00-05:00"), "America/Chicago"), "2026-11-01T09:00:00-06:00");
  assert.equal(when("6pm", new Date("2026-10-31T12:00:00-05:00"), "America/Chicago"), "2026-10-31T18:00:00-05:00");
  assert.equal(when("{x}", new Date(), "UTC"), undefined);
  assert.equal(when("noon", new Date("2026-12-12T08:00:00Z"), "UTC"), "2026-12-12T12:00:00Z");
});

test("tags: rough input never breaks a span", () => {
  for (const s of ["", "{", "}}{{", "[[", "[[]]", "#", "@", '"', "'''", "{}", "{ }", "```[[x]]```", "éé #café [[été]] 😀 [[plex]] {6pm}"])
    for (const g of findTags(s, { apps: HOUSE_APPS, places: [] })) assert.equal(s.slice(g.start, g.end), g.text);
});

test("tags: FAITH's model gets the tags of the message, with the time worked out", async () => {
  const { parseConfig } = await import("../src/config.js");
  const { buildApp } = await import("../src/app.js");
  const { fakeModel } = await import("./fakes.js");
  const model = await fakeModel(() => ({ content: "Noted." }));
  const cfg = parseConfig({ model: { base_url: model.url, model: "m" }, people: [{ id: "wizard", name: "Wizard", role: "admin" }], tags: { apps: ["Sonarr|tv"], places: "Kitchen, Back Porch" } }, { FAITH_TAG_PLACES: "Garage" });
  assert.deepEqual(cfg.tags.places, ["Kitchen", "Back Porch", "Garage"]);
  const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  try {
    const caller = { scope: { kind: "person", person: cfg.people[0] }, channel: "personal", label: "wizard" } as any;
    await A.agent.turn({ caller, text: `put "dinner" at the #back_porch {6:30pm} on the list, and is [[TV]] ok?` });
    const sys = String(model.calls.at(-1).messages[0].content);
    assert.match(sys, /event "dinner"; place back-porch \(Back Porch\); time \{6:30pm\} = \d{4}-\d{2}-\d{2}T18:30:00/);
    assert.match(sys, /app sonarr \(Sonarr\)/);
    assert.match(sys, /never orders/);
    const n = model.calls.length;
    await A.agent.turn({ caller, text: "how are the lights" });
    assert.doesNotMatch(String(model.calls[n].messages[0].content), /Tags:/, "no tags, no line");
  } finally { await A.app.close(); model.close(); }
});
