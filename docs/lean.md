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

What doesn't change: tokens, roles, approvals and Yes cards. Every tool still goes through `Agent.wrap`. A tool the shortlist left out still runs if the model names it, with the same checks. A turn with a photo always takes the full path and the vision model.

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
- **It forgets what was said three questions ago.** That's `history_messages`. Each message costs the small model reading time; 6 is a trade.
- **The answer is slow anyway.** Check that `lean.model` names a model Argos really serves, and that it isn't swapping models for every request (`parallel`, Argos's groups).
- **A big job on a small model.** Lean mode doesn't make a small model good at long jobs (a week's meal plan, a receipt with 40 lines). Keep those channels on the big model.

## Checking it

`EVAL_MODEL=<small model> FAITH_LEAN='*' node --import tsx server/scripts/eval.ts` runs the 15 family requests with lean turns. Compare the score with and without `FAITH_LEAN`.

## A fixed tool list (`lean.tools`)

By default the small model gets tools picked for each question. When the pick changes, the tool list near the top of the prompt changes. The model server then reads the whole prompt again. On a T400 that costs 5-6 s a question (about 1,900 tokens at 355 tokens/s), and much more with a slower 4B model.

Set `lean.tools` to a list of tool names (globs work) to offer exactly those on every lean turn, in the toolbox's order. `max_tools` and `always` are then not used. A tool left off the list still runs if the model names it, with the same checks. Keep the list to what voice and the HA card really use.

Today's context ("About ... today") goes on the question for a lean turn, not in the system prompt, so the system prompt stays the same between conversations too.
