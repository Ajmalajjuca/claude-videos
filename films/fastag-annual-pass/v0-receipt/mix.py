import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
mix(HERE, [(0, 5.76, 'intro'), (5.76, 16.0, 'build'), (16.0, 37.56, 'groove'), (37.56, 47.96, 'question'), (37.6, 0, 'drop'),
           (47.96, 58.51, 'law'), (58.51, 72.8, 'end')], key=3, answer=64.08)
