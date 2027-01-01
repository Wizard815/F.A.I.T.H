import test from "node:test";
import assert from "node:assert/strict";
import { askedBefore, dateNote, directAsk, directSay, settledOn } from "../src/harness/direct.js";

const today = "2026-12-21"; // a Monday
const ev = (title: string, start: string, calendar = "Anderson Family") => ({ title, start, end: start, all_day: !start.includes("T"), calendar });
const events = [ev("Trash", "2026-12-23"), ev("Christmas Eve", "2026-12-24"), ev("Christmas Day", "2026-12-25"), ev("Dentist", "2026-12-28T15:30:00-05:00", "Household"), ev("Trash", "2026-12-30")];
const say = (q: string, out: any) => { const a = directAsk(q, today); return a && directSay(a, out, today); };
const inRange = (q: string) => { const a: any = directAsk(q, today); const end = new Date(`${a.args.start}T00:00:00Z`); end.setUTCDate(end.getUTCDate() + a.args.days); return { events: events.filter((e) => e.start.slice(0, 10) >= a.args.start && e.start.slice(0, 10) < end.toISOString().slice(0, 10)) }; };

test("when is it: the next one, with the right weekday", () => {
  assert.equal(say("When is trash day?", { events }), "Trash is Wednesday, December 23, in 2 days.");
  assert.equal(say("hey faith, when's Christmas", { events }), "Christmas Eve is Thursday, December 24, in 3 days. Christmas Day is Friday, December 25, in 4 days.");
  assert.equal(say("when is the dentist", { events }), "Dentist is Monday, December 28 at 3:30 PM, in 7 days.");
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
  for (const q of ["what's the temperature", "add milk to the grocery list", "what's on my calendar", "when is dinner", "when is the best time to visit", "when should we leave", "what's on the grocery list and the calendar",
    "what's the best evening this week for a movie night", "what's happening with the dishwasher", "when is he home"]) assert.equal(directAsk(q, today), undefined, q);
});

test("a day said sideways", () => {
  const start = (q: string) => (directAsk(q, today) as any)?.args.start;
  for (const q of ["Do we have anything the day after Christmas?", "is anything happening the day after christmas", "are we free the 26th", "anything going on Saturday night?", "any plans december 26"]) assert.equal(start(q), "2026-12-26", q);
  assert.equal(start("what's going on a week from Wednesday"), "2026-12-30");
  assert.equal(start("what's happening the day after tomorrow"), "2026-12-23");
  assert.equal(start("are we busy the 5th"), "2027-01-05", "the next 5th");
  assert.equal(directAsk("what's happening next friday", today), undefined, "this week's or next's? a model asks");
  const q = "Do we have anything the day after Christmas?";
  assert.equal(say(q, inRange(q)), "Nothing's on the calendar on Saturday, December 26.");
});

test("shopping without the word grocery, and one thing on the list", () => {
  for (const q of ["Do we need anything from the store?", "anything we need from the store", "what are we out of", "is there anything on the shopping list", "what do we need to buy"]) assert.equal(say(q, { items: [{ item: "Milk" }] }), "On the grocery list: Milk.", q);
  const items = { items: [{ item: "Whole milk" }, { item: "Trash bags" }] };
  assert.equal(say("is there milk on the grocery list", items), "Yes, Whole milk is on the grocery list.");
  assert.equal(say("do we need eggs", items), "I don't see eggs on the grocery list.");
  for (const q of ["do we need a babysitter", "do we need to leave early", "do we need milk and eggs"]) assert.equal(directAsk(q, today), undefined, q);
});

test("rain, a jacket, and another day's weather", () => {
  const w = { temperature: 35, unit: "\u00b0F", condition: "cloudy", days: [{ date: today, condition: "cloudy", high: 41, low: 28, rain: 10 }, { date: "2026-12-22", condition: "snowy", high: 33, low: 20, rain: 80 }] };
  assert.equal(say("do I need a jacket today", w), "Yes, a warm one. Today has a high of 41\u00b0F and a low of 28.");
  assert.equal(say("will it snow tomorrow", w), "Yes, probably. Tomorrow: snowy, 80% chance of rain or snow.");
  assert.equal(say("do i need an umbrella", w), "It doesn't look like it. Today: cloudy, 10% chance of rain or snow.");
  assert.equal(say("what's the weather tomorrow", w), "Tomorrow: snowy, with a high of 33\u00b0F and a low of 20, and 80% chance of rain or snow.");
  assert.equal(say("what's the weather friday", w), undefined, "past the forecast: a model answers");
});

