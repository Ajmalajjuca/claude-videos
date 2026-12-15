import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
# Arjun male English voice (86.7 s): boards at 0 / 6.52 / 11.02 / 18.51 / 22.59 / 37.18 / 41.22 / 51.07 / 55.44 / 67.84 / 73.15 / 78.58 / 80.54
# drop on the twist ("Now here's the real twist", 51.07); answer = "It just means nobody pays at the counter" (75.95)
mix(HERE, [(0, 6.52, 'intro'), (6.52, 18.51, 'build'), (18.51, 22.59, 'question'), (22.59, 51.07, 'groove'),
           (51.07, 55.44, 'question'), (51.1, 0, 'drop'), (55.44, 73.15, 'law'), (73.15, 87.7, 'end')], key=0, answer=75.95)
