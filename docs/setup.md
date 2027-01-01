# Connecting FAITH to everything

Every source gets up to two tokens:
- **Household** (the blanket family token): FAITH uses it when nobody is signed in. It can only see shared things.
- **Person** (one per family member): used once they sign in. It also sees their own private things.

The names of the variables go in `faith.yaml` (`household_token_env`, `person_token_env: X_{ID}`). The values go in `.env`. Leave a value empty and that source isn't offered in that view.

Run `docker exec faith faith doctor` after each step. For each view it lists the sources, the tools (`*` = changes things) and what failed.

## A private roster

The family (names, roles, HA user ids, emails) can live in its own file, so `faith.yaml` can be shared or kept in git without them. Idea from The Burrow's `family.local.json`.

- Put the `people:` list in `people.local.yaml` next to `faith.yaml` (FAITH reads it by itself), or name a file: `people_file: family.yaml` (next to `faith.yaml`, or a full path), or set `FAITH_PEOPLE`.
- The file is either a list, or `people:` with the list under it, the same as in `faith.yaml`.

**What goes wrong:** "The family is in two places": `faith.yaml` still has `people:`. Take it out. "there's no …": the file named in `people_file` isn't there.

## Who can do what (the four tiers)

Each person in `people:` has a `role`. Tokens decide what each person can *see*; the role decides what FAITH lets them *do*.

| Role | Who | Can | Can't |
|---|---|---|---|
| `admin` | you | everything a parent can, plus FAITH's admin page | |
| `parent` | a grown-up | their own things; changes happen; approves the kids' and the shared screen's requests | |
| `kid-pro` | a teen | their own notes (memory) and photo albums, add to the shopping list, the calendar and chores, lights, media, fans, scenes, the vacuum, the web if you have a web source; ticking off the list and the meal plan wait for a parent | money, locks, the alarm, the garage, covers, photo share links, Hermes, the parents' notes and chat, approving |
| `kid-lite` | a young child (about six) | lights, media and fans; ask for points and rewards; read their own things; short, simple answers; adding to the shopping list or the meal plan waits for a parent | everything `kid-pro` can't, plus: no notes, no web, no photo albums, no scenes |

- **Old names still work.** `adult` is `parent`. `child` is `kid-lite`, the safer kid tier: make a teen `kid-pro` yourself.
  - The same goes for `roles.adult:` and `roles.child:` (those settings now apply to `parent` and `kid-lite`).
  - In a list of who may use something (`roles: [admin, adult, child]` on a connector, a camera's `who`, a skill's `who`), `child` means both kid tiers. `kids` does too.
