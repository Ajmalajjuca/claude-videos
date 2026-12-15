"""Shared mix for every board film: the channel's synthesized bed + paper foley, re-timed to each version's boards, under the film's voice (<film>/audio/vo48.wav).
A variant's mix.py:  from mixfilm import mix; mix(HERE, sections=[(t0, t1, kind), ...], key=0)
kinds: intro (pad + bells, no beat) · build (pad + light groove) · groove (full groove) · question (thin, waiting)
       · drop (one sub hit at t0) · end (bright pad + bells + groove, vibes on the answer at t1 - 1.8)
key shifts every note by semitones, so variants can sit in a slightly different key and still sound like the channel."""
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *

def mix(here, sections, key=0, bpm=92, answer=57.8, music_db=-13, duck_db=-5):
    # music_db: music level vs the voice (RMS); -8 dB = music at about 40% of the voice (user, 2026-12-15)
    EVJ = json.load(open(os.path.join(here, 'events.json'))); EV, DUR = EVJ['ev'], EVJ['dur']
    B = 60 / bpm; BAR = 4 * B
    mus, fol = Bus(DUR), Bus(DUR)
    CH = {'Am': [57, 60, 64], 'F': [53, 57, 60], 'C': [55, 60, 64], 'G': [55, 59, 62], 'Dm': [50, 53, 57], 'E': [52, 56, 59]}
    ROOT = {'Am': 45, 'F': 41, 'C': 48, 'G': 43, 'Dm': 38, 'E': 40}
    m = lambda n: mtof(n + key)
    def chords(t0, t1, prog, g=1.0, cut=1200, bass=True):
        t, k = t0, 0
        while t < t1 - .05:
            c = prog[k % len(prog)]; d = min(BAR, t1 - t)
            mus.put(pad([n + key for n in CH[c]], d + .5, 1.0, cut), t, .5 * g)
            if bass:
                for j in range(4):
                    if t + j * B < t1 - .05: mus.put(pluckbass(m(ROOT[c]), .45), t + j * B, .45 * g)
            t += BAR; k += 1
    def groove(t0, t1, kick_g=1.0, shk=1.0):
        k = int(np.ceil(t0 / (B / 2)))
        while k * B / 2 < t1 - .01:
            t = k * B / 2
            if k % 4 == 0: mus.put(kick(), t, .8 * kick_g)
            if k % 4 == 2 and kick_g: mus.put(clap(.5), t, .25 * kick_g, pan=.1)
            mus.put(shaker(), t, (.3 if k % 2 else .18) * shk, pan=.3)
            k += 1
    def bells(t0, t1, notes, g=.25):
        t, i = t0, 0
        while t < t1 - .1: mus.put(kalimba(m(notes[i % len(notes)]), 1.0), t, g, pan=-.25); t += B; i += 1
    for t0, t1, kind in sections:
        if kind == 'intro': chords(t0, t1, ['Am', 'F'], .8, 900, bass=False); bells(t0 + .5, t1 - .2, [69, 72, 76, 72], .18)
        elif kind == 'build': chords(t0, t1, ['Am', 'F', 'C', 'G'], .8, 1100); groove(t0, t1, .6, .8)
        elif kind == 'groove': chords(t0, t1, ['Am', 'F', 'C', 'G'], .85, 1300); groove(t0, t1, .9, 1.0)
        elif kind == 'law': chords(t0, t1, ['Dm', 'Am', 'E', 'Am'], .85, 1200); groove(t0, t1, .9, 1.0)
        elif kind == 'question': chords(t0, t1, ['Dm', 'E'], .7, 900, bass=False)
        elif kind == 'drop': mus.put(sub(m(33), 1.6), t0, .6)
        elif kind == 'end':
            chords(t0, t1, ['F', 'G', 'C', 'C'], .9, 1700); groove(t0, t1 - 1.2, .9, 1.0); bells(t0 + .1, t1 - 1.4, [72, 76, 79, 76], .16)
    mus.put(vibes(m(72), 2.0), answer, .35); mus.put(vibes(m(76), 2.0), answer, .25)
    for e in EV:
        t, ty = e['t'], e['type']
        if ty == 'pop': fol.put(tap_paper(.8), t, .55, pan=.1); fol.put(soft_tap(.5, 1.2), t, .3)
        elif ty == 'stamp': fol.put(thud(.9, 70), t, .5); fol.put(tap_paper(1.2, .8), t, .45)
        elif ty == 'type':
            for i in range(max(1, int(e.get('d', .3) * 26))): fol.put(key_click(.8, 1 + .1 * (i % 3)), t + i / 26, .35)
        elif ty == 'tick':
            n = max(3, int(e.get('d', .5) * 18))
            for i in range(n): fol.put(key_click(.5, 1.3), t + e.get('d', .5) * i / n, .22)
        elif ty == 'write': fol.put(scratch(e.get('d', .3), 11, .55), t, .45, pan=-.1)
        elif ty == 'pen': fol.put(scratch(e.get('d', .3), 7, .5, 1200, 5000), t, .45)
        elif ty == 'strike': fol.put(scratch(.2, 30, .9, 1500, 7000), t, .55)
        elif ty == 'fill':
            d = e.get('d', .3); n = 34
            for i in range(n): fol.put(key_click(.6, 1.4), t + d * (i / n) ** .8, .25)
            fol.put(whoosh(d, .5, 300, 4000), t, .18)
        elif ty == 'bar': mus.put(marimba(m([57, 60, 64, 67, 69][e.get('i', 0) % 5]), .6), t, .25)
        elif ty == 'coin': fol.put(blip(2600 + 300 * (e.get('i', 0) % 3), .07, .5, 1.1), t, .22); fol.put(wood(.5, 2.2), t, .25)
        elif ty == 'slide': fol.put(whoosh(e.get('d', .35), .6, 500, 3000), t, .2)
        elif ty == 'rise':
            for i, n in enumerate([60, 64, 67, 72]): mus.put(glock(m(n), 1.0), t + i * .18, .1)
        elif ty == 'rip': fol.put(lp(snap_paper(.9), 6000), t, .22); fol.put(whoosh(.35, 1.0, 400, 3500), t - .05, .3)
    finish(mus, fol, load_voice(os.path.join(here, '..', 'audio', 'vo48.wav')), os.path.join(here, 'out', 'mix.wav'), music_db=music_db, fol_db=-13, duck_db=duck_db)
