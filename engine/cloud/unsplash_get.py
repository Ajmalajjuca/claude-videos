"""Save an Unsplash photo as dl/<name>/full.png with its credit in dl/credits.json (the format engine/tools/credits.py reads).
Run from a version folder: python3 unsplash_get.py <name> <download url> "<title>" "<photographer>" <photo page url>"""
import sys, os, io, json, urllib.request
from PIL import Image
name, url, title, artist, page = sys.argv[1:6]
d = os.path.join('dl', name); os.makedirs(d, exist_ok=True)
u = url + ('&' if '?' in url else '?') + 'w=1800'
im = Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'board-film/1.0'}), timeout=120).read())); im.load()
im.convert('RGB').save(os.path.join(d, 'full.png'))
cp = os.path.join('dl', 'credits.json'); cr = json.load(open(cp)) if os.path.exists(cp) else {}
cr[name] = {'title': title, 'artist': artist, 'license': 'Unsplash License', 'license_url': 'https://unsplash.com/license', 'page': page, 'url': url}
json.dump(cr, open(cp, 'w'), indent=1, ensure_ascii=False); print(name, im.size, '|', artist)
