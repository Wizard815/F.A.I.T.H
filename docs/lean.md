# Lean mode: FAITH on a small model

FAITH's normal turn is built for a capable tool-calling model on Argos: a long prompt (who's who, every source, how the house is set up), up to 32 tools, 16 past messages and 4,000 characters of wiki context. A small model (Gemma 4 E2B or E4B, Qwen3 1.7B or 4B, Llama 3.2 3B) gets lost in that. It picks the wrong tool, forgets the question, or takes a minute just to read the prompt.

Lean mode gives a small model a turn built for its size.

| | Normal | Lean (defaults) |
|---|---|---|
| Prompt | the full family prompt, the source list, HA's house map | who, where, the family's names, five rules |
| Tools | up to `tools.max` (32); FAITH's own and `tools.always` always kept | `lean.max_tools` (8), picked for the question; only `lean.always` is always kept |
| Tool descriptions | as the source wrote them | first sentence, at most `lean.describe_chars` (140); parameter notes cut to one sentence |
| Past messages | `model.history_messages` (16) | `lean.history_messages` (6) |
| Wiki context | `model.context_chars` (4000) | `lean.context_chars` (1200) |
| Tool rounds | `model.max_rounds` (6) | `lean.max_rounds` (3) |

What doesn't change: tokens, roles, approvals and Yes cards. Every tool still goes through `Agent.wrap`. A tool the shortlist left out still runs if the model names it, with the same checks. A turn with a photo takes the full path and the vision model, unless `lean.images` is on.

## Photos on the small model (`lean.images`)

If `lean.model` can read pictures (llama.cpp needs its `--mmproj` file), set `lean.images: true`. A photo then goes to the small model first, on every channel, and it can still hand over to the big one. What's in a photo is never taken as a request: every change in that turn waits for a Yes, as before. Camera looks still use the vision model.

## Turn it on

```yaml
lean:
  channels: [voice]          # which channels get lean turns; "*" for every turn
  model: gemma-4-e4b         # an Argos model id; leave it out to use model.model with lean rules
  # max_tools: 8
  # always: [GetLiveContext] # tools offered on every lean turn, whatever the question
  # tools: [HassTurnOn, HassTurnOff, GetLiveContext, allglance_*] # a fixed list: exactly these, every turn, no picking
  # history_messages: 6
  # context_chars: 1200
  # max_rounds: 3
  # describe_chars: 140
  # images: false            # true when lean.model reads pictures
```

- **A small model for voice only.** `channels: [voice]` and `model:` set. Spoken requests go to the small, fast model, and everything else keeps the big one.
- **FAITH's only model is small** (a mini PC, a laptop, no GPU). `channels: ["*"]` and no `model:`.
- `FAITH_LEAN=voice,ha` (or `*`) in the environment sets `channels` without editing the file.

The channels are `hub`, `personal`, `api`, `voice`, `mattermost`, `ha` and `routine`. FAITH refuses to start on any other name.

## Small model first, big model when needed

With `lean.model` set, the small model answers first on the lean channels. It gets one more tool, `ask_bigger_model`. For anything more than a quick look-up or a simple change, it hands the question to `model.model`, which answers with its full prompt and tools. The person sees one answer.

```yaml
lean:
  channels: [ha, voice]      # the tablets and satellites
  model: gemma-4-e2b         # small and fast, e.g. on the T400
  # escalate: true           # the default; false keeps every lean answer on the small model
```

