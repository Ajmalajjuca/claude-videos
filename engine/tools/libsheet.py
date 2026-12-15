"""Rebuild library/contact-{people,objects,places}.jpg and the table in library/README.md from library/catalog.json."""
import json, os
from PIL import Image, ImageDraw
LIB = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'library')); os.chdir(LIB)
cat = json.load(open('catalog.json'))
for folder in ['people', 'objects', 'places']:
    items = [c for c in cat if c['file'].startswith(folder)]
    if not items: continue
    cols = 6; tw, th = 300, 340; sh = Image.new('RGB', (cols * tw, ((len(items) + cols - 1) // cols) * th), (225, 222, 214))
    for i, c in enumerate(items):
        im = Image.open(c['file']).convert('RGBA'); im.thumbnail((280, 280))
        t = Image.new('RGBA', (tw, th), (200, 205, 200, 255) if c['kind'] == 'cutout' else (235, 232, 225, 255)); t.alpha_composite(im, ((tw - im.width) // 2, (290 - im.height) // 2))
        ImageDraw.Draw(t).text((8, 300), os.path.basename(c['file'])[:-4][:40] + (' (same src)' if c.get('same_source_as') else ''), fill=(20, 20, 20))
        sh.paste(t.convert('RGB'), ((i % cols) * tw, (i // cols) * th))
    sh.save(f'contact-{folder}.jpg', quality=82)
s = open('README.md').read(); head = s[:s.index('| file | kind |')]; tail = s[s.index('\nRules:'):]
rows = ['| file | kind | used in | licence |', '|---|---|---|---|'] + [f"| {c['file']}{' †' if c.get('same_source_as') else ''} | {c['kind']} | {', '.join(c['used_in'])} | {c['license']} |" for c in cat]
open('README.md', 'w').write(head + '\n'.join(rows) + '\n' + tail); print(len(cat), 'pictures; contact sheets rebuilt')
