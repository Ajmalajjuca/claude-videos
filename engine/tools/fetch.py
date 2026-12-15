"""Find photos on Wikimedia Commons (free licences only: CC0 / PD / CC BY / CC BY-SA; commercial use and edits allowed).
  search: python -I fetch.py search <name> "<query>" [n]   -> $DL/<name>/sheet.jpg + cands.json (DL defaults to ./dl)
  pick:   python -I fetch.py pick <name> <index>           -> $DL/<name>/full.png + credit in $DL/credits.json
Run with the Lemo-Opuscar venv python (Pillow). Downloads are data only, kept in school-board/dl/."""
import sys, os, json, urllib.request, urllib.parse, io, re, time
from PIL import Image, ImageDraw

DL = os.path.abspath(os.environ.get('DL') or os.path.join(os.getcwd(), 'dl'))   # each variant keeps its own dl/ (run from the variant folder)
UA = {'User-Agent': 'board-film-fetch/1.0 (image search for a local video project)'}
API = 'https://commons.wikimedia.org/w/api.php?'
def get(url, timeout=60, tries=6):
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r: return r.read()
        except urllib.error.HTTPError as e:   # Commons rate-limits hard: back off 6, 12, 18 ... s
            if e.code in (429, 503) and k < tries - 1: time.sleep(6 * (k + 1)); continue
            raise
strip = lambda s: re.sub(r'<[^>]+>', '', s or '').strip()
BAD = ('nc', 'nd')

def search(name, q, n=12):
    d = os.path.join(DL, name); os.makedirs(d, exist_ok=True)
    qs = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap',
                                 'gsrnamespace': 6, 'gsrlimit': 40, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 300})
    data = json.loads(get(API + qs))
    if 'query' not in data:   # no hits (or an API error payload): say so instead of crashing
        print(f'no results for "{q}"' + (f" ({data['error'].get('info', '')})" if 'error' in data else '') + ': reword the query'); return []
    pages = sorted(data['query']['pages'].values(), key=lambda p: p.get('index', 0))
    res = []
    for p in pages:
        ii = p['imageinfo'][0]; m = ii.get('extmetadata', {}); lic = strip(m.get('LicenseShortName', {}).get('value', ''))
        if ii['width'] < 800 or ii['mime'] not in ('image/jpeg', 'image/png') or any(b in lic.lower().replace('-', ' ').split() for b in BAD): continue
        res.append({'title': p['title'], 'url': ii['url'], 'thumb': ii['thumburl'], 'w': ii['width'], 'h': ii['height'], 'license': lic,
                    'license_url': strip(m.get('LicenseUrl', {}).get('value', '')), 'artist': strip(m.get('Artist', {}).get('value', '')),
                    'page': ii.get('descriptionurl', '')})
        if len(res) >= n: break
    tiles = []
    for i, r in enumerate(res):
        try: im = Image.open(io.BytesIO(get(r['thumb']))).convert('RGB')
        except Exception as e: im = Image.new('RGB', (300, 300), (90, 0, 0)); print('thumb fail', i, e)
        im.thumbnail((300, 300)); t = Image.new('RGB', (300, 330), (30, 30, 30)); t.paste(im, ((300 - im.width) // 2, (300 - im.height) // 2))
        ImageDraw.Draw(t).text((6, 306), f"{i} {r['license'][:14]} {r['w']}x{r['h']}", fill=(255, 255, 0))
        tiles.append(t)
    cols = 6; rows = max(1, (len(tiles) + cols - 1) // cols)
    sheet = Image.new('RGB', (cols * 300, rows * 330))
    for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * 300, (i // cols) * 330))
    sheet.save(os.path.join(d, 'sheet.jpg'), quality=85)
    json.dump(res, open(os.path.join(d, 'cands.json'), 'w'), indent=1, ensure_ascii=False)
    print(name, len(res), 'candidates')

def pick(name, i):
    d = os.path.join(DL, name); r = json.load(open(os.path.join(d, 'cands.json')))[int(i)]
    url = r['url']
    if 'wikimedia.org' in r.get('thumb', ''):   # always a standard thumbnail size: originals are answered with HTTP 429
        size = 1920 if r['w'] > 1920 else 1280 if r['w'] > 1280 else 960
        url = re.sub(r'/\d+px-', f'/{size}px-', r['thumb']).split('?')[0]
    im = Image.open(io.BytesIO(get(url, 120))); im.load(); time.sleep(4)
    if max(im.size) > 2400: im.thumbnail((2400, 2400))
    im.convert('RGB').save(os.path.join(d, 'full.png'))
    cp = os.path.join(DL, 'credits.json'); cr = json.load(open(cp)) if os.path.exists(cp) else {}
    cr[name] = r; json.dump(cr, open(cp, 'w'), indent=1, ensure_ascii=False)
    print(name, 'picked', i, im.size, r['license'], '|', r['artist'][:50])

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'search': search(a[1], a[2], int(a[3]) if len(a) > 3 else 12)
    else:
        for name, i in zip(a[1::2], a[2::2]): pick(name, i)
