# Tools on another PC (faith-remote)

Some things live on one PC only: a printer, a folder of scans, an app that
runs there. **faith-remote** runs on that PC and offers its MCP servers to
the main FAITH, which shows them as one more connector.

- It calls in to FAITH and asks for work, so that PC opens no port.
- FAITH stays the one place that decides. Every call goes through the same
  rules as any other tool: roles, approvals, a Yes for anything destructive,
  and the action log.
- Privacy comes from tokens, as everywhere in FAITH. Each call carries the
  asking view's own token, and `views:` in `remote.yaml` says which tools
  that token may use on that PC. A view without a token there gets no tools.
- The remote's own **link token** only lets it pick up calls and answer them.
  It can't use any tool by itself.
- A tool is offered only if both lists name it: the server's `tools:` (what
  this PC offers at all) and the view's `tools:`.

## Set it up

1. On the main FAITH, add the connector and its tokens (long random strings,
   `openssl rand -hex 32`, at least 16 characters):

   ```yaml
   # faith.yaml
   connectors:
     - id: pc2
       type: remote
       description: "the office PC: its printer"
       person_token_env: PC2_TOKEN_{ID}
       household_token_env: PC2_TOKEN_HOUSEHOLD   # leave out: nothing on that PC for the shared screens
       roles: [admin, parent]
   ```

   ```sh
   # FAITH's .env
   FAITH_REMOTE_LINK_PC2=...   # the link token (link_token_env, default FAITH_REMOTE_LINK_<ID>)
   PC2_TOKEN_WIZARD=...
   PC2_TOKEN_HOUSEHOLD=...
   ```

2. On the other PC, from a copy of this repository:

   ```sh
   cp remote/remote.example.yaml remote/remote.yaml   # home, servers, views
   cp remote/.env.example remote/.env                 # the same tokens as above
   docker compose -f remote/compose.yaml up -d --build
   docker exec faith-remote node server/dist/remote.js check
   docker logs faith-remote                           # "connected to FAITH at ..."
   ```

   `check` lists the tools each view gets there.

3. In FAITH, `faith doctor` lists `pc2_printer_print_status` and the rest
   under each person who may use them. `GET /api/admin/remotes` shows whether
   it is connected.

Tool names are `<connector>_<server>_<tool>`: `pc2_printer_print_page`.

## What goes wrong

- **"The FAITH remote pc2 isn't connected"**: faith-remote isn't running, or
  it hasn't called in for 45 seconds. `docker logs faith-remote` says why.
- **"FAITH answered 401"** in its log: the link tokens differ, or one is
  shorter than 16 characters.
- **"can't reach FAITH"**: `home:` must be the main FAITH's address,
  reachable from that PC.
- **A person sees none of its tools**: FAITH has no token for that person
  (`PC2_TOKEN_<ID>` is empty), the remote's `views:` doesn't list that token,
  or the connector's `roles:` leaves them out.
- **"isn't offered to wizard on this PC"**: the view's `tools:` or the
  server's `tools:` doesn't list it. Nothing is offered by default.
- Kids' rules still hold: a kid tier gets only what its role allows, and
  money tools never.
