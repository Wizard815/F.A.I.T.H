"""Build the fake-voice detector: download tropa-voice-mini (Apache-2.0),
check it by sha256, convert it to ONNX and shrink it to 8-bit weights
(1.26 GB -> about 355 MB, same results in our tests, twice as fast on CPU).

The Dockerfile runs this in a throwaway build stage; only fakevoice.onnx and
fakevoice.json reach the image. For local development:
`pip install --no-deps -r requirements.txt -r requirements-convert.txt`, then
`python convert_fakevoice.py models` and point VOICEID_FAKEVOICE_MODEL at
models/fakevoice.onnx.
"""

import hashlib
import json
import os
import sys
import tempfile
import urllib.request

REPO = "https://huggingface.co/wasitaigeneratedcom/ai-voice-detector-small/resolve/4858b4064b1f8530def904e6340d2780ad847160"
FILES = {
    "config.json": "dcc5bf0002097c6e0409568cc461b8bc9d788bd23165e3d550ea6e5f601ac4c6",
    "model.safetensors": "0fa2240e5178e2e06853ab2444b7188ce72e66c12adef87e3229bdd9be5ea2f1",
}
WINDOW = 64600  # 4.04 s at 16 kHz, the model's own window
# The model's calibration (its serving_head.json): chance it's an AI voice = sigmoid(A * logit + B).
CALIBRATION = {"a": 1.4467909565475723, "b": 1.3162840910986644}


def fetch(name: str, sha: str, folder: str) -> str:
    dst = os.path.join(folder, name)
    h = hashlib.sha256()
    with urllib.request.urlopen(f"{REPO}/{name}", timeout=600) as r, open(dst, "wb") as f:
        while chunk := r.read(1 << 20):
            h.update(chunk)
            f.write(chunk)
    if h.hexdigest() != sha:
        os.remove(dst)
        sys.exit(f"{name}: sha256 {h.hexdigest()}, expected {sha}. Not used.")
    return dst


def main(out: str) -> None:
    import torch
    from onnxruntime.quantization import QuantType, quantize_dynamic
    from safetensors.torch import load_file

    from fakevoice_net import VoiceDetectorModel

    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        cfg = json.load(open(fetch("config.json", FILES["config.json"], tmp)))
        net = VoiceDetectorModel(cfg)
        net.load_state_dict(load_file(fetch("model.safetensors", FILES["model.safetensors"], tmp)), strict=True)
        net.eval()
        full = os.path.join(tmp, "fakevoice-fp32.onnx")
        with torch.no_grad():
            torch.onnx.export(net, (torch.randn(1, WINDOW),), full, input_names=["wav"],
                              output_names=["ai_logit"], dynamic_axes={"wav": {0: "batch"}},
                              opset_version=17, dynamo=False)
        dst = os.path.join(out, "fakevoice.onnx")
        quantize_dynamic(full, dst, weight_type=QuantType.QInt8, op_types_to_quantize=["MatMul", "Gemm"])
    with open(os.path.join(out, "fakevoice.json"), "w") as f:
        json.dump({"name": "tropa-voice-mini-int8", "window": WINDOW, **CALIBRATION}, f)
    print(f"saved {dst} ({os.path.getsize(dst) // 1_000_000} MB)")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "models")