- The small model also hands over when it fails (not loaded, an error).
- **Plain look-ups need no model at all.** "What's on the grocery list?", "what's the weather?", "what's on the calendar this week?", "what's happening on Christmas?" and "when is trash day?" are answered from the data (`server/src/harness/direct.ts`), with the same tokens. So are days said sideways ("the day after Christmas", "a week from Wednesday", "the 28th"), "do we need anything from the store?", "is there milk on the list?", rain and jacket questions, and a follow-up like "and the day after?". Anything worded another way goes to the small model, with the dates in the question already worked out for it. `lean.direct: false` turns this off.
- **Some questions skip the small model.** Planning, choosing the best option and writing ("help me plan a party", "what's the best evening for a movie") go straight to the big one, by their words. A small model tends to answer those badly instead of handing them over. A plain change ("add milk") never skips.
- **"I don't know" goes to the big model.** The small model's first sentence is held back. If it says it doesn't have the information, the big model answers and the person never sees the first try. This costs the big model's time when nobody knows the answer.
- **Everyday questions are answered from what the model knows.** A drink ratio, a sum, a unit or how something works needs no tool, and both prompts say so. Family and house facts still come only from tools. With web search set up (`web.url` or `SEARXNG_URL`, see `config/faith.example.yaml`), both models get `web_search` for news, scores and anything they aren't sure of. The small model always has it, on top of its other tools. If the search is down, FAITH still answers what it can and says it couldn't check. A search result counts like a photo: a change later in the same turn waits for your Yes.
- Running out of steps, or "I'll check that for you" without checking, goes to the big model too.
- On the lean channels both models get the next two weeks of the calendars that view may see, a line a day. "When is trash day?" then needs no tool.
- **Money on a shared screen** gets "sign in to FAITH" straight away. Without that, a model looked at the tasks and said there were no subscriptions.
- **Plain list changes need no model either.** "Remove the milk and trash bags from the grocery list" and "add bread and eggs to the grocery list" are done item by item, through the same approval and action log as any change. A name that fits two things on the list, "everything", or a longer sentence goes to a model. When nothing named is on the screen's own list but all of it is on the one other list it may use, that list is changed, and the answer says which.
- **Task lists** work the same way when the group has a `task_list`: "what's on the task list?", "add wash and fold the towels to the to-do list" (one task, never split), "check off vacuum on the tasks list". "We need milk" and "we're out of eggs" go on the grocery list. "What's next?" is the next event.
- **Read aloud** (`voice`), an answer loses its bullets, asterisks and links, also while it streams. A model is asked for 40 words at most, and a long calendar look-up names the first five things and how many more there are.
- **A list by its name** ("what's in the family groceries?") is that list. A group's screen can only open another group's own list when `groups[].also_lists` names it.
- **"I've added it" has to be true.** If no tool changed anything, the small model's claim is held back and the big model takes over. With `escalate: false`, the model is told once and then FAITH says plainly that nothing changed. Out of steps, it gets one last call without tools to say what it found.
- The small model gets the next seven days with their dates, so it doesn't work out weekdays itself.
- `ask_bigger_model` takes one of the `max_tools` places.
- **Never twice for a change.** Once the small model has changed something, or a change waits for a Yes or an approval, it can't hand over. It finishes the job itself.
- FAITH's log line `turn timing` has `handed_over` with the small model's reason.
- HA's own sentence matcher still goes first (`fast_path`): "turn off the kitchen light" needs no model at all.

## Which small model

Run it in Argos like any other model, then name it in `lean.model`.

- **Gemma 4 E4B** is the first pick: Google built E2B and E4B for phones and laptops, and they call tools. **E2B** is faster and weaker.
- GGUF files for llama.cpp (Argos): `unsloth/gemma-4-E4B-it-GGUF` and `unsloth/gemma-4-E2B-it-GGUF`. Q4_K_M is about 5.0 GB (E4B) and 3.1 GB (E2B). llama.cpp loads all of the weights, so these are bigger than the phone figures Google gives.
- Google's mobile builds (`litert-community/gemma-4-E2B-it-litert-lm`, about 2.0-2.6 GB) run on LiteRT-LM, not llama.cpp. They're for an app that runs the model itself (see Omi's `omi-host/PHONE-LLM.md`), not for Argos.
- Qwen3 4B with thinking off is a good second choice.

## What goes wrong

- **The answer uses the wrong tool or none.** Raise `max_tools` a little (10-12), or put the tool in `lean.always`. With `model.embed_model` set, the shortlist is picked by meaning, which helps a lot more than adding tools.
- **It says it has no weather.** Set `board.weather_entity` (like `weather.home`): that gives FAITH a small `board_weather` tool. If `roles.household.connectors` is set, add `board` to it, or the shared screens never get the tool. Without it the small model has to read Home Assistant's whole list of devices.
- **It forgets what was said three questions ago.** That's `history_messages`. Each message costs the small model reading time; 6 is a trade.
- **The answer is slow anyway.** Check that `lean.model` names a model Argos really serves, and that it isn't swapping models for every request (`parallel`, Argos's groups).
- **A big job on a small model.** Lean mode doesn't make a small model good at long jobs (a week's meal plan, a receipt with 40 lines). Keep those channels on the big model.

## Checking it

`EVAL_MODEL=<small model> FAITH_LEAN='*' node --import tsx server/scripts/eval.ts` runs the 15 family requests with lean turns. Compare the score with and without `FAITH_LEAN`.

## A fixed tool list (`lean.tools`)

By default the small model gets tools picked for each question. When the pick changes, the tool list near the top of the prompt changes. The model server then reads the whole prompt again. On a T400 that costs 5-6 s a question (about 1,900 tokens at 355 tokens/s), and much more with a slower 4B model.

Set `lean.tools` to a list of tool names (globs work) to offer exactly those on every lean turn, in the toolbox's order. `max_tools` and `always` are then not used. A tool left off the list still runs if the model names it, with the same checks. Keep the list to what voice and the HA card really use.

Today's context ("About ... today") goes on the question for a lean turn, not in the system prompt, so the system prompt stays the same between conversations too.
