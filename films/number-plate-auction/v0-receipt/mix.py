import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
# Arjun male voice (99.1 s): boards at 0 / 13.24 / 19.34 / 23.38 / 32.82 / 39.37 / 42.55 / 48.54 / 57.18 / 61.75 /
# 65.42 / 73.49 / 84.14 / 91.34 / 93.58
# drop on the twist ("अब twist सुनो", 61.75); answer = the STATUS TAX stamp (85.42, "status")
mix(HERE, [(0, 13.24, 'intro'), (13.24, 19.34, 'build'), (19.34, 23.38, 'question'), (23.38, 61.0, 'groove'),
           (61.0, 61.75, 'question'), (61.78, 0, 'drop'), (61.75, 84.14, 'law'), (84.14, 99.8, 'end')], key=2, answer=85.42)
