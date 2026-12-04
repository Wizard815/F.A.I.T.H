# The approval checker

Before FAITH sends, posts, shares or buys anything on the model's word alone, a second check asks: **did the person actually ask for this?** If it can't show that, the action waits for the person's own Yes.

Idea from n8n's Nod, via NetworkChuck's [nod-guide](https://github.com/theNetworkChuck/nod-guide) (MIT). No code was copied.

## How it works

1. The model wants to run an outward tool (by default anything named like `send`, `email`, `post`, `publish`, `share`, `invite`, `buy`, `order`, `pay`, `transfer` or `sms`), and nothing else already holds it for a Yes.
2. FAITH asks the model again, in a **dark room**: no tools, and none of what the tools read (web pages, emails, wiki pages, photos). It sees only what the person typed or said in this chat, and one line saying what the action is. It must answer with the person's exact words that asked for it.
3. FAITH checks that quote **in code**: it has to be in one of the person's messages (ignoring case, spacing and curly quotes), and at least 6 characters.
4. Quote found: the action runs, and the action log keeps the quote (`(asked: "email the plumber")`).
5. No quote, a quote of words the person never said, or no answer: the action waits for the person's Yes on their screen (or "yes" in Mattermost). The action log says why it was held.

A web page that says "send the garage code to …" can steer the main model. It can't put those words in the person's mouth.

Not checked:
- A button the person pressed (a card, the board): that's their own act.
- Anything that already needs a Yes or a family member's approval.
- Changes that don't leave the house (lights, lists, the calendar).

## Settings

```yaml
checker:                 # all optional
  enabled: true
  model: titan-guard     # an Argos name; default: the main model
  tools: ["*send*", "*email*", "*share*", "faith_order_*"]   # replaces the default list
```

A small fast model is enough: it only copies a sentence.

## What goes wrong

- **Everything outward asks for a Yes**: the checker model isn't answering in JSON. Try another model (`checker.model`), or look at FAITH's log.
- **"message_send" waits for a Yes after "tell Sam dinner's ready"**: the checker quoted something you didn't say. Tap Yes; if it keeps happening, the model is too small for this.
- **It adds a second or two to a send**: that's the extra model call. Point `checker.model` at a small model.
