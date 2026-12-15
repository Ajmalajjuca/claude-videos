# School fees film: plan (data-board style, vertical)

Voice: user's ElevenLabs file, 58.6 s, Hinglish (audio/vo.mp3). Timings: audio/words.json (whisper small).
Format: 1080x1920, 30 fps. Style: styles/data-board-style/STYLE-GUIDE.md. Build base: money-film/dataviz engine
(Lemo-Opuscar canvas renderer). Target pace: a new piece about every 1.1 s, still camera, torn-paper wipes.

Chrome on every board: our tag top left (name to choose), chapter label top right in mono, the taped tally note
under it: `FEES: ₹1,00,000` / `MAALIK KO: ₹???`, which fills in at the end. Source line at the bottom:
`EXAMPLE · MAAN LO`.

| # | time | board | what lands (on the word) |
|---|---|---|---|
| 1 | 0.0-7.6 | cream paper | **Hook.** School building cut-out (0.3 "school") · a child with a school bag (1.5 "bacche") · green tag `₹1,00,000 / SAAL` (2.8 "₹1,00,000") · mono `FEES` · (4.7 "lekin") owner cut-out · house sticker with a red ring and handwritten `ghar?` (6.0 "ghar") |
| 2 | 7.6-15.8 | charcoal grid | **01 · MAAN LO.** Navy tab `MAAN LO` · taped city print `TIER-2 SHEHAR` · huge white `₹20 CRORE` (10.0) · seat grid `1,500 SEATS` filling (12.0) · green stamp `CBSE` (13.5) |
| 3 | 15.8-37.4 | cream paper | **02 · EK BACCHE KI FEES.** A fee receipt `FEE RECEIPT ₹1,00,000` (16.0) · line `TEACHERS + STAFF SALARY −₹55,000` with 2 teacher cut-outs (19.5) · big `AB HAATH MEIN ₹45,000` (22.5) · line `BUS · BIJLI · LABS · MAINTENANCE −₹25,000` with four small stickers (bus, bulb, flask, spanner) popping on each word (24.8-27.5) · `₹45,000` struck → `₹20,000` (29.3) · line `BUILDING LOAN EMI −₹12,000` with a bank paper (31.5-34) · struck → yellow-highlighted `SIRF ₹8,000` with a red ring (35.5). The first lines shrink up as new ones land (re-layout, no cut) |
| 4 | 37.4-43.0 | pale blue dots | **Turn.** Papa cut-out (37.6) · handwritten note `"Matlab ₹8,000 hi bache?"` (39.0) · `WAIT.` style beat: huge `ULTA HAI.` (41.6) |
| 5 | 43.0-53.5 | charcoal grid | **03 · KANOON.** A trust deed paper `TRUST DEED · NON-PROFIT` (43.4) · stamp `NON-PROFIT` (45.5) · arrow `PROFIT → MAALIK` with a red cross and `BLOCKED` stamp (47.0) · seat grid with only part filled: `800-1,000 BACCHE` (49.0) · five dashed year boxes `Y1 … Y5` filling one by one: `~5 SAAL` (51.5) |
| 6 | 53.5-58.6 | mint | **Verdict.** Green tag `FEES` struck through (54.4) · campus-on-land cut-out with a plot outline (55.8 "zameen") · green rising arrow `ZAMEEN KI KEEMAT ↑` (57.0) · the tally note fills: `MAALIK KO: ZAMEEN` with a ring (57.8) |

Pace check: about 40 pieces in 58.6 s = 6.8 per 10 s (reference 7.6); a gap of 1.1 to 1.5 s on average.

Assets (all our own):
- Cut-outs rendered in Blender (code-built, transparent PNG, white sticker edge + shadow added in code): school
  building, school bus, campus-on-land plot, house. Small stickers drawn in code: child's bag, bulb, flask,
  spanner, bank paper, fee receipt, trust deed, stamps, tape, rings.
- People (owner, two teachers, a child, Papa): source to decide (see the questions).

Sound: synthesized bass-light music bed about 15 dB under the voice, a soft pop on each piece, a paper rip on each
torn wipe, a pen scratch on each ring and strike (real recorded sounds via the real-sfx skill if you prefer).
Master -14 LUFS (the reference). Voice is used as supplied.

Deliverables: out/school-fees.mp4 (1080x1920), captions.srt, a 2 fps contact sheet, and the check report.
