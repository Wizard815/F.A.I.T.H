"""The tropa-voice-mini network, used only at image build time to convert the
weights to ONNX (convert_fakevoice.py). The running service never imports this.

Copied from tropa-voice-mini by wasitaigenerated.com (Apache-2.0):
https://huggingface.co/wasitaigeneratedcom/ai-voice-detector-small
(detector.py at commit 4858b4064b1f8530def904e6340d2780ad847160, via the
Speech Anti-Spoofing Arena's port). AttentiveStatsPool, SLSHead and
VoiceDetectorModel are unchanged.
"""

import torch
import torch.nn as nn


class AttentiveStatsPool(nn.Module):
    def __init__(self, dim: int, bottleneck: int = 128):
        super().__init__()
        self.att = nn.Sequential(nn.Linear(dim, bottleneck), nn.Tanh(), nn.Linear(bottleneck, 1))

    def forward(self, x):
        w = torch.softmax(self.att(x).float(), dim=1).to(x.dtype)
        mu = (w * x).sum(1)
        sd = ((w * x * x).sum(1) - mu * mu).clamp(min=1e-5).sqrt()
        return torch.cat([mu, sd], -1)


class SLSHead(nn.Module):
    def __init__(self, dim: int, hidden: int = 256):
        super().__init__()
        self.gate = nn.Linear(dim, 1)
        self.proj = nn.Sequential(nn.LayerNorm(dim), nn.Linear(dim, hidden), nn.GELU())
        self.pool = AttentiveStatsPool(hidden)
        self.cls = nn.Sequential(nn.Linear(2 * hidden, hidden), nn.GELU(), nn.Dropout(0.0), nn.Linear(hidden, 1))

    def forward(self, hs):  # hs: [L, B, T, D]
        w = torch.softmax(self.gate(hs.mean(2)).float(), dim=0).to(hs.dtype)
        x = self.proj((w.unsqueeze(2) * hs).sum(0))
        return self.cls(self.pool(x)).squeeze(-1)


class VoiceDetectorModel(nn.Module):
    def __init__(self, cfg: dict):
        super().__init__()
        from transformers import Wav2Vec2Config, Wav2Vec2Model

        self.ssl = Wav2Vec2Model(Wav2Vec2Config(**cfg["backbone_config"]))
        self.head = SLSHead(cfg["backbone_config"]["hidden_size"], cfg["head_hidden"])

    def forward(self, wav):  # [B, N] float32 @16 kHz -> AI logit per window (higher = more AI)
        wav = (wav - wav.mean(1, keepdim=True)) / (wav.std(1, keepdim=True) + 1e-7)
        hs = torch.stack(self.ssl(wav, output_hidden_states=True).hidden_states)
        return self.head(hs)
