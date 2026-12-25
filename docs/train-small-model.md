# Training FAITH's small model

The small model (`lean.model`, docs/lean.md) can be tuned on FAITH's own prompt and tools. Ready-made "Home Assistant" models learned someone else's prompts and did worse than plain models in our test (2026-12-24: Gemma E4B-HA 11 of 46, HA-2B 23 of 46, plain LFM3-VL-2B 37 of 46).

## 1. Make the training set

`server/scripts/sft-lean.ts` runs made-up house asks through FAITH's real agent. The lean prompt, the fixed tool list, roles and approvals are all FAITH's own. A bigger local model (the teacher) does the work. A turn is kept only when its checks pass.

```
SFT_URL=http://argos:8080/v1 SFT_TEACHER=faith-qwen3.6-35b-a3b \
SFT_TOOLS="home_*,shopping_*,meals,allglance_*" SFT_ROUNDS=3 SFT_OUT=/tmp/sft \
  node --import tsx server/scripts/sft-lean.ts
```

- `SFT_TOOLS` must be the same list as `lean.tools` in the live faith.yaml. Otherwise the model learns a prompt it never sees.
- `SFT_ROUNDS` repeats each ask. The teacher answers a little differently each time.
- It writes `train.jsonl` and `heldout.jsonl`. About 15% of the wordings are held out, so the score is on sentences the model never saw. About 610 turns a round; `SFT_ROUNDS=3` gives about 1,800.
- `SFT_DRY=1` uses a fake teacher, to check the plumbing.
- Asks that HA's own sentences answer never reach the model, so they are left out.

## 2. Train a LoRA

Use Argos, Models -> Train (argos-train, needs argos PR 10 for the tool list and Liquid layers). It trains only the language side; vision stays as it is. Base: the Hugging Face (safetensors) copy of the model the T400 runs, for example LiquidAI/LFM3-VL-2B.

What goes wrong:
- LFM3 needs llama.cpp b11960 or newer. If the converter in the image is older, the LoRA GGUF won't load. Merge the LoRA into the base and convert with a newer llama.cpp instead.
- The trainer needs a free MI50 for the run. Argos frees the card first, so models there unload.

## 3. Check it

Run the held-out set and `server/scripts/eval.ts` with the base and with the LoRA (`--lora` in the Argos profile). Switch `lean.model` only if the LoRA wins on both. Keep the old profile to go back.
