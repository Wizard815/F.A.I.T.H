# voiceid: local speaker- and face-embedding service for FAITH, with a
# fake-voice check.
# Build: docker build -t faith-voiceid voiceid/
ARG BASE=python:3.12.16-slim-trixie

# Stage 1 (thrown away): build the fake-voice detector. Downloads
# tropa-voice-mini (Apache-2.0), checks it by sha256, converts it to ONNX and
# shrinks it to 8-bit. Only the result (about 355 MB) reaches the image.
FROM ${BASE} AS fakevoice
ENV PIP_NO_CACHE_DIR=1 PIP_DISABLE_PIP_VERSION_CHECK=1
WORKDIR /build
COPY requirements.txt requirements-convert.txt ./
RUN pip install --no-deps -r requirements.txt -r requirements-convert.txt
COPY fakevoice_net.py convert_fakevoice.py ./
RUN python convert_fakevoice.py /out

FROM ${BASE}

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    NUMBA_CACHE_DIR=/tmp/numba \
    VOICEID_PORT=8099

RUN apt-get update \
 && apt-get install -y --no-install-recommends ffmpeg \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY requirements.txt .
# --no-deps: requirements.txt is a full lock (see its header). CPU-only torch
# comes from the PyTorch CPU index named in the file.
RUN pip install --no-deps -r requirements.txt \
 && rm -rf /usr/local/lib/python3.12/site-packages/torch/include \
 && find /usr/local/lib/python3.12/site-packages -depth -type d -name tests -path '*/sklearn/*' -exec rm -rf {} + \
 && python -c "import resemblyzer, pathlib; p = pathlib.Path(resemblyzer.__file__).parent / 'pretrained.pt'; assert p.stat().st_size > 1_000_000, p"

# Face models (OpenCV Zoo: YuNet MIT, SFace Apache-2.0), fetched once here and
# checked by hash, so the running service never downloads anything.
COPY fetch_face_models.py .
RUN python fetch_face_models.py /app/models && rm fetch_face_models.py
COPY --from=fakevoice /out/fakevoice.onnx /out/fakevoice.json /app/models/

COPY server.py .

RUN useradd --system --uid 10001 --home-dir /nonexistent --shell /usr/sbin/nologin voiceid
USER voiceid

EXPOSE 8099
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD ["python", "-c", "import os, urllib.request; urllib.request.urlopen('http://127.0.0.1:%s/health' % os.environ.get('VOICEID_PORT', '8099'), timeout=4)"]

CMD ["python", "server.py"]
