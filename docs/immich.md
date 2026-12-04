# Getting Immich running again

A checklist for bringing the family's Immich back (it's stopped on Unraid) and wiring it into FAITH: photo search in chats, the wall's idle photo screen, and "on this day" in Orb. Based on NetworkChuck's [immich-guide](https://github.com/theNetworkChuck/immich-guide) (MIT), cut down to what this house needs.

Work top to bottom. Each step says how to check it.

## 1. Find out why it stopped

- [ ] In Unraid's Docker tab, start `immich` and its database and Redis containers. Open the log of `immich` (or `docker logs --tail 50 immich`).
- [ ] **`Failed to read ... /.immich`** means the upload folder Immich started with isn't where it's looking now (a share renamed, a disk not mounted, a path changed in the template). Point `UPLOAD_LOCATION` (the `/data` or `/usr/src/app/upload` mapping) back at the old folder. Don't start it on an empty folder: Immich would think the library is new.
- [ ] **Database won't start**: check the Postgres container's log first. Immich needs its own Postgres image (with the vector extension), not a plain one.
- [ ] Check: the web page opens at `http://<unraid-ip>:8407` and your photos are there.

## 2. Make sure nothing was lost

- [ ] **Administration → Job Queues**: let *Generate thumbnails*, *Smart search* and *Face detection* finish. Run *Missing* on each if counts look low.
- [ ] **Administration → Settings → Database Dump Settings**: on, nightly, keep 14. The dumps land in `<upload>/backups`. Check the folder after the first night.
- [ ] Look at a recent day in the timeline and an old one. Open one video (it plays once *Transcode videos* is done).

## 3. Accounts for FAITH

FAITH reads each person's photos with that person's own key, and the shared screens with a family account's key ([setup.md](setup.md#immich-the-photo-library)).

- [ ] One Immich account per grown-up (and per child who should have their own photos). **Administration → Users**.
- [ ] A **family account** that nobody signs in to as themselves. Share the family albums with it (the wall shows its photos, never a person's own library).
- [ ] For each account: **Account Settings → API Keys → New API Key** with `asset.read`, `asset.view`, `person.read`, `user.read`, `album.read`, `album.create`, `albumAsset.create`, `sharedLink.create`. The family account needs only the reads.
- [ ] Put them in FAITH's `.env`: `IMMICH_KEY_WIZARD=…`, `IMMICH_KEY_SAM=…`, `IMMICH_KEY_FAMILY=…`, and `immich_user: <their email>` on each person.
- [ ] Check: `docker exec faith faith doctor` lists `photos_search` for each person and no Immich problem.

## 4. The wall's photo screen

- [ ] Make an album for the kitchen ("Wall") and share it with the family account. Put the photos you want on the wall in it.
- [ ] In `faith.yaml`: `wall: { photos: { album: Wall, after_minutes: 10 } }`. Without `album`, the wall shows random photos the family account can see.
- [ ] Check: leave the kitchen screen alone for 10 minutes. Touch brings the calendar back.

## 5. Smart search

- [ ] **Administration → Machine learning**: on. The default model is fine to start. A bigger CLIP model finds things better (then *Job Queues → Smart Search → All*). It runs on the CPU unless you give the machine-learning container a GPU; the MI50s are busy with Argos, so leave it on the CPU at first.
- [ ] Check: ask FAITH "photos of the beach". If it says smart search is off, this step isn't done.

## 6. Back it up (3-2-1)

Immich's own dump is the details (albums, faces, search), **not the photos**. You need both.

- [ ] Copy the upload folder and the dumps to a second disk or share that isn't the same array: `rsync -a <upload>/ /mnt/<backup-share>/immich/` (only when that share is mounted).
- [ ] One copy somewhere else (another house, or an encrypted cloud copy with restic). FAITH's own data has its own drill: `faith restore-drill` ([backup.md](backup.md)).

## 7. Phones

- [ ] Immich app on each phone, server `http://<unraid-ip>:8407` at home. Away from home, use the VPN you already use for the homelab; don't open the port on the router.
- [ ] Pick the albums to back up, turn on background backup.

## What goes wrong

- **The container keeps restarting**: step 1, the upload folder.
- **FAITH says "Immich refused this API key"**: the key was deleted when the account was remade. Make a new one.
- **The wall shows nothing**: no `IMMICH_KEY_FAMILY`, or the album isn't shared with the family account.
- **Search finds nothing by what's in a photo**: smart search hasn't run yet (step 5).
