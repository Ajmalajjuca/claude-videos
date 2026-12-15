"""Draft <film>/captions.js from <film>/audio/words.json (run after transcribe; engine/pe cues <film>).
Groups words into caption cues of up to 7 words inside each spoken sentence (split after punctuation or at the longest pause; never longer than 4.2 s).
Whisper writes numbers as spoken ("ek lakh rupaye", "20 crore"): EDIT the text afterwards to how it should read on
screen (₹1,00,000, ₹20 crore) and fix misheard words against the script; keep the onsets."""
import json, os, sys, subprocess
F = os.path.abspath(sys.argv[1]); segs = json.load(open(os.path.join(F, 'audio', 'words.json')))
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(F, 'audio', 'vo.mp3')], capture_output=True, text=True).stdout)
def split(ws):
    """one cue if short enough, else split at the best point: after punctuation, else at the longest pause, near the middle"""
    if len(ws) < 2 or (len(ws) <= 7 and ws[-1]['t1'] - ws[0]['t0'] <= 4.2): return [ws]   # one long word can't split
    best, bi = None, 1
    for i in range(2, len(ws) - 1):
        score = (3 if ws[i - 1]['w'][-1:] in '.,?!;:' else 0) + (ws[i]['t0'] - ws[i - 1]['t1']) * 8 - abs(i - len(ws) / 2) * .6
        if best is None or score > best: best, bi = score, i
    return split(ws[:bi]) + split(ws[bi:])
cues = []
for sg in segs:                       # a cue never spans two spoken sentences
    if sg['words']: cues += [(' '.join(x['w'] for x in c), round(c[0]['t0'], 2)) for c in split(sg['words'])]
L = ['// ' + os.path.basename(F) + ': captions + duration, shared by every storyboard version of this film.',
     '// DRAFT from audio/words.json: edit the text (numbers as shown on screen, ₹ and Indian commas); keep the onsets.',
     f'export const DUR = {round(dur + 1.0, 1)};', 'export const CUES = [']
L += [f'  [{json.dumps(s, ensure_ascii=False)}, {t}],' for s, t in cues]
L += ['];', 'export const LINE_ENDS = [' + ', '.join(str(round(s['t1'], 2)) for s in segs) + '];']
open(os.path.join(F, 'captions.js'), 'w').write('\n'.join(L) + '\n'); print(len(cues), 'cues, DUR', round(dur + 1.0, 1), '->', os.path.join(F, 'captions.js'))
