import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind); kinds in tools/mixfilm.py. A whole step down (key=-2) from the original so the variant sits apart.
mix(HERE, [(0, 7.62, 'intro'), (7.62, 15.72, 'build'), (15.72, 37.3, 'groove'), (37.3, 41.4, 'question'), (42.15, 0, 'drop'), (42.95, 53.45, 'law'), (53.45, 59.6, 'end')], key=-2)
