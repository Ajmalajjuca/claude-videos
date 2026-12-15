"""ElevenLabs Scribe words.json (url or file) -> <film>/audio/words.json + lines.json in the engine's format
(segments split at sentence ends । . ? !). Usage: python3 scribe2words.py <film dir> <url-or-path>"""
import json, os, sys, urllib.request
F, src = sys.argv[1], sys.argv[2]
raw = json.load(urllib.request.urlopen(src) if src.startswith('http') else open(src))
W = raw['words'] if isinstance(raw, dict) else raw
W = [w for w in W if w.get('type', 'word') == 'word' and not w['text'].startswith('[') and not w['text'].endswith(']')]
segs, cur = [], []
for w in W:
    cur.append({'w': w['text'], 't0': round(w['start'], 3), 't1': round(w['end'], 3)})
    if w['text'][-1:] in '।.?!':
        segs.append(cur); cur = []
if cur: segs.append(cur)
out = [{'t0': s[0]['t0'], 't1': s[-1]['t1'], 'text': ' '.join(x['w'] for x in s), 'words': s} for s in segs]
os.makedirs(os.path.join(F, 'audio'), exist_ok=True)
json.dump(out, open(os.path.join(F, 'audio', 'words.json'), 'w'), ensure_ascii=False, indent=1)
json.dump([{k: s[k] for k in ('t0', 't1', 'text')} for s in out], open(os.path.join(F, 'audio', 'lines.json'), 'w'), ensure_ascii=False, indent=1)
print(len(W), 'words,', len(out), 'sentences ->', F)
