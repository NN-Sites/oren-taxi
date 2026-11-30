"""אפקטים קוליים מקוריים (נוצרים בקוד, ללא זכויות יוצרים). שימוש: sfx.py events.json out.wav"""
import json
import sys
import wave

import numpy as np

SR = 44100
spec = json.load(open(sys.argv[1], encoding='utf-8'))
out = np.zeros(int(SR * spec['duration']) + SR)
rng = np.random.default_rng(7)


def env(n, attack, decay):
    t = np.arange(n) / SR
    return np.minimum(1, t / attack) * np.exp(-t / decay)


def whoosh():
    n = int(SR * 0.6)
    noise = rng.standard_normal(n)
    sweep = np.sin(np.linspace(0, np.pi, n))
    y = np.zeros(n)
    low = low2 = 0.0
    for i in range(n):
        a = 0.015 + 0.22 * sweep[i] ** 2
        low += a * (noise[i] - low)
        low2 += a * (low - low2)
        y[i] = low2
    y *= sweep ** 2
    return 0.16 * y / np.max(np.abs(y))


def tone(f0, f1, dur, decay, amp):
    n = int(SR * dur)
    freq = np.linspace(f0, f1, n)
    return amp * np.sin(2 * np.pi * np.cumsum(freq) / SR) * env(n, 0.004, decay)


def alarm():
    beep = tone(1760, 1760, 0.07, 0.08, 0.07)
    gap = np.zeros(int(SR * 0.06))
    return np.concatenate([beep, gap, beep, gap, beep])


def thud():
    return tone(150, 55, 0.22, 0.07, 0.22)


def ding():
    return tone(1318, 1318, 0.6, 0.18, 0.08) + tone(1975, 1975, 0.6, 0.12, 0.04)


def horn():
    n = int(SR * 0.16)
    t = np.arange(n) / SR
    wave_ = np.tanh(2.2 * (np.sin(2 * np.pi * 420 * t) + np.sin(2 * np.pi * 530 * t)))
    shape = np.minimum(1, t / 0.01) * np.minimum(1, (t[-1] - t) / 0.03)
    beep = 0.075 * wave_ * shape
    return np.concatenate([beep, np.zeros(int(SR * 0.08)), beep])


make = {
    'whoosh': whoosh, 'alarm': alarm, 'thud': thud, 'ding': ding, 'horn': horn,
    'pop': lambda: tone(520, 980, 0.12, 0.04, 0.13),
    'tick': lambda: tone(1250, 1250, 0.06, 0.015, 0.06),
}

for kind, at in spec['events']:
    sound = make[kind]()
    start = max(0, int(at * SR))
    end = min(len(out), start + len(sound))
    out[start:end] += sound[:end - start]

pcm = (np.clip(out[:int(SR * spec['duration'])], -1, 1) * 32767).astype('<i2')
with wave.open(sys.argv[2], 'wb') as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes(pcm.tobytes())
