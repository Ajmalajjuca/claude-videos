import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'engine', 'tools'))
from mixfilm import mix
# sections matched to v0-receipt's boards: hook 0-4.52, belief 4.52-9.96, khaata + ₹100 bars 9.96-29.56,
# "toh moti kamaai?" wait 29.56-31.2, sub drop on "Ulta hai." 31.2, turn + SC order + Gurugram 32.12-55.48 (law),
# advice + verdict + loop 55.48-66.1. answer = "bharwane se" (61.32).
mix(HERE, [(0, 4.52, 'intro'), (4.52, 9.96, 'build'), (9.96, 29.56, 'groove'), (29.56, 31.2, 'question'), (31.2, 0, 'drop'),
           (32.12, 55.48, 'law'), (55.48, 66.1, 'end')], key=-2, answer=61.4)
