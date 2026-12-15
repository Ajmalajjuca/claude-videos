"""CREDITS.txt for one film version (paste into the video description). Run from the version folder:
python3 ../../../engine/tools/credits.py   (or: engine/pe credits <film>/<version>)
Credits every picture in img/ that film.js loads: library pictures (img/ links into library/) from library/catalog.json,
new downloads from dl/credits.json (key = the img name, or set "dl" names in credits_map.json {"img name": "dl name"})."""
import json, os, re, glob
HERE = os.getcwd(); ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
LIB = os.path.join(ROOT, 'library'); cat = {c['file']: c for c in json.load(open(os.path.join(LIB, 'catalog.json')))}
dl = json.load(open('dl/credits.json')) if os.path.exists('dl/credits.json') else {}
mp = json.load(open('credits_map.json')) if os.path.exists('credits_map.json') else {}
src = open('film.js').read(); L = ['Photo credits (photos cut out, cropped and edited for this video):', '']; miss = []
for p in sorted(glob.glob('img/*.png')):
    n = os.path.basename(p)[:-4]
    if not re.search(rf"['\"`]{re.escape(n)}['\"`]", src): continue          # not loaded by film.js
    real = os.path.realpath(p); rel = os.path.relpath(real, LIB)
    if not rel.startswith('..') and rel in cat: c = cat[rel]; L.append(f"{c['label'][:1].upper() + c['label'][1:]}: {c['credit']}"); continue
    k = mp.get(n, n.replace('_photo', ''))
    if k in dl:
        r = dl[k]; a = re.sub(r'\s+', ' ', (r.get('artist') or 'unknown')).strip()[:80]
        L.append(f"{n.replace('_', ' ')}: \"{r['title'].replace('File:', '')}\" by {a}, {r['license']}" + (f" ({r['license_url']})" if r.get('license_url') else '') + f" - {r.get('page') or r['url']}")
    else: miss.append(n)
L += ['', 'Logo: Paisa Explain. Voice: own (ElevenLabs). Music and sound effects: synthesized in code. Fonts: Poppins, IBM Plex Mono, Kalam (SIL OFL).']
open('CREDITS.txt', 'w').write('\n'.join(L) + '\n'); print(len(L) - 4, 'credits written to CREDITS.txt')
if miss: print('NO CREDIT FOUND (fix before publishing):', ', '.join(miss))
