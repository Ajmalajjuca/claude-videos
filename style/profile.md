# data-board-style: style profile

Studied from: one long-form landscape finance explainer the user supplied (Indian car tax, 11 min, 640x360), measured
as three 150 s sections (7.5 min) on 2026-12-13 with `study.py` plus a pop-in counter. A brand tag "THE DATA
BEHIND" is seen top left. In the style of that explainer; not affiliated with or endorsed by its makers. This
profile describes a style only: no frames, cut-out photos, logo, people, voice or script are copied.

## The look in one paragraph
A flat 2D "evidence board" about money. Photo cut-outs (a black SUV, people in suits, a family, a showroom photo)
with a thin white sticker edge and a soft drop shadow sit on a textured board, next to paper props: an RC card, a
showroom invoice, sticky notes held by tape, a phone, a calculator, a clock. Huge bold rupee numbers in red, green or
white carry the story ("₹2.13 CRORE", "−₹68 LAKH"). The board colour changes per chapter: charcoal with a fine grid
weave, cream paper, pale blue with halftone dots, mint. The eye goes to the newest number. (seen: every3s sheets,
fullres_pair)

## Shots and camera
- Framing: one board fills the frame, a wide flat "desk" view; elements laid out left to right, the headline top
  left, the tally note top right. (seen: all sheets)
- Moves: measured median speed 0.0 w/s, peak 0.16 w/s, shake 0.0002 w: the camera is still; the board changes, not
  the view. Occasional slow re-layout (pieces shrink and slide aside to make room). (measured; seen sec1 frames 8-11)
- Lens: flat, no depth of field in the picture itself (the 1.74x sharpness figure comes from text in the centre
  against empty board, not from blur). (seen)

## Pacing and cut rhythm
- Board swaps (what study.py counts as shots): median 22.8 s, p10 7.9 s, p90 58 s, 0.27 per 10 s. (measured)
- The real pace is the build: **7.6 board events per 10 s, median gap 1.1 s (p10 0.3 s, p90 2.5 s); the picture is
  still 78 % of the time** (measured, pop-in counter at 10 fps). Every spoken number or noun lands as a new piece.
- Seen at 30 fps: a piece fades in over about 6 frames (0.2 s) with a small slide, then holds. Board swaps are a
  torn-paper wipe from the right, 8 to 10 frames (0.3 s), with the new board colour behind the torn edge
  (trans_60s, trans_639s).

## Colour and light
- Measured palette: off-white `#eeece8` 61 %, charcoal `#1b1d22` 25 %, pale blue `#a4caeb` 9 %, grey `#74796f` 4 %,
  red `#da5148` 1 %, mustard `#b5802b`. L* 85, contrast 19.5, chroma 5.5 (very muted overall), slightly cool.
- Seen: accent red (cost, tax, minus), accent green (saved, legal, plus), navy label tabs, mustard map. Flat even
  light; the only "light" is the drop shadow under every sticker and note.

## Models, materials and character design
- Seen: real-photo cut-outs (people from the waist up, the same black SUV again and again as the hero object);
  paper textures (cream note paper, invoice with ruled lines, registration card with a chip), masking tape strips,
  red brick "wall" blocks, a hand-drawn white or red circle around a number, hand-drawn arrows, a gauge, a map.
- Text styles: (1) heavy condensed sans in caps for numbers and headlines; (2) typewriter mono caps for small labels
  ("MUST EARN, BEFORE TAX · OVER 5 YEARS"); (3) a handwritten italic for asides ("a high earner").

## Motion and acting
- Measured motion energy 0.0001 (almost none). Pieces pop in and stay; one clock second hand ticks; a number may
  count up; strike-through lines draw on; circles draw on. People never move.

## Text and captions
- No spoken-word subtitles. The "captions" measured (71 % of frames, y 0.30, letter height 2.5 %) are the
  headlines and labels. A persistent chrome: brand tag top left, chapter label "01 · THE ₹1 CRORE ILLUSION" top
  right in mono, a taped tally note under it (e.g. "PERSONAL: ₹2.13 CR / COMPANY: ₹???") that fills in as the
  story answers it. A tiny source line along the bottom edge. (seen)

## Sound and voice
- Measured: -14.2 LUFS, almost no silence (0.3 %). The quietest 5 % is still -32 dBFS, mostly 40-200 Hz: a
  continuous bass-heavy music bed about 13-19 dB under the voice (guess). About 6 onsets per 10 s (guess: a pop or
  tick per piece). Words per second and pauses not measured (no speech model). Not heard by a person.

## Story and script shape
- Seen: chapters with numbered titles; each chapter asks a money question, shows the hidden number piece by piece,
  and fills the tally. Two named characters compared side by side (one way vs the other way). A "WAIT." beat that
  turns the argument, and a closing verdict card.

## What makes it recognisably this style (get these 5 right first)
1. Photo-like cut-out stickers with a white edge and drop shadow on a textured board, plus taped paper notes.
2. Huge bold rupee numbers in red / green, with mono caps labels under them.
3. A still camera; the board builds one piece about every 1.1 s, in sync with the voice.
4. Board colour per chapter (charcoal, cream, pale blue, mint), with chrome: tag, chapter label, tally note.
5. Hand-drawn circles, arrows and strike-throughs on the key number.

## What cannot be reproduced from code, and why
- Their real photos (people, the SUV) are theirs and are never used. Our cut-outs have to be our own: Blender
  renders of code-built objects (a backhoe, a diesel can, cash, a calendar), or the user's own photos. A
  code-built backhoe will read as a good model, not as a photograph.
- Their brand tag and logo are not reproduced; we use our own tag.

## Route
Route 5-like 2D board, built on the user's own `money-film/dataviz` engine (Lemo-Opuscar canvas, vertical,
voice-timed events), not on a library recipe. match.py ranked toonshorts-collage first with LOW confidence (score
2.58; kind mismatch: realistic cut-outs). Reason: the frame is flat paper and text; only the cut-outs are
photographic, and those can be pre-rendered stills.

## Corrections to the measured numbers
- Shot length: the 22.8 s median counts board swaps in a long-form film. For a 45 s vertical short the build uses
  board swaps every 6 to 12 s (never longer than the reference) and keeps the measured event pace (1.1 s gap).
- Captions: present set to false (no subtitles); the bands are headlines.
- Soft share 0.33: the "soft" changes are short fades between boards, not whips.
- Vertical 1080x1920 instead of the reference's 16:9 (the user's choice); the layout is restacked top to bottom.

## Not measured
Caption words per card (no tesseract), voice speed and pauses (no faster-whisper), music and effects (nobody
listened), slow dissolves over 1.5 s.
