import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py. key shifts the music (e.g. 2 or -2).
# 'drop' is one sub hit at t0 (the turn beat). answer = time of the final reveal (vibes chord).
mix(HERE, [(0, 7.6, 'intro'), (7.6, 15.7, 'build'), (15.7, 37.3, 'groove'), (37.3, 41.4, 'question'), (42.15, 0, 'drop'), (42.95, 53.4, 'law'), (53.4, 59.6, 'end')], key=0, answer=57.8)
