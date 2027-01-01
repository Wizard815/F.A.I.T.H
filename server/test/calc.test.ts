import test from "node:test";
import assert from "node:assert/strict";
import { evaluate, hasSum, tempNote } from "../src/harness/calc.js";
import { dateNote } from "../src/harness/direct.js";
import { biggerJob, onlyPromised } from "../src/harness/lean.js";
import { runLoop } from "../src/harness/llm.js";
import { fakeModel } from "./fakes.js";
import { parseConfig } from "../src/config.js";
import { buildApp } from "../src/app.js";

test("the calculator gets the sums the small model got wrong", () => {
  const round = (x: string) => Math.round(evaluate(x) * 100) / 100;
  assert.equal(round("18% of 64.50"), 11.61);
  assert.equal(round("212 / 26 * $3.05"), 24.87);
  assert.equal(round("129.99 * 0.85 * 1.06"), 117.12);
  assert.equal(round("1.5 * 10/4"), 3.75);
  assert.equal(round("2 3/4 * 16"), 44);
  assert.equal(round("(350-32)*5/9"), 176.67);
  assert.equal(round("ceil(610/45)"), 14);
  assert.equal(round("-2^2 + 1,000"), 996);
  for (const bad of ["", "1/0", "process.exit(1)", "2+", "constructor(1)", "(".repeat(500)]) assert.throws(() => evaluate(bad), bad);
});

test("sums are noticed, plain questions aren't", () => {
  for (const t of ["what is 47 times 83", "what's 18% of 64.50", "2 3/4 cups in tablespoons", "350 F in celsius", "a 86.40 bill with 20% tip split 3 ways", "I drive 212 miles at 26 mpg", "15% off $129.99 plus 6% tax"]) assert.ok(hasSum(t), t);
  for (const t of ["what's on the grocery list", "how do I get red wine out of carpet", "did the lions win"]) assert.ok(!hasSum(t), t);
});

test("a named date comes with its day count", () => {
  assert.match(dateNote("how many days until March 15", "2026-12-31")!, /2027-03-15, in 74 days\)/);
});

test("nothing said after a tool: asked once for the answer, then marked empty", async () => {
  let answers = "Blot it with cold water.";
  const model = await fakeModel((req: any) => {
    const last = req.messages.at(-1);
    return last.role === "tool" ? { content: "" } : /Answer me now/.test(last.content) ? { content: answers } : { tool_calls: [{ name: "look", args: {} }] };
  });
  const run = () => runLoop({ baseUrl: model.url, model: "m", messages: [{ role: "user", content: "red wine?" }], maxRounds: 4, tools: [{ name: "look", description: "", parameters: {}, run: async () => ({ ok: 1 }) }] });
  assert.equal((await run()).text, answers);
  answers = "";
  assert.equal((await run()).empty, true);
  model.close();
});

test("scaling a recipe goes to the big model; \"I can search\" is only a promise", () => {
  assert.ok(biggerJob("a recipe for 4 uses 1.5 lb beef and 2/3 cup broth, how much for 10"));
  assert.ok(!biggerJob("what's the recipe for tonight"));
  assert.ok(onlyPromised("I can search for how to get red wine out of carpet."));
});

test("temperatures are converted in code", () => {
  assert.equal(tempNote("350 F in celsius"), "[350°F = 176.7°C, already worked out.]");
  assert.equal(tempNote("what is 100 degrees Celsius in Fahrenheit?"), "[100°C = 212°F, already worked out.]");
  assert.equal(tempNote("convert 350°F to C"), "[350°F = 176.7°C, already worked out.]");
  for (const t of ["add 2 c to the list", "it's 70 f outside", "350 f in the oven"]) assert.equal(tempNote(t), undefined, t);
});

test("a mix ratio is not a sum", () => {
  assert.equal(hasSum("what is the ratio for rumchata with chocolate milk? 1 parts each?"), false);
});

test("a typed chat on the big model gets the day count too", async () => {
  const model = await fakeModel(() => ({ content: "74 days." }));
  const cfg = parseConfig({ model: { base_url: model.url, model: "faith-big" }, people: [{ id: "wizard", name: "Wizard", role: "admin" }] }, {});
  const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  try {
    await A.agent.turn({ caller: { scope: { kind: "person", person: cfg.people[0] }, channel: "web", label: "wizard" }, text: "how many days until March 15?" });
    const sent = model.calls.at(-1).messages.at(-1).content;
    assert.match(sent, /March 15 = .*in \d+ days/);
    assert.doesNotMatch(sent, /calculate tool/);
  } finally { await A.app.close(); model.close(); }
});
