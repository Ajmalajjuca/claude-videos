import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
mix(HERE, [(0, 4.0, 'intro'), (4.0, 14.88, 'build'), (14.88, 40.72, 'groove'), (40.72, 49.76, 'question'), (40.72, 0, 'drop'),
           (49.76, 59.16, 'law'), (59.16, 66.7, 'end')], key=-3, answer=61.88)
