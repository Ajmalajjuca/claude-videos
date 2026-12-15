"""Move a version's NEW pictures (real files in img/, not links) into library/ so later films can reuse them.
Run from the version folder (engine/pe promote <film>/<version> [img=people/descriptive-name ...]).
Without a rename, a cut-out goes to objects/ (people/ if cutouts.json used the "human" model) and a photo to places/,
under its img name. Each file is replaced by a link, and its credit (dl/credits.json) is added to library/catalog.json."""
import json, os, re, sys, glob, shutil
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); LIB = os.path.join(ROOT, 'library')
catp = os.path.join(LIB, 'catalog.json'); cat = json.load(open(catp))
dl = json.load(open('dl/credits.json')) if os.path.exists('dl/credits.json') else {}
cut = json.load(open('cutouts.json')) if os.path.exists('cutouts.json') else {}
mp = json.load(open('credits_map.json')) if os.path.exists('credits_map.json') else {}
ren = dict(a.split('=', 1) for a in sys.argv[1:])
film = os.path.relpath(os.getcwd(), os.path.join(ROOT, 'films'))
for p in sorted(glob.glob('img/*.png')):
    if os.path.islink(p): continue
    n = os.path.basename(p)[:-4]; k = mp.get(n, n.replace('_photo', ''))
    if k not in dl: print('skip (no credit in dl/credits.json):', n); continue
    im = Image.open(p); alpha = im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] < 128
    dest = ren.get(n) or (('people/' if cut.get(k, [0, ''])[1] == 'human' else 'objects/') + n if alpha else 'places/' + n)
    dst = os.path.join(LIB, dest + '.png'); i = 2
    while os.path.exists(dst): dst = os.path.join(LIB, f'{dest}-{i}.png'); i += 1
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if max(im.size) > 1600: im.thumbnail((1600, 1600), Image.LANCZOS); im.save(dst, optimize=True); os.remove(p)
    else: shutil.move(p, dst)
    os.symlink(os.path.relpath(dst, os.path.abspath('img')), p)
    r = dl[k]; a = re.sub(r'\s+', ' ', r.get('artist') or 'unknown').strip()[:80]; f = os.path.relpath(dst, LIB)
    cat.append({'file': f, 'kind': 'cutout' if alpha else 'print', 'size': list(Image.open(dst).size), 'tags': os.path.basename(f)[:-4].split('-'),
                'label': os.path.basename(f)[:-4].replace('-', ' '),
                'credit': f"\"{r['title'].replace('File:', '')}\" by {a}, {r['license']}" + (f" ({r['license_url']})" if r.get('license_url') else '') + f" - {r.get('page') or r['url']}",
                'license': r['license'], 'used_in': [film]})
    print('library <-', f)
# a library picture now used by this film too: record it
for p in glob.glob('img/*.png'):
    rel = os.path.relpath(os.path.realpath(p), LIB)
    for c in cat:
        if c['file'] == rel and film not in c['used_in']: c['used_in'].append(film)
json.dump(cat, open(catp, 'w'), indent=1, ensure_ascii=False)
print('catalog:', len(cat), 'pictures. Rebuild the contact sheets: engine/pe libsheet')