test("trash, and a follow-up about another day", () => {
  for (const q of ["when does the trash go out", "when do we take out the trash", "when do I put the trash out"]) assert.equal(say(q, { events }), "Trash is Wednesday, December 23, in 2 days.", q);
  const first = directAsk("what's happening on christmas", today)!;
  assert.equal((directAsk("and the day after?", today, first) as any).args.start, "2026-12-26");
  assert.equal((directAsk("what about new year's eve", today, first) as any).args.start, "2026-12-31");
  const byModel = askedBefore("could mom come over on christmas maybe", today);
  assert.equal((directAsk("and the day after?", today, byModel) as any).args.start, "2026-12-26", "after a question a model answered too");
  assert.equal((directAsk("what about tomorrow", today, askedBefore("is it cold on christmas", today)) as any).day, "2026-12-22");
  const when = directAsk("when is the dentist", today)!;
  assert.equal((directAsk("and the day after?", today, settledOn(when, { events }, today)) as any).args.start, "2026-12-29", "from the day the answer gave");
  assert.equal(askedBefore("christmas or new year's eve?", today), undefined);
  assert.deepEqual((directAsk("what's happening at the end of the month", today) as any).args, { start: "2026-12-25", days: 7 });
  assert.equal(directAsk("and the day after?", today), undefined, "nothing came before it");
});

test("dates are worked out for the models too", () => {
  assert.equal(dateNote("could we do dinner with mom the day after Christmas or the 28th?", today), "[the day after Christmas = Saturday, December 26 (2026-12-26, in 5 days); the 28th = Monday, December 28 (2026-12-28, in 7 days).]");
  assert.equal(dateNote("add milk", today), undefined);
});

test("the end of the month, after Christmas, and a next Monday that can only be one day", () => {
  const args = (q: string, today = "2026-12-22") => (directAsk(q, today) as any)?.args;
  assert.deepEqual(args("What does the end of the month look like for us?"), { start: "2026-12-25", days: 7 });
  assert.deepEqual(args("What's coming up after Christmas?"), { start: "2026-12-26", days: 7 });
  assert.deepEqual(args("What are we doing next Monday?"), { start: "2026-12-28", days: 1 });
  assert.deepEqual(args("what's happening next Tuesday"), { start: "2026-12-29", days: 1 }, "said on a Tuesday: not today");
  assert.equal(args("What are we doing next Friday?"), undefined, "this one or the one after: not guessed");
  assert.equal(args("what does the plumber look like"), undefined);
});

test("chores and tasks, also \"for the family\": answered from the list, not by a model (E2B offered to check, 2026-12-24)", () => {
  const ask = (q: string) => directAsk(q, today) as any;
  assert.deepEqual(ask("What chores are left for the family?"), { kind: "tasks", tool: "task_list", args: { list: "family chores" }, name: "family" });
  assert.deepEqual(ask("what chores are left"), { kind: "tasks", tool: "task_list", args: { list: "chores" } });
  assert.deepEqual(ask("what's on the task list for today"), { kind: "tasks", tool: "task_list", args: {} });
  assert.deepEqual(ask("what tasks are left for us?"), { kind: "tasks", tool: "task_list", args: {} });
  assert.deepEqual(ask("what's on the chores for the household"), { kind: "tasks", tool: "task_list", args: { list: "household chores" }, name: "household" });
  assert.equal(ask("what chores are left for tomorrow"), undefined, "another day: a model answers");
  assert.equal(ask("what's on my to-do list for the family"), undefined, "somebody's own list: a model asks whose");
  assert.equal(directSay(ask("What chores are left for the family?"), { items: [{ item: "Bins out" }, { item: "Feed the cat" }] }, today), "On the family task list: Bins out and Feed the cat.");
});

test("the live misses of 2026-12-24: snow is not rain, days away, no made-up birthdays, store and count", () => {
  const w = { temperature: 30, unit: "\u00b0F", condition: "snowy", days: [{ date: today, condition: "snowy", high: 31, low: 22, rain: 70 }] };
  assert.equal(say("Is it going to rain today?", w), "Snow, not rain. Today: snowy, 70% chance of rain or snow.");
  assert.equal(say("will it snow today", w), "Yes, probably. Today: snowy, 70% chance of rain or snow.");
  assert.equal(say("What day is garbage day again?", { events: [ev("Garbage day", "2026-12-27")] }), "Garbage day is Sunday, December 27, in 6 days.");
  assert.equal(say("When is Grandma's birthday?", { events }), "I don't see Grandma's birthday on the calendar in the next six weeks.");
  assert.equal(say("when is the recital", { events }), undefined, "anything else not found still goes to a model");
  const list = { items: [{ item: "Milk" }, { item: "Eggs" }, { item: "Paper towels" }] };
  assert.equal(say("What do I need to grab at the store?", list), "On the grocery list: Milk, Eggs and Paper towels.");
  assert.equal(say("what should I pick up on the way home", list), "On the grocery list: Milk, Eggs and Paper towels.");
  assert.equal(say("How many things are on the list?", list), "There are 3 things on the grocery list.");
});