- **Both kid tiers, always:** no money tools (`coinpile_*`, `firefly_*`), no locks, alarm, covers or garage doors, never the parents' chat or the parents' notes, and they can't approve or say Yes for someone else. That's in code, so `roles:` can't turn it off.
- **Change the rest per role** under `roles:` (each field replaces the default): `allow_writes` (changes that just happen), `approve_writes` (changes that wait for a parent, then run with the household's tokens), `deny_tools`, `ha_domains`, `prompt`.
- **In the wiki both kid tiers are children** (`--role child`). FAITH refuses a kid's wiki token that isn't a child's.

**What goes wrong:**
- "role must be admin, parent, kid-pro or kid-lite": a typo in `people[].role`.
- "approvals.approvers: … can't approve": only `admin` and `parent` can approve.
- "roles.child and roles.kid-lite are the same tier": keep one of them.
- A kid-lite's "add milk" shows *Waiting for approval*: that's on purpose. Move `shopping_add` to `roles.kid-lite.allow_writes` if you want it to just happen.

## Argos (the engine)

- Point `model.base_url` at Argos's `/v1`.
- Pick `model.model`, a model with good tool calling. A Qwen3 instruct model works well, and an alias in Argos keeps the config stable when you swap models.
- If Argos has API keys (Settings → Security), put one in `ARGOS_API_KEY`.
- **Photos:** set `model.vision_model` to a vision model id (Qwen3-VL). Turns with a photo use it.
- **Voice:**
  - Set `voice.stt_model` to the speech-to-text model Argos serves on `/v1/audio/transcriptions` (a whisper.cpp model).
  - `voice.language` is what the family speaks (default `en`, or the first of `wyoming.languages`). FAITH sends it with every recording. Some models return nothing for a short command when they have to guess. `auto` leaves it out.
  - Set `voice.tts_model` and `voice.tts_voice` for `/v1/audio/speech`.
  - The screen's 🎤 button records, Argos transcribes, and the reply is spoken when 🔊 is on, or always when you spoke.
- Argos serves models on demand: the first question after a while can take as long as a model load.
- **Switching model calls off:** the **Model calls** switch on the admin page's Overview stops every model call FAITH makes (chat, cameras and photos, speech in and out, the tool router, Hermes jobs) without stopping the container. Sign-in, the board, approvals and the apps keep working; asking FAITH something answers that model calls are off. The switch is saved, so it stays off after a restart, and the action log says who flipped it. API (admin): `GET /api/admin/model-calls`, `PUT` with `{"on": false}`. `FAITH_MODEL_CALLS=off` starts FAITH with it off. Argos can also block FAITH on its Callers page.

## Family wiki (LLM-will-remember-this)

The wiki already has exactly this model (`schema/agents.md` → Family). On the vault host:

```bash
node scripts/family-setup.mjs add-shared faith FAITH   # FAITH as the family's shared agent
node scripts/family-setup.mjs token faith              # -> WIKI_TOKEN_HOUSEHOLD
node scripts/family-setup.mjs token sam                # -> WIKI_TOKEN_SAM (one per member)
node scripts/family-setup.mjs token wizard --label faith --as member   # -> WIKI_TOKEN_WIZARD (the admin: see below)
node scripts/family-setup.mjs add-member --name Robin --role child     # both kid tiers: no household/parents/
```

- **The grown-ups' chat:** `node scripts/family-setup.mjs add-shared faith-parents "FAITH parents" --audience parents`, then `token faith-parents` → `WIKI_TOKEN_PARENTS` (`parents_token_env`). It also reads `household/parents/`, the grown-ups' shared notes; the family view and children never do.
- **Children** (`kid-pro` and `kid-lite` in FAITH): add them with `--role child` in the wiki too. FAITH refuses a kid's wiki token that isn't a child's.
- **The master key** (`token master`) reads everyone's notes and writes nothing. It's for your own tools (backups, a dashboard). FAITH never uses it.
- **FAITH checks every token** with the wiki's `whoami` before using it, and refuses one that's wrong for the view. That view then gets no wiki at all, and the admin page's integrations watch says why:
  - a person's token must be their own member (or child) token: not an admin token, not someone else's, not the master key;
  - the household token must be the family's shared agent, and the parents' token a shared agent too.
- **The admin's token goes "as member".** A plain admin token reads everyone's notes, so a search in the admin's chat, or on a screen they signed into, could turn up Sam's surprise for them. `--as member` (wiki branch with that option) sees only their own notes, like everyone else. Keep the full admin token for the wiki's own maintenance.

- Connector URL: `http://<vault>:27123/family-mcp`.
- The shared-agent token reads `household/` and each profile's "Shared with the family" section, never private notes. A member's token reads their own root as well.
- **Check first:** the wiki's own note says `/family-mcp` still needs checking on RaidLab after the bridge is deployed. `faith doctor` calls `wiki_whoami` with each token.
- **How FAITH uses it as memory:**
  - **Whoever is talking gets their context** at the start of a chat, again every 15 minutes, and when the day changes. In a group chat or by voice that's the speaker, through the shared token: only what they share with the family.
  - **"Remember that…"** goes to `memory_log`, under "Decisions / facts worth keeping", in the notes of **whoever said it**. FAITH sets that in code (`teller_tools`), not only in the prompt. If Sam says "remember Wizard's present is a watch" in the family chat, it lands in Sam's notes, not Wizard's. Only `household` is kept as the model gave it.
  - **"Noted" isn't saved.** Small local models often answer "noted" without calling the wiki, or skip it because a similar note is already there. When a message asks FAITH to remember something ("remember…", "don't forget…", "make a note…"), FAITH offers `memory_log` whatever the tool router picks, tells the model to save it, and if the model stops without saving, tells it once more. If it still doesn't save, the answer may say "noted" with nothing written: check the action log for a `memory_log` line.
  - **Recall.** The context is only today's note, so FAITH searches the person's notes before answering about something they told it before. `always: [memory_log, notes_search]` keeps those offered for every question.
  - **Finished chats are filed.** When a personal chat is put away ("new topic", or 4 quiet hours), it goes to that person's `raw/sources/` as a source for the wiki's Ingest (`memory.file_conversations`). Group chats and shared screens aren't filed. A chat nobody comes back to is filed by a check that runs every 10 minutes (chats from the last 30 days, with at least two messages from the person).
  - **A daily house line (off unless set).** `memory: {house_summary: {at: "21:00", entities: [lock.front_door]}}` adds one line to the household's daily note: today's household calendar, what was done through FAITH on shared screens, and changes of the listed entities. No model writes it. Everyone who can read the household note sees it, so list only entities the whole house may see. Nothing happened means no line. The shared view needs to write that note without a Yes: `roles: {household: {approve_skip: [wiki_memory_log]}}`. Without it nothing is written, and the log says so. A chat nobody comes back to is filed by a check that runs every 10 minutes (chats from the last 30 days, with at least two messages from the person).
  - **A daily house line (off unless set).** `memory: {house_summary: {at: "21:00", entities: [lock.front_door]}}` adds one line to the household's daily note: today's household calendar, what was done through FAITH on shared screens, and changes of the listed entities. No model writes it. Everyone who can read the household note sees it, so list only entities the whole house may see. Nothing happened means no line.
  - The morning brief mentions the person's follow-ups; the evening wrap-up asks what's worth remembering.
- The wiki's rule is that personal roots are read only by local models. Argos is local, so FAITH follows it; don't point `model.base_url` at a cloud API.

## ALLGlance

Needs ALLGlance's scoped tokens (on ALLGlance's `main` since commit `de238ec`).

