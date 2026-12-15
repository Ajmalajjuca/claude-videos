"""Cut subjects out of the downloaded photos (background removal with ISNet / U2Net-human, onnxruntime, CPU).
Run from a variant folder:  python -I ../tools/cut.py cutouts.json  -> img/<name>.png (RGBA, trimmed) + dl/cutouts.jpg check sheet.
cutouts.json: {"<name in dl/>": [[x0, y0, x1, y1 crop as fractions], "isnet" | "human"], ...}. Models in $MODELS (default ~/models)."""
import os, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
import sys, json
DL, OUT = os.path.join(os.getcwd(), 'dl'), os.path.join(os.getcwd(), 'img')
M = os.environ.get('MODELS', os.path.expanduser('~/models'))   # folder with the cut-out .onnx models (override with MODELS=...)
JOBS = {k: (tuple(v[0]), v[1]) for k, v in json.load(open(sys.argv[1])).items()}
ONLY = set(sys.argv[2:])
S = {}
def sess(kind):
    if kind not in S: S[kind] = ort.InferenceSession(f"{M}/{'isnet-general-use' if kind == 'isnet' else 'u2net_human_seg'}.onnx", providers=['CPUExecutionProvider'])
    return S[kind]
def mask(im, kind):
    size = 1024 if kind == 'isnet' else 320
    x = np.asarray(im.convert('RGB').resize((size, size), Image.LANCZOS), np.float32) / 255.
    if kind == 'isnet': x = (x - .5) / 1.0
    else: x = (x - np.array([.485, .456, .406])) / np.array([.229, .224, .225])
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    s = sess(kind); p = s.run(None, {s.get_inputs()[0].name: x})[0][0, 0]
    p = (p - p.min()) / (p.max() - p.min() + 1e-8)
    return Image.fromarray((p * 255).astype(np.uint8)).resize(im.size, Image.LANCZOS)
def largest(a):                      # keep the biggest blob (drops stray bits of background)
    from collections import deque
    b = a > 128; h, w = b.shape; lab = np.zeros((h, w), np.int32); best, bl, n = 0, 0, 0
    sm = b[::4, ::4]; hh, ww = sm.shape; seen = np.zeros_like(sm, bool)
    comps = []
    for y in range(hh):
        for x in range(ww):
            if sm[y, x] and not seen[y, x]:
                q = deque([(y, x)]); seen[y, x] = True; pts = []
                while q:
                    cy, cx = q.popleft(); pts.append((cy, cx))
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < hh and 0 <= nx < ww and sm[ny, nx] and not seen[ny, nx]: seen[ny, nx] = True; q.append((ny, nx))
                comps.append(pts)
    if not comps: return a
    keep = np.zeros_like(sm, bool)
    big = max(len(c) for c in comps)
    for c in comps:
        if len(c) > big * .15:
            for cy, cx in c: keep[cy, cx] = True
    k = Image.fromarray((keep * 255).astype(np.uint8)).resize((w, h), Image.NEAREST).filter(ImageFilter.MaxFilter(9))
    return np.minimum(a, np.asarray(k))
os.makedirs(OUT, exist_ok=True); tiles = []
for name, ((x0, y0, x1, y1), kind) in JOBS.items():
    if ONLY and name not in ONLY: continue
    im = Image.open(os.path.join(DL, name, 'full.png')).convert('RGB'); W, H = im.size
    im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
    a = np.asarray(mask(im, kind)).astype(np.float32)
    a = np.clip((a - 40) / 160 * 255, 0, 255).astype(np.uint8); a = largest(a)
    rgba = im.copy(); rgba.putalpha(Image.fromarray(a))
    bb = rgba.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox(); rgba = rgba.crop(bb)
    if max(rgba.size) > 1600: rgba.thumbnail((1600, 1600), Image.LANCZOS)
    rgba.save(os.path.join(OUT, f'{name}.png')); print(name, rgba.size)
    t = Image.new('RGB', (400, 400), (120, 140, 120)); c = rgba.copy(); c.thumbnail((390, 390)); t.paste(c, ((400 - c.width) // 2, (400 - c.height) // 2), c); tiles.append(t)
sh = Image.new('RGB', (2000, 400 * max(1, (len(tiles) + 4) // 5)))
for i, t in enumerate(tiles): sh.paste(t, ((i % 5) * 400, (i // 5) * 400))
sh.save(os.path.join(DL, 'cutouts.jpg'), quality=85)
