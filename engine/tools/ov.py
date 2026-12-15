"""Openverse search limited to CC0 stock sources (anonymous models): python -I ov.py <name> "<query>" [sources]
Writes ../../dl/<name>/sheet.jpg + cands.json in the same format as fetch.py (so fetch.py pick works)."""
import sys, os, json, urllib.parse, io, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch import get, DL
from PIL import Image, ImageDraw
name, q = sys.argv[1], sys.argv[2]; src = sys.argv[3] if len(sys.argv) > 3 else 'stocksnap,rawpixel'
d = os.path.join(DL, name); os.makedirs(d, exist_ok=True)
qs = urllib.parse.urlencode({'q': q, 'source': src, 'license_type': 'commercial,modification', 'page_size': 20})
res = json.loads(get('https://api.openverse.org/v1/images/?' + qs))['results'][:12]
out, tiles = [], []
for i, r in enumerate(res):
    c = {'title': r['title'], 'url': r['url'], 'w': r.get('width'), 'h': r.get('height'), 'license': f"CC {r['license'].upper()} {r.get('license_version') or ''}".strip(),
         'license_url': r.get('license_url'), 'artist': r.get('creator') or '', 'page': r.get('foreign_landing_url'), 'source': r['source']}
    try: im = Image.open(io.BytesIO(get(r['url'], 60))).convert('RGB')
    except Exception as e: im = Image.new('RGB', (300, 300), (90, 0, 0)); print('fail', i, e)
    c['w'], c['h'] = im.size; im.thumbnail((300, 300)); t = Image.new('RGB', (300, 330), (30, 30, 30)); t.paste(im, ((300 - im.width) // 2, (300 - im.height) // 2))
    ImageDraw.Draw(t).text((6, 306), f"{i} {c['license']} {c['w']}x{c['h']} {r['source']}", fill=(255, 255, 0)); tiles.append(t); out.append(c)
sheet = Image.new('RGB', (1800, max(1, (len(tiles) + 5) // 6) * 330))
for i, t in enumerate(tiles): sheet.paste(t, ((i % 6) * 300, (i // 6) * 330))
sheet.save(os.path.join(d, 'sheet.jpg'), quality=85); json.dump(out, open(os.path.join(d, 'cands.json'), 'w'), indent=1)
print(name, len(out))
