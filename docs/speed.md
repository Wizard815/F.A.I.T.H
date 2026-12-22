# Faster answers

A spoken question to FAITH should take a few seconds. Most of that time is the model reading its prompt. This page says what slows it and what to change.

## What FAITH does by itself

- **The prompt stays the same between questions.** The system prompt has the day, not the minute. The clock time goes in front of the newest message (`[It's 17:18 on Sunday, 20 December 2026.]`) and is not saved in the history. llama-server then reuses its prompt cache: it only reads the new question, not the whole prompt and tool list again.
- **The tools keep their order.** When the router picks a shortlist (more than `tools.max` tools), it sends them in the toolbox's own order, not by score. Two questions that need the same tools send the same list.
- **Spoken answers stream.** The HA integration (0.6+) asks `/api/ha/conversation/stream` and passes each piece of the answer into HA's chat log as it's written. HA's text-to-speech then starts after the first sentence. An older FAITH without that route gets the old whole-answer request.
- **Each turn logs where its time went.** Look for `turn timing` in FAITH's log:
  - `setup_ms`: getting the tools, the wiki context and HA's house overview ready.
  - `rounds`: one entry per model call. `cached` is prompt tokens llama-server already had. `prompt` is the ones it had to read, in `prompt_ms`. `wrote` is answer tokens, in `write_ms`.
  - `prompt` in the thousands on every call means the cache isn't holding. Check that nothing else uses the same model slot (Argos `parallel`, other apps).

## Settings that help

```yaml
model:
  thinking: off          # Qwen3-style models answer at once instead of thinking first
lean:
  channels: [ha, voice]  # kiosks and satellites: a short prompt and 8 tools (docs/lean.md)
  # model: <small model> # a small, fast model first; it hands bigger questions to model.model (docs/lean.md)
```

- **`model.thinking: off`** sends `chat_template_kwargs: {enable_thinking: false}`. A thinking model can write hundreds of hidden tokens before it answers. Leave it out to let the model server decide. Models without a thinking switch ignore it.
- **Lean turns for the tablets** (`lean.channels: [ha]`) cut the prompt to a few hundred words and the tools to 8. That is the biggest win for short spoken questions. Big jobs on those channels get the same short prompt, so keep them on the phone or Mattermost.
- **`model.embed_model`** picks the shortlist by meaning. Without it, the router matches words, and a question can miss the right tool.
- **Keep FAITH's model loaded in Argos.** Schedule → the model → **Keep** (or `POST /api/schedule/live/<model>/keep` with `{"on": true}`). A model that was unloaded takes 10-30 s to load again before FAITH gets any answer.

## What goes wrong

- **"This one's a bigger job. I'll send you the answer when it's done."** A spoken answer took longer than `voice.answer_within_s` (10 s), so it went to the person's chat and phone. Make the turn faster first (above). Raising the limit only makes the tablet wait longer.
- **The tablet still waits for the whole answer.** The text-to-speech engine must stream too. Over Wyoming, the TTS server has to say it supports streaming. Otherwise HA collects the whole answer before speaking. Check that the pipeline's agent is the FAITH integration 0.6 or later.
- **The answer starts and then says "Sorry, FAITH stopped there."** FAITH failed halfway through an answer it had already begun. Look in FAITH's log for `streamed HA answer failed`.
- **Slow only after Argos restarts.** The model is loading. The first answers after a restart are slow until it's loaded.
- **Still slow with lean on.** Check `rounds` in the log: several rounds mean the model called tools one at a time. Look at the question in `server/scripts/eval.ts`.