```bash
docker exec allglance node scripts/tokens.mjs add-household faith                  # -> ALLGLANCE_TOKEN_HOUSEHOLD
docker exec allglance node scripts/tokens.mjs add-person wizard faith-wizard       # -> ALLGLANCE_TOKEN_WIZARD
```

- **`GATEWAY_TOKEN` must be set on ALLGlance.** Without it the gateway is open, and anyone could skip the scoped tokens.
- **What is private:**
  - Vikunja: a task with the label `private`, or one in a project listed in `VIKUNJA_PRIVATE_PROJECTS`.
  - dayGLANCE: a block with `#private` in its title.
  - lastGLANCE chores and lifeGLANCE milestones have no private marker, so everyone sees them.
- **Omi:**
  - Omi's tools go only to the person named in `OMI_OWNER_ID`.
  - Vikunja's native passthrough tools are admin-only, so FAITH doesn't get them.
- **Ids:**
  - `allglance_owner_id` in `faith.yaml` is the person's id in `allglance_list_users`.
  - When Vikunja and dayGLANCE use different ids for one person, give `add-person` the extra ones with `--also`.
- Check with `curl -H "Authorization: Bearer $TOKEN" http://<host>:8090/api/allglance/whoami`.

## Home Assistant (and Mealie through it)

1. **Make FAITH an HA user.** In HA: Settings → People → add a user `FAITH`, not an admin. As that user: Profile → Security → Long-lived token → `HA_TOKEN`.
   - FAITH can still only touch what `expose` lists, and roles narrow it further (kid-lite: lights, media, fans; kid-pro adds scenes and the vacuum; no kid ever gets locks, the alarm, covers or the garage).
   - Optional: give each person their own HA token (`person_token_env: HA_TOKEN_{ID}`) so HA's logbook shows who did what.
