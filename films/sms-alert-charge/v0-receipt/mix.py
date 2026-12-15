import os, re, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections follow this version's boards; times come from the beat table T in ../captions.js (same file works for the -en film)
src = open(os.path.join(HERE, 'captions.js'), encoding='utf-8').read()
T = {k: float(v) for k, v in re.findall(r'(\w+): ([\d.]+)', src.split('export const T = {')[1].split('};')[0])}
DUR = float(re.search(r'DUR = ([\d.]+)', src).group(1))
mix(HERE, [(0, T['s2'], 'intro'), (T['s2'], T['s3'], 'build'), (T['s3'], T['s5'], 'groove'), (T['s5'], T['s6'], 'law'),
           (T['s6'], T['s7'], 'build'), (T['but'], 0, 'drop'), (T['s7'], T['s8'], 'question'), (T['s8'], T['s10'], 'groove'),
           (T['s10'], DUR, 'end')], key=0, answer=T['word'])
