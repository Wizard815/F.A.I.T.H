# Live talk: talk over FAITH

A dashboard card for a conversation that keeps going. Tap once, then just talk. You can talk while she is talking.

```
type: custom:faith-live-card
```

## What happens when you talk over her

| You say | She |
|---|---|
| "uh-huh", "yeah", a cough | turns down for a moment, then carries on |
| "stop", "never mind" | stops |
| "wait", "hold on" | pauses; "go on" resumes |
| "no, I said Friday" | stops and redoes it |
| "and add eggs" | finishes the sentence, then works it in |
| a new question | finishes first if she is nearly done; otherwise the small model picks: stop, finish, or finish the sentence |
| "that's all", "bye" | ends the conversation |

She remembers only what you heard of an answer you stopped. Tapping her while she talks stops her too. A minute of quiet ends the conversation.

The word lists are English. In another language, talking over her works, but every cut-in is treated as a new question.

## How it works

The card sends the microphone over Home Assistant's own websocket. The FAITH integration relays it to `GET /api/ha/live` with HA's token and the logged-in HA user, so a screen gets only what its cards may see. FAITH finds where you start and stop, has speech-to-text write it out, answers a sentence at a time, and has each sentence spoken on its own. Home Assistant's voice pipeline is not used, because it takes turns.

It uses the same speech-to-text, voice and models as the rest of FAITH, through Argos.

## Set up

1. Update FAITH's container.
2. Update the integration to 0.8.0 and restart Home Assistant.
3. Add the card to a dashboard. Allow the microphone when the screen asks. Home Assistant must be open over https, or the browser gives no microphone.

Settings, all optional, in `faith.yaml`:

```yaml
live:
  end_ms: 900              # quiet that ends your turn; raise it if she jumps in while you think
  quiet_s: 60              # quiet that ends the conversation
  decide_with_model: true  # false: always finish the sentence, then answer
```

## What goes wrong

- **She stops or interrupts herself.** The screen's echo cancelling is letting her voice through. FAITH ignores words that repeat what she just said, but a badly garbled echo can still get through. Turn the screen's volume down and try again.
- **She never notices you over her own voice.** The echo canceller is cutting you out with her. Speak up, or tap her.
- **She jumps in while you are thinking.** Raise `live.end_ms`.
- **Answers start late.** Speech-to-text or the model is slow or still loading. See [speed.md](speed.md).
- **"This FAITH can't talk live yet."** The container is older than the integration. Update it.
- **Voices are not told apart here.** Live talk acts as the screen's HA user, not as whoever is speaking.
- **A TV or other people in the room** can talk over her too.
