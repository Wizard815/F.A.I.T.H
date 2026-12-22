import test from "node:test";
import assert from "node:assert/strict";
import { directAsk, directSay } from "../src/harness/direct.js";

const today = "2026-12-21"; // a Monday
const ev = (title: string, start: string, calendar = "Anderson Family") => ({ title, start, end: start, all_day: !start.includes("T"), calendar });
const events = [ev("Trash", "2026-12-23"), ev("Christmas Eve", "2026-12-24"), ev("Christmas Day", "2026-12-25"), ev("Dentist", "2026-12-28T15:30:00-05:00", "Household"), ev("Trash", "2026-12-30")];
const say = (q: string, out: any) => { const a = directAsk(q, today); return a && directSay(a, out, today); };
const inRange = (q: string) => { const a: any = directAsk(q, today); const end = new Date(`${a.args.start}T00:00:00Z`); end.setUTCDate(end.getUTCDate() + a.args.days); return { events: events.filter((e) => e.start.slice(0, 10) >= a.args.start && e.start.slice(0, 10) < end.toISOString().slice(0, 10)) }; };

test("when is it: the next one, with the right weekday", () => {
  assert.equal(say("When is trash day?", { events }), "Trash is Wednesday, December 23.");
  assert.equal(say("hey faith, when's Christmas", { events }), "Christmas Eve is Thursday, December 24. Christmas Day is Friday, December 25.");
  assert.equal(say("when is the dentist", { events }), "Dentist is Monday, December 28 at 3:30 PM.");
  assert.equal(say("when is the recital", { events }), undefined, "not on the calendar: a model answers");
  assert.equal(say("when is trash day", { events: [], errors: [{ calendar: "Family", error: "down" }] }), undefined, "a calendar that failed settles nothing");
});

test("what's on a day or a week", () => {
  const ask = (q: string) => say(q, inRange(q));
  assert.equal(ask("What's happening on Christmas?"), "Friday, December 25: Christmas Day.");
  assert.equal(ask("what's going on tomorrow"), "Nothing's on the calendar tomorrow, Tuesday, December 22.");
  assert.equal(ask("what's going on Saturday"), "Nothing's on the calendar on Saturday, December 26.");
  assert.equal(ask("What's on the family calendar this week?"), "Wednesday, December 23: Trash. Thursday, December 24: Christmas Eve. Friday, December 25: Christmas Day.");
  assert.match(ask("What's on the calendar the next two weeks?")!, /December 28: Dentist at 3:30 PM\. Wednesday, December 30: Trash\.$/);
  assert.equal((directAsk("what's on the calendar next week", today) as any).args.start, "2026-12-28");
  assert.equal((directAsk("what's going on this weekend", today) as any).args.start, "2026-12-26");
  assert.equal((directAsk("what's happening january 2nd", today) as any).args.start, "2027-01-02");
  assert.equal(directAsk("what's happening february 31", today), undefined);
});

test("groceries and the weather", () => {
  for (const q of ["What is on the grocery list?", "what's on the shopping list", "what groceries do we need"]) assert.equal(say(q, { items: [{ item: "Milk" }, { item: "Trash bags" }] }), "On the grocery list: Milk and Trash bags.", q);
  assert.equal(say("what's on the grocery list", { items: [] }), "The grocery list is empty.");
  assert.equal(say("what's on the grocery list", { error: "Home Assistant is down" }), undefined);
  assert.equal(say("What's the temperature outside?", { temperature: 35, unit: "°F", condition: "partlycloudy", days: [{ date: today, high: 41, low: 28 }] }), "It's 35°F outside and partly cloudy, with a high of 41 and a low of 28 today.");
});

test("anything with more to it goes to a model", () => {
  for (const q of ["what's the temperature", "add milk to the grocery list", "is milk on the grocery list", "what's on my calendar", "when is dinner", "when is the best time to visit", "when should we leave", "what's on the grocery list and the calendar",
    "what's the best evening this week for a movie night", "do i need a jacket", "what's happening with the dishwasher", "when is he home"]) assert.equal(directAsk(q, today), undefined, q);
});
