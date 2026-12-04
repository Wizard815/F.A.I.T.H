# Your goals file

Each person can keep a short goals file in FAITH: what you're about, where you are now, what you're working toward. FAITH keeps it in mind in your own chats, so "what should I work on tonight?" gets an answer that fits.

The idea is TELOS from Daniel Miessler's [LifeOS](https://github.com/theNetworkChuck/LifeOS) (MIT). No code was copied.

## The parts

| Part | For example |
|---|---|
| Mission | Build one homelab the whole family trusts. |
| Where I am now | Immich is down; FAITH runs; the truck build is planned. |
| Goals | - Get Immich running again by January |
| Challenges | Too many projects at once |
| Projects | FAITH, Atlas, Overseer |
| Ideas | A photo frame in the hallway |

## Using it

- In a chat: "add *teach Robin to solder* to my goals", "what are my goals?", "rewrite my mission: …". FAITH uses `goals_read` and `goals_update`.
- From an app signed in as you: `GET /api/me/goals`, `PUT /api/me/goals` with any of the parts (`mission`, `now`, `goals`, `challenges`, `projects`, `ideas`).
- FAITH puts a short part of it (mission, goals, projects, where you are: `goals.prompt_chars`, 600 by default) in your own chats.

## Privacy

- It's yours alone. Only you read or change it, from your own sign-in.
- It's never in the kitchen screen's view, a family or parents' chat, or when someone speaks at a shared screen. Those views don't get the tools either.
- `faith export` includes it (it's your data); see [backup.md](backup.md).

## Settings

```yaml
goals:            # all optional
  enabled: true
  max_chars: 8000     # the whole file
  prompt_chars: 600   # how much goes in your chats (0: none)
```

## What goes wrong

- **"That would make the goals file longer than 8000 characters"**: shorten a part, or raise `goals.max_chars`.
- **FAITH doesn't seem to know my goals in the family chat**: on purpose. Ask in your own chat.
