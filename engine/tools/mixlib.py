"""Shared mixing kit for the three films: synthesized instruments (no sample downloads), foley, the voice chain and ducking.
Everything is mono or stereo float32 at 48 kHz. Run with the library's venv ($LIB/.venv/bin/python)."""
import os, sys, json, subprocess, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 48000
PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # money-film/
rng = np.random.default_rng(11)
tt = lambda d: np.arange(int(round(d * SR))) / SR
nz = lambda d: rng.standard_normal(int(round(d * SR)))
db = lambda x: 10 ** (x / 20)
def _f(kind, f, o=2): return butter(o, f, kind, fs=SR, output='sos')
def lp(x, f, o=2): return sosfilt(_f('low', f, o), x)
def hp(x, f, o=2): return sosfilt(_f('high', f, o), x)
def bp(x, lo, hi, o=2): return sosfilt(_f('band', [lo, hi], o), x)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def adsr(d, a=.005, r=.1):
    t = tt(d); return np.minimum(1, t / max(a, 1e-4)) * np.minimum(1, np.maximum(0, (d - t) / max(r, 1e-4)))

class Bus:
    def __init__(s, dur): s.N = int(round(dur * SR)); s.x = np.zeros((s.N, 2), np.float32)
    def put(s, x, t, g=1.0, pan=0.0):
        i = int(round(t * SR)); x = np.asarray(x, np.float32)
        if i < 0: x = x[-i:]; i = 0
        if i >= s.N or len(x) == 0: return
        n = min(len(x), s.N - i)
        if x.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
            s.x[i:i + n, 0] += x[:n] * g * l; s.x[i:i + n, 1] += x[:n] * g * r
        else: s.x[i:i + n] += x[:n] * g

# ---------------- tuned instruments ----------------
def plonk(f, d=.9, idx=1.0, v=1.0):
    """low-pass-gate 'plonk': sine + FM, the index sets wood → metal"""
    t = tt(d); e = np.exp(-t / (d * .28))
    mod = np.sin(2 * np.pi * f * 2.0 * t) * idx * e * 2.2
    x = np.sin(2 * np.pi * f * t + mod) * e
    return lp(x, 900 + 5000 * idx) * v
def marimba(f, d=.7, v=1.0):
    t = tt(d); x = np.sin(2 * np.pi * f * t) * np.exp(-t / .22) + .35 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t / .05)
    return x * np.minimum(1, t / .002) * v
def kalimba(f, d=1.2, v=1.0):
    t = tt(d); x = (np.sin(2 * np.pi * f * t) * np.exp(-t / .45) + .3 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .04)
                    + .15 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t / .2))
    return x * np.minimum(1, t / .002) * v
def glock(f, d=1.4, v=1.0):
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / tau) for k, a, tau in [(1, 1, .6), (2.76, .4, .25), (5.4, .2, .1)])
    return x * np.minimum(1, t / .001) * v
def vibes(f, d=2.0, v=1.0):
    t = tt(d); x = (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / .3)) * np.exp(-t / .9)
    return x * (1 + .25 * np.sin(2 * np.pi * 5.5 * t)) * np.minimum(1, t / .003) * v
def epiano(f, d=1.2, v=1.0):
    t = tt(d); mod = np.sin(2 * np.pi * f * t) * 1.2 * np.exp(-t / .25)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t / .5) * np.minimum(1, t / .003) * v
def pad(notes, d, v=1.0, cut=1400, detune=.12):
    """soft detuned-saw pad, low-passed"""
    t = tt(d); x = np.zeros_like(t)
    for m in notes:
        for dt in (-detune, 0, detune):
            f = mtof(m + dt); ph = (f * t + rng.random()) % 1; x += 2 * ph - 1
    x = lp(lp(x / (3 * len(notes)), cut), cut)
    return x * adsr(d, .6, .8) * v
def sub(f, d, v=1.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * adsr(d, .02, .15) * v
def pluckbass(f, d=.5, v=1.0):
    t = tt(d); x = np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / .05)
    return x * np.exp(-t / .25) * np.minimum(1, t / .003) * v
def pizz(f, d=.4, v=1.0):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 6)) * np.exp(-t / .09)
    return lp(x, 2200) * np.minimum(1, t / .002) * v
# ---------------- drums ----------------
def kick(v=1.0, soft=True):
    d = .35; t = tt(d); f = 48 + 70 * np.exp(-t / .03)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (.13 if soft else .2))
    return (x + hp(nz(d), 3000) * np.exp(-t / .002) * .15) * v