2. **Mealie.** Add HA's Mealie integration (Mealie URL and an API token from your Mealie profile).
   - Each Mealie shopping list becomes a `todo.*` entity: list them in `shopping_lists`.
   - A group can have its own list: `groups[].shopping_list: todo.household_groceries` (it must be in `shopping_lists` too). On a screen bound to that group, "the grocery list" and the shopping card mean that list. Without it, the first list is the default everywhere.
   - `groups[].calendars` and `groups[].chore_lists` do the same for the calendar and the chores card. A screen bound to the group shows only those. A `private` calendar named in a group's `calendars` shows on that group's screens with nobody signed in, and stays private everywhere else. A chore on two of its lists shows once. A change asked for on a group's screen waits for approval on that group's screens only; someone signed in sees every waiting change.
   - `groups[].also_lists` names other groups' shopping lists that screen may open when they're asked for by name ("what's in the family groceries?"). Without it, another group's own list is refused there.
   - `groups[].task_list` is what "the task list", "the to-do list" and "the chores" mean on that group's screens, such as `todo.household_tasks`. FAITH then reads it and changes it without a model, along with the group's `own_lists` and `chore_lists` by name. Without it, FAITH has no task list tools there. On a shared screen, changes wait for approval unless `roles.household.approve_skip` names them (`"*shopping_add*"`, `"*shopping_done*"`, `"*task_add*"`, `"*task_done*"`).
   - `groups[].own_lists` names other to-do lists that are only this group's, such as `todo.household_tasks`. No other group's screen can open or change them.
   - Home Assistant's Assist tools (`assist_api`) can read anything on its "Expose to Assist" list. On a group's screen, FAITH stops them for the lists another group's settings name (shopping, chores, `own_lists`). A list that no group names can still be read on every screen, and so can how many items a list has. Don't expose a list there if a group's screen mustn't see it.
   - The meal plan becomes `calendar.mealie_*` entities: list them in `meal_calendars`. FAITH can then read and change both, and changes reach Mealie.
   - For `meal_plan` and `recipes_search`, set `mealie_config_entry_id`: Settings → Devices & services → Mealie → ⋮ → Copy entry ID.
   - **Adding recipes** (from a photo of a cookbook page or a card, or a link) needs Mealie itself, because HA can't add one. Add a `mealie` connector (below).
3. **The other direction (HA → FAITH)** is the integration: see [home-assistant.md](home-assistant.md).

## Mealie (adding recipes)

HA's Mealie integration reads recipes and changes the meal plan and lists. Adding a recipe needs Mealie's own API:

```yaml
connectors:
  - id: mealie
    type: mealie
    url: http://<server-ip>:9000
    token_env: MEALIE_TOKEN   # Mealie: your profile → API Tokens
```

- Then show FAITH a cookbook page or a recipe card ("put this in Mealie"), or send a recipe link. FAITH reads it, shows what it will add, and adds it after your Yes.
- Grown-ups, the parents chat and the shared screens get it. Add `roles: [admin, parent, kids, parents, household]` to let the kids ask too (a kid-pro's recipe waits for a parent's approval).
- Needs Mealie 1.10 or newer.

**What goes wrong:**
- "Mealie refused the token": make a new API token in Mealie and put it in `MEALIE_TOKEN`.
- A handwritten amount it can't read: FAITH asks instead of guessing. Check the recipe in Mealie afterwards anyway.
- The photo isn't kept with the recipe. Add it in Mealie if you want the original card there.

## Immich (the photo library)

Immich isn't running yet, or stopped? Start with the checklist in [immich.md](immich.md).

FAITH searches each person's own Immich library: "photos of Robin at the beach last summer", "the birthday cake", "videos from the snow day". It shows the photos in the answer (the HA card, the apps, Mattermost), looks closely at them when asked, puts them in albums, and makes share links.

```yaml
connectors:
  - id: photos
    type: immich
    url: http://<server-ip>:2283
    public_url: https://photos.example.org   # optional: share links that work outside the house
    person_key_env: IMMICH_KEY_{ID}
people:
  - id: sam
    immich_user: sam@example.org            # Sam's Immich account (its email)
```

