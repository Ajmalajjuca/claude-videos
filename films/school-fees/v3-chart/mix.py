import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind); kinds in tools/mixfilm.py. Same bed as the original, a tone higher (key=2).
mix(HERE, [(0, 7.6, 'intro'), (7.6, 15.7, 'build'), (15.7, 37.3, 'groove'), (37.3, 41.4, 'question'), (42.15, 0, 'drop'),
           (42.95, 53.4, 'law'), (53.4, 59.6, 'end')], key=2)