def shaker(v=1.0):
    d = .09; t = tt(d); return bp(nz(d), 5000, 12000) * (np.minimum(1, t / .012) * np.exp(-t / .03)) * v
def hat(v=1.0):
    d = .06; t = tt(d); return hp(nz(d), 7000) * np.exp(-t / .012) * v
def snare(v=1.0):
    d = .25; t = tt(d); return (bp(nz(d), 1500, 7000) * np.exp(-t / .06) + np.sin(2 * np.pi * 190 * t) * np.exp(-t / .04) * .6) * v
def clap(v=1.0):
    d = .25; t = tt(d); e = sum(np.exp(-np.maximum(0, t - k * .011) / .008) * (t >= k * .011) for k in range(3)) + np.exp(-t / .07) * .5
    return bp(nz(d), 900, 5000) * e * v

# ---------------- foley ----------------
def tap_paper(v=1.0, bright=1.0):
    d = .07; t = tt(d)
    return (bp(nz(d), 1800 * bright, 6500) * np.exp(-t / .0022) + bp(nz(d), 180, 900) * np.exp(-t / .009) * .7
            + np.sin(2 * np.pi * 150 * t) * np.exp(-t / .01) * .35) * v
def scratch(d, rate=10, v=1.0, lo=1800, hi=6500):
    t = tt(d); n = bp(nz(d), lo, hi) + .35 * bp(nz(d), 500, 1500)
    ph = np.cumsum(rate * (1 + .35 * np.sin(2 * np.pi * .9 * t + rng.random() * 6)) / SR)
    strokes = np.abs(np.sin(np.pi * ph)) ** 1.6 * (.6 + .4 * np.sin(2 * np.pi * 2.3 * t) ** 2)
    return n * strokes * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05) * v
def ruler(d, v=1.0):
    t = tt(d); x = bp(nz(d), 1500, 5000)
    return x * np.minimum(1, t / .04) * np.minimum(1, np.maximum(0, d - t) / .08) * v
def snap_paper(v=1.0):
    d = .35; t = tt(d); x = hp(nz(d), 1500) * np.exp(-t / .004) * 1.2
    for k in range(9):
        s = int((.01 + (k / 9) ** 1.3 * .22) * SR); c = hp(nz(.012), 2500) * np.exp(-tt(.012) / .002) * (.6 - k * .05); x[s:s + len(c)] += c
    return (x + bp(nz(d), 200, 700) * np.exp(-t / .03) * .6) * v
def wood(v=1.0, f=1.0):
    d = .08; t = tt(d)
    return (sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)])
            + hp(nz(d), 2000) * np.exp(-t / .002) * .5) * v
def whoosh(d=.45, v=1.0, lo=300, hi=3500):
    t = tt(d); x = nz(d); e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    out = np.zeros_like(x); seg = 1200
    for i in range(0, len(x), seg):
        u = i / len(x); f = lo + (hi - lo) * np.sin(np.pi * u); j = slice(max(0, i - seg), i + seg)
        out[i:i + seg] = bp(x[j], f * .7, min(f * 1.5, 20000))[-len(x[i:i + seg]):]
    return out * e * v
def thud(v=1.0, f=60):
    d = .5; t = tt(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .12) + lp(nz(d), 400) * np.exp(-t / .03) * .4) * v
def soft_tap(v=1.0, f=1.0):
    """rounded tap of two palms (a clasp)"""
    d = .12; t = tt(d); return (lp(nz(d), 1800 * f) * np.exp(-t / .006) + np.sin(2 * np.pi * 240 * f * t) * np.exp(-t / .02) * .6) * v
def blip(f=880, d=.12, v=1.0, up=1.6):
    t = tt(d); fr = f * (1 + (up - 1) * t / d); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / (d * .4)) * np.minimum(1, t / .002) * v
def key_click(v=1.0, f=1.0):
    d = .03; t = tt(d); return (hp(nz(d), 3000 * f) * np.exp(-t / .0015) + bp(nz(d), 600, 2000) * np.exp(-t / .004) * .5) * v
def enter_clack(v=1.0):
    d = .25; t = tt(d); return (key_click(1.4)[:len(t)] if False else 0) + (hp(nz(d), 1500) * np.exp(-t / .004) + np.sin(2 * np.pi * 85 * t) * np.exp(-t / .05) * .9) * v