1. **Bind each person to their own Immich account.** In Immich, sign in as that person: Account settings → API keys → New API key. Give it these permissions (or "all"): `asset.read`, `asset.view`, `person.read`, `user.read`, `album.read`, `album.create`, `albumAsset.create`, `sharedLink.create`. Put it in `IMMICH_KEY_SAM`.
2. **Set `immich_user`** on each person to their Immich email. Before using a key, FAITH asks Immich whose account it is. A key for someone else's account is refused, and the admin page says why. Without `immich_user`, FAITH still refuses a key that is another family member's account.
3. **The shared screens** (the kitchen, the family chat) get no photos unless you set `household_key_env` to a family account's key, such as an account the family's shared albums are shared with. A person's own key is refused there.
4. Children with their own Immich account get their own photos. Leave their key unset if they shouldn't.

- Each person sees what their Immich account sees: their own photos, a partner's (Immich's partner sharing) and albums shared with them. Immich decides, not FAITH.
- Searching for what's in a photo needs Immich's smart search (Administration → Machine learning). Names of people come from Immich's People page.
- A share link lets anyone who has it see those photos until it expires (`share_days`, at most 30). FAITH always asks for the person's own Yes first, with how many photos and for how long.

**What goes wrong:**
- "Immich refused this API key": it was deleted or mistyped. Make a new one.
- "Immich's API key can't do this": give the key the permissions above.
- "IMMICH_KEY_SAM is the Immich account …, not Sam's": the key was made while signed in as someone else.
- No photos in the answer on the kitchen screen: there's no family key (step 3). That's on purpose.
- Share links that don't open outside the house: set `public_url`.

## Homebox (the house inventory)

FAITH searches and sorts the house inventory in Homebox: "where's the HDMI cable?", "what's in the garage?", "everything tagged Camping", "put these in the blue bin" (with a photo), "we used the last AA batteries".

1. In Homebox, make an account for FAITH in the household's group (invite it from your group settings), so it sees the same items you do.
2. Put its email and password in `HOMEBOX_USER` and `HOMEBOX_PASSWORD`. FAITH signs in and keeps the token until it expires.

```yaml
connectors:
  - id: homebox
    type: homebox
    url: http://<server-ip>:7745     # the port you mapped (8111 on Unraid's template here)
    user_env: HOMEBOX_USER
    password_env: HOMEBOX_PASSWORD
    private_tags: [private]          # items with these tags: grown-ups only
```

- Tools: `inventory_search`, `inventory_item`, `inventory_locations`, `inventory_tags` (looking), and `inventory_add`, `inventory_update`, `inventory_add_location` (changing). Changing waits for a Yes like any change.
- There's no delete. "It's gone" archives the item, so it drops out of searches but you can bring it back in Homebox.
- New tags are made when an item needs one. Locations aren't: FAITH asks, or adds one with `inventory_add_location`.
- **Who sees what.** Everyone in a Homebox group sees the same items, so FAITH uses one account for the house. FAITH itself keeps these from the kids, the shared screens and the family chat:
  - items with a tag in `private_tags` (tag jewellery, documents, the spare keys `private`);
  - prices, serial and model numbers, where it was bought, and warranty details.
  Grown-ups signed in, and the parents chat, see everything.
- Kids can look things up. To let a teenager move or add things, add `inventory_update` or `inventory_add` to `roles.kid-pro.allow_writes` (or `approve_writes`, so a parent says Yes first).
- Works with Homebox before and after labels became tags (0.23), and with the newer "entities" API. FAITH asks Homebox which it is.

**What goes wrong:**
- "Homebox refused the login": sign in to Homebox with `HOMEBOX_USER` and `HOMEBOX_PASSWORD` yourself. If that works, check FAITH can reach the URL from its container.
- An item that should be private shows on the kitchen screen: give it the `private` tag in Homebox (or the tag you listed in `private_tags`). Tags are matched by name, any case.
- "More than one location matches": two locations share a name (two "Top shelf"s). Rename one in Homebox, or say the full name.

## Coinpile

