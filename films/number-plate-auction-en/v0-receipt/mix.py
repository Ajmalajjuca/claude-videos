import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections: (t0, t1, kind) matched to this version's boards; kinds in engine/tools/mixfilm.py
# Arjun male voice (English, 96.3 s): boards at 0 / 12.6 / 17.8 / 22.33 / 30.6 / 37.54 / 40.53 / 45.75 / 54.65 / 59.46 /
# 63.43 / 70.78 / 82.12 / 88.58 / 90.55
# drop on the twist ("Now here's the twist", 59.46); answer = the STATUS TAX stamp (83.78, "status")
mix(HERE, [(0, 12.6, 'intro'), (12.6, 17.8, 'build'), (17.8, 22.33, 'question'), (22.33, 58.8, 'groove'),
           (58.8, 59.46, 'question'), (59.49, 0, 'drop'), (59.46, 82.12, 'law'), (82.12, 97.0, 'end')], key=2, answer=83.78, music_db=-8, duck_db=-2)