def ding(f=1318.5, v=1.0): return glock(f, 1.6, v) + .5 * glock(f * 1.5, 1.6, v)

# ---------------- voice, ducking, output ----------------
def load_voice(path=None):
    p = path or os.path.join(PROJ, '..', 'audio', 'vo48.wav')
    x, sr = sf.read(p, dtype='float32'); assert sr == SR
    return x if x.ndim == 1 else x.mean(1)
def compress(x, thr=.2, ratio=3.0, att=.004, rel=.09):
    a, r = np.exp(-1 / (att * SR)), np.exp(-1 / (rel * SR)); env = np.zeros_like(x); e = 0.0; ax = np.abs(x)
    # block envelope (fast numpy): 1 ms blocks
    B = 48; n = len(x) // B * B; blk = ax[:n].reshape(-1, B).max(1); out = np.zeros_like(blk)
    ab, rb = a ** B, r ** B
    for i, v in enumerate(blk): e = ab * e + (1 - ab) * v if v > e else rb * e + (1 - rb) * v; out[i] = e
    env[:n] = np.repeat(out, B); env[n:] = out[-1] if len(out) else 0
    g = np.where(env > thr, (thr + (env - thr) / ratio) / np.maximum(env, 1e-9), 1.0)
    return x * g
def envelope(x, win=.05):
    B = int(win * SR); n = len(x) // B * B; e = np.sqrt((x[:n].reshape(-1, B) ** 2).mean(1)); return np.repeat(e, B), B
def duck_curve(voice, N, depth_db=-9, thr=.015, att=.06, rel=.35):
    """gain curve (N samples) that pulls the music down while the voice speaks"""
    B = int(.02 * SR); n = len(voice) // B * B                  # one value per 20 ms block (the old code repeated a per-sample curve 960x: ~11 GB)
    on = (np.sqrt((voice[:n].reshape(-1, B) ** 2).mean(1)) > thr).astype(np.float32)
    g = np.ones(len(on), np.float32); cur = 1.0; tgt_lo = db(depth_db)
    ka, kr = 1 - np.exp(-(.02) / att), 1 - np.exp(-(.02) / rel)
    for i, o in enumerate(on):
        tgt = tgt_lo if o else 1.0; cur += (tgt - cur) * (ka if tgt < cur else kr); g[i] = cur
    out = np.ones(N, np.float32); m = min(N, len(g) * B); out[:m] = np.repeat(g, B)[:m]; return out
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))
def hold_silence(bus, t0, t1, fade=.03):
    i0, i1, f = int(t0 * SR), int(t1 * SR), int(fade * SR)
    bus.x[max(0, i0 - f):i0] *= np.linspace(1, 0, min(f, i0))[:, None]; bus.x[i0:i1] = 0
    n = min(f, bus.N - i1); bus.x[i1:i1 + n] *= np.linspace(0, 1, n)[:, None]
def write(path, x): sf.write(path, np.clip(x, -1, 1).astype(np.float32), SR, subtype='FLOAT'); print('wrote', path, f'{len(x) / SR:.2f}s')
def finish(music, fol, voice_mono, out_path, music_db=-10, fol_db=-3, duck_db=-9, voice_gain=1.0, silences=()):
    """voice ≈ 10 dB over the music by RMS; music ducks under speech; given silences are cut in music+foley"""
    N = music.N; v = np.zeros(N, np.float32); vv = compress(voice_mono, .12, 3.0) * voice_gain; v[:min(N, len(vv))] = vv[:N]
    vr = rms(v[np.abs(v) > .01]) if np.any(np.abs(v) > .01) else rms(v)
    mr = rms(music.x[:, 0]) or 1e-9
    mus = music.x * (vr * db(music_db) / mr)
    mus *= duck_curve(v, N, duck_db)[:, None]
    fx = fol.x * db(fol_db)
    for (a, b) in silences:
        for arr in (mus, fx):
            i0, i1, f = int(a * SR), int(b * SR), int(.03 * SR); arr[max(0, i0 - f):i0] *= np.linspace(1, 0, f)[-(i0 - max(0, i0 - f)):, None]; arr[i0:i1] = 0
    mix = mus + fx + v[:, None]
    pk = np.abs(mix).max(); mix = mix / pk * .89 if pk > .89 else mix
    write(out_path, mix)
    return mix
