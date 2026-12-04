# Export, restore and the drill

A backup you've never restored isn't a backup. FAITH can write everything it keeps as plain JSON, build a new database from that alone, and prove the two match.

Idea from NetworkChuck's The Burrow (MIT). No code was copied.

```bash
docker exec faith faith export                 # to /data/export
docker exec faith faith export /backups/faith  # or anywhere mounted
docker exec faith faith restore-drill          # export, restore to a throwaway file, compare
docker exec faith faith restore /backups/faith /data/faith-restored.db
```

## What's in an export

One JSON file per table in `tables/`, rows in a fixed order (so a diff shows what changed), and `manifest.json` with each file's row count and checksum: chats, the action log, approvals, points and rewards, routines, the board, goals files, wall notes, the inbox, voice prints, and family projects with their threads.

**Left out on purpose**, because they're sign-in secrets or only live minutes:

| Table | After a restore |
|---|---|
| PINs and passwords (`person_auth`) | `faith set-pin`, `faith set-password` |
| Face ID keys (`passkeys`) | add them again on each phone |
| Sign-ins (`sessions`) | everyone signs in again |
| API tokens (`api_tokens`) | `faith token add` (HA, apps, Overseer) |
| Paired screens (`devices`) | `faith pair <screen>` |
| Pairing codes, passkey challenges, waiting Yes buttons | nothing: they expire in minutes |

Throwaway project threads, and their chats, are never exported: they promise to keep nothing.

FAITH's family data mostly lives in the apps that own it (the wiki, ALLGlance, HA, Immich). Back those up too.

## The drill

`faith restore-drill` exports the live database, restores it into a new file in a temporary folder, exports that again, and compares every table byte for byte. It prints one line per table and exits 1 if anything differs. Run it monthly, or from an Unraid user script after your nightly export.

## Restoring for real

1. `faith restore <export> /data/faith-restored.db` (it never writes over an existing file, and refuses an export whose files were edited).
2. Stop FAITH. Move `faith.db` (and `faith.db-wal`, `faith.db-shm`) aside. Rename `faith-restored.db` to `faith.db`.
3. Start FAITH. Set PINs and passwords, pair the screens, make new tokens (the table above).

## What goes wrong

- **"tables/goals.json changed since the export"**: someone edited the export. Use an untouched one.
- **"already exists"**: restore into a new file name.
- **The drill fails on one table**: tell whoever looks after FAITH; that table has a type the export doesn't carry yet.
- **A new table isn't in the export**: the backup test lists every table FAITH makes; a new one must be added to the export or to the left-out list with a reason.
