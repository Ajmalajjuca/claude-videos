import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
# Arjun male voice (87.6 s): boards at 0 / 5.85 / 10.09 / 17.43 / 21.4 / 34.94 / 39.41 / 49.22 / 53.92 / 66.59 / 72.66 / 79.37 / 81.6
# drop on the twist ("रुको, असली twist", 49.22); answer = "मतलब बस इतना है, कि counter पर…" (76.01)
mix(HERE, [(0, 5.85, 'intro'), (5.85, 17.43, 'build'), (17.43, 21.4, 'question'), (21.4, 49.22, 'groove'),
           (49.22, 53.92, 'question'), (49.25, 0, 'drop'), (53.92, 72.66, 'law'), (72.66, 88.6, 'end')], key=0, answer=76.01)
