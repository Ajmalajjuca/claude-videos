import os, re, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections follow this version's boards; times come from the beat table T in ../captions.js (same file works for the -en film)
src = open(os.path.join(HERE, 'captions.js'), encoding='utf-8').read()
T = {k: float(v) for k, v in re.findall(r'(\w+): ([\d.]+)', src.split('export const T = {')[1].split('};')[0])}
DUR = float(re.search(r'DUR = ([\d.]+)', src).group(1))
mix(HERE, [(0, T['s2'], 'intro'), (T['s2'], T['s4'], 'build'), (T['s4'], T['s5'], 'groove'), (T['s5'], T['s6'], 'question'),
           (T['ulta'], 0, 'drop'), (T['s6'], T['s9'], 'law'), (T['s9'], T['s10'], 'build'), (T['s10'], DUR, 'end')], key=1, answer=T['word'])