- In Coinpile: Settings → Home Assistant & API → make a token with the **mcp** and **act** scopes for each person → `COINPILE_TOKEN_<ID>`.
- Connector URL: `http://<host>:8190/api/v1/mcp`.
- Money is never in the household view: there's no household token.
- With **act**, FAITH asks for the Yes, using Coinpile's own sentence ("Record in Firefly III: paid 15.75 …"). One Yes in FAITH is enough. Each change still shows on Coinpile's Agent page, marked "Yes given in FAITH".
- Without **act**, a change only *asks*: it waits for a second Yes on Coinpile's Agent page.
- A change Coinpile would refuse (an unknown account, say) is refused before you're asked.
- Receipts: send FAITH a photo of a receipt. The `receipt-to-coinpile` skill checks whether the bank already sent that payment. Cash gets recorded. A card payment waits for the bank, so it isn't counted twice. When it arrives, FAITH can set its category.
- Coinpile withholds a linked partner's numbers from other apps over MCP, so FAITH sees only that person's own share.

## Pondering Orb

- Orb is Wizard's personal dashboard and stays his. FAITH reaches it only in Wizard's view.
- Add `faith:<random>` to Orb's `ORB_API_TOKENS` and put the same `<random>` in `ORB_TOKEN_WIZARD`. Orb records `faith` as the writer.
- Connector URL: `http://<host>:8095/mcp`.
- **Moving to FAITH's board:** the same token lets FAITH copy Wizard's projects and log into his FAITH board ([dashboard.md](dashboard.md#moving-over-from-orb)).

## Hermes and Hermes Studio

- **Hermes agent:** enable the API server (`API_SERVER_ENABLED=true`, `API_SERVER_KEY`).
  - Make one profile per person (`hermes profile create wizard`). FAITH calls `/p/<person>/v1`, so each person's Hermes has its own memory.
  - Give each profile its own key: `API_SERVER_KEY` in `~/.hermes/profiles/wizard/.env`. Put it in FAITH's `HERMES_API_KEY_WIZARD` (`key_env: HERMES_API_KEY_{PROFILE}`).
  - Hermes refuses one shared key on a person's profile (401). A person whose key is missing gets no Hermes in FAITH.
  - Children don't get Hermes by default.
  - **FAITH's own Hermes** (`projects_only: true`): a second Hermes just for project threads, one profile per person. **The admin's cluster** (`owner: wizard`): only that person gets it. See [projects.md](projects.md#faiths-own-hermes).
- **Hermes Studio:** each person signs in with their own Studio account (`STUDIO_USER_<ID>`, `STUDIO_PASSWORD_<ID>`). Or set `owner: wizard` on the connector: then only that person links Studio, with one account (`STUDIO_USER`, `STUDIO_PASSWORD`), and nobody else gets Studio tools.
  - FAITH can list and read their Studio chats, and start a job there (`studio_start`), which they follow in Studio. Studio's super admins also get their Studio projects (`studio_projects`) and can message one's coordinator or add a task to it (`studio_project_message`, `studio_project_task`); see [projects.md](projects.md#hermes-studio).
  - Studio's MCP bridge is stdio-only, so this goes through Studio's REST API, like Orb does.

## Mattermost

FAITH runs as a bot with a personal DM for each person, a family channel and a parents' channel: see [mattermost.md](mattermost.md).

## ntfy (phone notifications)

FAITH can also send its notifications to your own ntfy server: approval requests, the integrations watch, messages and the morning brief. It's one more way, next to Mattermost and HA's phone app.

```yaml
notifications:
  ntfy:
    url: http://<server-ip>:8091          # your ntfy (Wizard's: odysseus-ntfy-1)
    topic: faith-{id}                     # each person's own topic: faith-wizard, faith-robin
    household_topic: faith-household      # the family's messages; leave it out to skip them
    token_env: NTFY_TOKEN                 # an ntfy access token (tk_…), sent as Bearer
```

- **Who gets what.** A person's notification goes only to their topic. "To everyone" goes to the household topic. The parents' alerts (a source is down) and approval requests go to each grown-up's own topic, never a kid's.
- **Bodies stay plain.** Links (photo share links too), map coordinates and anything that looks like a token are taken out. Tapping a notification opens FAITH (`public_url`). Approve or deny there; ntfy has no buttons for it.
- **Lock the topics.** Topic names are easy to guess. In ntfy, set `auth-default-access: deny-all`, make one user for FAITH with write access to `faith-*`, and give each person read access to their own topic only (`ntfy access sam faith-sam read-only`). Subscribe on each phone with that person's login.
- **Your own server only.** FAITH refuses `ntfy.sh`.

**What goes wrong:**
- "ntfy refused the token (403)" in the log: the token can't write that topic. Run `ntfy access <faith-user> 'faith-*' write-only`.
- "ntfy … isn't answering": check `url` from inside FAITH's container (`docker exec faith node -e "fetch('http://<server-ip>:8091/v1/health').then(r => r.text()).then(console.log)"`).
- "needs {id} in it": `topic` must differ per person, or everyone would read everyone's notifications.
- Nothing arrives but no error: the phone is subscribed to the wrong topic, or to another server.

## Morning and afternoon updates

Two skills make short updates that sound right read aloud: `morning-brief` (the day) and `afternoon-update` (homelab, news, money, what's coming up).

1. On the person in `faith.yaml`, say where to reach them:

```yaml
people:
  - id: wizard
    ha_notify: [mobile_app_wizard_phone]   # their phone
    speaker: notify.kitchen_tablet_tts     # a speaker: assist_satellite.*, notify.* (Fully Kiosk) or media_player.*
    # speaker_tts: tts.piper               # only for media_player.*
```

2. Admin → Routines: add one per update. Runs as that person, time 07:00 (morning) or 16:00 (afternoon), send to the person and "say it aloud".

The update can also be asked for any time: "give me my afternoon update".

What goes wrong:
- Anyone near the speaker hears it, money included. Put the speaker in that person's own room, or don't tick "say it aloud".
- News needs `board.news.feeds`, and home status needs `board.uptime` or a T.I.T.A.N connector. Without them that part is left out.
- "failed for the speaker": the entity is wrong, or FAITH's Home Assistant user may not call it.

## The other apps

Every app the family uses goes under `apps:` in `faith.yaml`. They become the launcher on the home screen and the Apps tab.
- `who: person` hides an app until someone signs in.
- `roles` / `people` limit it further (Orb for Wizard only, Coinpile for `[admin, parent]`).

## Authentik (one family login)

Behind the reverse proxy's Authentik gate, a person's Authentik login opens
FAITH as them, with no FAITH password. The proxy sends `X-authentik-*` headers
and a shared secret, `X-Authentik-Gate`; FAITH ignores the headers unless the
secret matches.

```
FAITH_AUTHENTIK_GATE_SECRET=<the secret the proxy sends>   # unset = off
```

- People match by `authentik:` (their Authentik username), else by `id`. Nobody
  is added this way: they must be in `people:`.
- FAITH's role stays. The person's Authentik group must be at least that role
  (`admin` > `parent` > `kid-pro` > `kid-lite`), or nothing opens.
- The house tiers work as groups too: `admin` opens up to admin, `household` and
  `family` up to parent (a kid in `family` still gets their kid role from
  `people:`), and `friends` and `guests` never open FAITH.
- The session cookie is marked secure only when the browser is on https (the
  request came over https, or it is for `public_url`). On the plain http LAN
  address (`:8097`) the cookie isn't secure, so the sign-in doesn't loop.
- It starts a normal personal session, as a password would. Paired family screens
  are left alone: they keep PIN and face sign-in.
- That session picks the person's own tokens (`WIKI_TOKEN_<ID>`, ALLGlance and so
  on), so the Authentik login is also their wiki identity.

## Tokens for other apps

`faith token add household <name>` / `person <id> <name>` makes a token for FAITH's OpenAI-compatible endpoint (`/v1/chat/completions`, model `faith`). Omi, Open WebUI or a script can then talk to FAITH with that view's access and rules.

Overseer reads FAITH's action log (`GET /api/admin/audit`) with an action log token: `faith token add audit overseer`. That token reads the log and nothing else. Don't use an admin's person token for Overseer: it reads the log too, but it also opens `/mcp`, `faith_ask` and `/v1/chat/completions` in the admin's view, private things and money included. A non-admin's person token gets 403 on the log.
