# voiceid

A small local service that turns a voice clip into a speaker embedding: 256 numbers that describe how someone sounds. FAITH uses it to guess which family member is talking.

It also reads faces: `POST /face` finds the faces in a photo and turns each into 128 numbers. FAITH uses that for face ID on wall tablets and cameras.

It runs entirely on your machine. The model is [Resemblyzer](https://github.com/resemble-ai/Resemblyzer)'s pretrained GE2E encoder. Its weights (`pretrained.pt`, 17 MB) ship inside the pip package, so nothing is downloaded when the service starts or runs. It runs on CPU.

## How FAITH uses it

1. FAITH sends the audio it already has (for example a browser recording) to `POST /embed`.
2. voiceid decodes it with ffmpeg, keeps only the voiced parts, and returns an embedding.
3. FAITH stores each person's averaged voiceprint and compares new embeddings to them (cosine similarity).

voiceid keeps nothing. Audio is held in memory and one temp file (mode 0600) that is deleted as soon as ffmpeg has decoded it. FAITH keeps voiceprints, never audio.

**A voice match only ever suggests who is speaking.** Voices can be imitated or replayed, and children in one family often sound alike. Never use a match to grant access, approve anything, or pick whose private tokens to use. Treat it as a hint ("sounds like Sam") that the person can confirm.

## API

`GET /health` returns `{"ok": true, "model": "resemblyzer-ge2e-0.1.4", "dim": 256, "faces": {"model": "yunet-2023mar+sface-2021dec", "dim": 128}, "fakevoice": {"model": "tropa-voice-mini-int8"}}` (`null` for whichever models are missing). It never needs the token, so container health checks work.

`POST /embed` takes raw audio bytes as the body, with `Content-Type: audio/*` (or `video/webm`, `application/octet-stream`). WAV, WebM/Opus, Ogg, MP3, M4A and FLAC all work.

```sh
curl -sS -H 'Content-Type: audio/webm' -H "Authorization: Bearer $VOICEID_TOKEN" \
  --data-binary @clip.webm http://localhost:8099/embed
```

```json
{"embedding": [0.0123, ...], "seconds": 4.2, "speech_seconds": 3.6, "ai": 0.03}
```

- `embedding`: 256 floats, L2-normalised, so a dot product is the cosine similarity.
- `seconds`: length of the decoded audio. `speech_seconds`: how much of it was voiced.
- `ai`: how likely (0 to 1) the clip is an AI-made voice: a voice clone or text-to-speech. Only there when the fake-voice model is installed (below). FAITH decides what to do with it (`voice_id.fake_above`, default 0.2).

### The fake-voice check

The model is [tropa-voice-mini](https://huggingface.co/wasitaigeneratedcom/ai-voice-detector-small) (Apache-2.0, by wasitaigenerated.com): wav2vec 2.0 XLS-R 300M with a small classifier head. The Docker build downloads it at a fixed commit, checks it by sha256, converts it to ONNX and shrinks it to 8-bit weights (`convert_fakevoice.py`, in a throwaway build stage). The image gets a 355 MB file; the running service needs only ONNX Runtime. It reads up to three 4-second windows of the clip, about 0.2 s each on a desktop CPU.

Our tests (2026-12, simulated rooms and a small speaker, not yet a real tablet): at 0.2 it kept 93% of real people talking in a room, caught 99% of clean AI voices (Piper, Kokoro, espeak-ng) and 86% of AI voices played through a speaker into the room. 8-bit scores the same as the full 1.3 GB model; 4-bit (213 MB) caught fewer and ran slower.

What goes wrong:
- **A real recording of a real person, played back, is not caught** (about 2%). It looks for the marks AI voices leave, not for loudspeakers. So a voice alone must never unlock anything.
- New voice-cloning systems it never saw may get past it.
- Phone-call quality or a very noisy room can make a real voice look AI-made: raise `voice_id.fake_above` in FAITH if your own voice gets flagged.
- Resampling matters: decoding uses ffmpeg's soxr resampler. ffmpeg's default one blurred the high notes the model reads and it caught only 64% instead of 86%. An ffmpeg without libsoxr falls back to the default (`VOICEID_RESAMPLER=default` forces it).

What goes wrong:

| Status | When |
|---|---|
| 400 | empty body, audio ffmpeg can't decode, or less than `VOICEID_MIN_SPEECH_SECONDS` of speech (silence, noise, "Hi.") |
| 401 | `VOICEID_TOKEN` is set and the `Authorization: Bearer` header is missing or wrong |
| 411 | no `Content-Length` (chunked uploads aren't accepted) |
| 413 | body over 15 MB |
| 415 | a non-audio `Content-Type`, such as `application/json` |

Use 3 to 10 seconds of clear speech. Short clips give noisy embeddings. Audio past `VOICEID_MAX_SECONDS` is ignored.

### Faces

`POST /face` takes a photo as the body (`Content-Type: image/jpeg`, `image/png` or `image/webp`), the same token as `/embed`.

```json
{"faces": [{"embedding": [0.04, ...], "box": [212, 180, 146, 207], "score": 0.91}], "width": 640, "height": 480}
```

- `faces`: biggest first. Each `embedding` is 128 floats, L2-normalised. `box` is x, y, width, height in pixels.
- No face is an empty list, not an error.
- The models are OpenCV Zoo's [YuNet](https://github.com/opencv/opencv_zoo/tree/main/models/face_detection_yunet) (finds faces, MIT) and [SFace](https://github.com/opencv/opencv_zoo/tree/main/models/face_recognition_sface) (describes them, Apache-2.0), run by OpenCV on the CPU, about 20 ms for a 512 px photo on one desktop core.
- The Dockerfile fetches both once at build time (`fetch_face_models.py`, checked by sha256). Nothing is downloaded at run time.
- Photos are decoded in memory and never written to disk. Pictures over 16 megapixels are refused; big ones are shrunk to 1280 px first.

What goes wrong:

| Status | When |
|---|---|
| 400 | empty body, or not a picture OpenCV can decode |
| 415 | not `image/jpeg`, `image/png` or `image/webp` |
| 503 | the face models aren't installed (an image built before faces existed: rebuild it) |

Faces smaller than `VOICEID_FACE_MIN_PIXELS` are left out: at that size people can't be told apart, and no answer is better than a wrong one. A photo of a face looks like a face to it. FAITH treats a match as a hint, like a voice.

## Configuration

| Variable | Default | What |
|---|---|---|
| `VOICEID_PORT` | `8099` | port to listen on |
| `VOICEID_HOST` | `0.0.0.0` | address to bind |
| `VOICEID_TOKEN` | unset | if set, `/embed` needs `Authorization: Bearer <token>` (constant-time compare). Unset means open: keep the port on a private network. |
| `VOICEID_MIN_SPEECH_SECONDS` | `1.0` | less voiced audio than this is a 400 |
| `VOICEID_MAX_SECONDS` | `120` | only this much audio is decoded |
| `VOICEID_CONCURRENCY` | `2` | embeddings computed at once |
| `VOICEID_TORCH_THREADS` | torch default | CPU threads per embedding |
| `VOICEID_LOG_LEVEL` | `INFO` | logs never contain audio or photos |
| `VOICEID_FACES` | `on` | `off` turns `/face` off |
| `VOICEID_FACE_MODELS` | `/app/models` | folder with the two face models |
| `VOICEID_FACE_MIN_SCORE` | `0.8` | how sure the finder must be that it's a face |
| `VOICEID_FACE_MIN_PIXELS` | `60` | smaller faces are skipped |
| `VOICEID_FAKEVOICE` | `on` | `off` turns the fake-voice check off (`/embed` then has no `ai`) |
| `VOICEID_FAKEVOICE_MODEL` | `/app/models/fakevoice.onnx` | the converted model; `fakevoice.json` must sit next to it |
| `VOICEID_RESAMPLER` | `soxr` | `default` uses ffmpeg's plain resampler (worse for the fake-voice check) |

## Run

```sh
docker build -t faith-voiceid voiceid/
docker run -d --name voiceid -p 127.0.0.1:8099:8099 --tmpfs /tmp \
  -e VOICEID_TOKEN=change-me faith-voiceid
```

`--tmpfs /tmp` keeps the short-lived temp file in memory. The image runs as a non-root user and has a `HEALTHCHECK` on `/health`. It is large (about 3.6 GB unpacked, 1 GB to download), mostly CPU-only PyTorch, ffmpeg and the fake-voice model. Building it downloads the 1.3 GB original model once (in a stage that's thrown away) and needs about 6 GB of free memory for the conversion.

## Develop

```sh
python3.12 -m venv .venv
.venv/bin/pip install --no-deps -r requirements-dev.txt
.venv/bin/python server.py
.venv/bin/python fetch_face_models.py models   # once, for /face
.venv/bin/pip install --no-deps -r requirements-convert.txt   # once, for the fake-voice model
.venv/bin/python convert_fakevoice.py models   # downloads 1.3 GB, writes models/fakevoice.onnx
.venv/bin/python -m pytest -s      # needs ffmpeg and espeak-ng
```

`requirements.txt` is a full lock. Install it with `--no-deps`: resemblyzer declares `webrtcvad`, which needs a compiler, and `webrtcvad-wheels` provides the same module prebuilt.

The tests use the real model. They make two synthetic voices with espeak-ng and check that two clips of one voice are closer than clips of different voices. They also cover each audio format, silence, noise, garbage, auth and the size limit. Without espeak-ng the model tests are skipped.

The fake-voice tests check the windowing, the calibration and the `ai` field with a stand-in model. With the real model built (`models/fakevoice.onnx` or `VOICEID_FAKEVOICE_MODEL`) they also check that espeak-ng speech scores as AI. Set `VOICEID_FAKEVOICE_SAMPLES` to a folder with `real/` and `ai/` clips to check both sides (it wants 85% right on each).

The face tests need the models in `models/` (or `VOICEID_FACE_MODELS`). The "same person is closer than someone else" test also needs two photos of two different people: set `VOICEID_FACE_SAMPLES` to a folder with `a.jpg` and `b.jpg`. Without them it's skipped.
