# Data-board style: how the reference presents, and what it is made of

From the reference the user supplied (11 min landscape finance explainer, 640x360), studied on 2026-12-13. Every
point is **seen** (contact sheets in `sheets/`) or **measured** (`measure.json`, pop-in counter, colour picks
at 640x360, so hex values are close, not exact). This describes a style. Their photos, people, logo, voice and
script are never reused; every asset below is remade by us.

## House decisions (these override anything below)
Decided with the user after the first films (Dec 2026). Where the measured analysis below suggests otherwise, these win.
- **Brand:** Paisa Explain. Wordmark top left on every board: `brand/logo-light.png` on light boards,
  `brand/logo-dark.png` on charcoal (kit.js draws it). The five colour versions are in `brand/logos/`.
- **Light boards only (user, 2026-12-14):** no charcoal/dark boards; the user finds them unattractive. Every board
  uses a light background (cream, mint, blue, greyblue, yellow) with `dark: false` and dark-on-light text; vary the
  light colours so neighbouring boards differ. (The measured reference below used charcoal; ignore that part.)
- **One background for the whole film (user, 2026-12-14):** every board sits on the same warm off-white sheet with a
  faint square grid (kit.js `CFG.bg = 'grid'`, the default); boards no longer change colour. Variety comes from the
  pictures, tabs, tags and the torn-paper wipes. The logo is drawn larger (108 px tall) at x 64, y 150 (user, 2026-12-15: lower and right of the top-left corner so Instagram's top bar doesn't hide it; `LOGO_X/LOGO_Y` in kit.js).
- **Voiceover language (user, 2026-12-14):** everyday mixed Hinglish, the way people actually talk, not pure Hindi.
  Common English words stay English (government, budget, loss, profit, average, total, pending, next time), and all
  numbers are spoken in English ("twenty-six rupees", "fifty-four lakh"); keep ~130 words for ~55 s.
- **Voice (user, 2026-12-15):** male only, ElevenLabs "Arjun - Indian Hinglish" for Hinglish and English films alike;
  no female voices.
- **English variant:** some films also get an English script read in an Indian-English voice, as a separate film
  folder `films/<slug>-en/` (English captions and on-screen text).
- **Pictures:** real photos only (Wikimedia Commons / Openverse, free licences), cut out with a white sticker edge, or
  taped prints for buildings and places. **No 3D or Blender renders, no code-drawn people.** Reuse `library/` first.
  Never recognisable public figures; never photos of real banknotes (money is drawn in code: coins, envelopes, tags).
- **Fonts:** Poppins Black / ExtraBold (headlines, numbers: Archivo Black has no ₹), IBM Plex Mono Bold (labels),
  Kalam Bold (handwriting). All in `brand/fonts/`.
- **Numbers:** illustrative examples carry the source line `EXAMPLE · MAAN LO · NUMBERS ILLUSTRATIVE`; checked facts go in
  the film's FACTS.md.
- **Captions:** burned in, Poppins ExtraBold 52 px, centred at y ≈ 1470, ₹ numbers coloured, at most two balanced lines.
- **Sound:** synthesized bed ~13 dB under the voice, paper foley on each piece (quiet: fol_db −13), master −14 LUFS.
- **One voiceover, several storyboards:** a script can be told in different ways (receipt, flow, coins, chart, notebook);
  see `engine/STORYBOARD-METHODS.md`.

---

## 1. The idea in one line
A money explainer told on an **evidence board**: real-looking cut-out objects and paper documents are pinned to a
flat board one by one as the voice says them, and a big red or green rupee number lands on every point.

## 2. How they present (the grammar)

1. **One question per chapter.** Each chapter has a numbered label ("01 · THE ₹1 CRORE ILLUSION", "02 · THE
   DOUBLE-TAX WALL" ... "05 · THE REAL DIVIDE"). Chapters are 1.5 to 3 min long. (seen: whole_every6s)
2. **The board builds. The camera doesn't move.** Measured camera speed is 0. A new piece appears **every 1.1 s**
   (median gap; 7.6 per 10 s; p10 0.3 s, p90 2.5 s). The picture is still 78 % of the time. A piece lands on the
   word that names it.
3. **The number is the hero.** Every beat ends on one huge figure: "₹2.13 CRORE", "−₹68 LAKH", "₹1 CRORE+ IN
   TAXES". Red means cost or tax, green means saved or legal, yellow highlight means the answer.
4. **Show the working, like a receipt.** Sums are written line by line on paper (an invoice, a salary slip): base
   price, + 40 % GST, + road tax, and then a red "TOTAL ... ₹37.3L" bar. Old values get struck through and the new
   value written beside them ("₹3,300/MO" struck → "₹7,000").
5. **Two people compared.** Two named cut-out men (one "personal name", one "company name") stand side by side,
   each with a card that fills in. The comparison card is the payoff of the chapter.
6. **The running tally.** A taped note top right holds the open question ("PERSONAL: ₹??? / COMPANY: ₹???"). It
   fills in as each answer lands, and a hand-drawn ring is drawn round the line being answered. It stays on screen
   the whole video, so the viewer always knows the score.
7. **Turn beats.** "WAIT." in big type, "QUICK GUESS" with a ticking clock, "FAIR QUESTION", "MYTH 1", "TRAP 1/2/3"
   with a counter of boxes that get crossed out as each trap is shown.
8. **Re-layout instead of cuts.** When the board fills up, the earlier pieces shrink and slide aside (to the left
   column or a row of cards) and the new piece takes the centre. (seen: sec1 frames 8-11, trap rows in sec3)
9. **Open on a scene, close on a question.** It opens on a street made of stickers (the black SUV, an
   auto-rickshaw, a scooter rider, a traffic light), with a "₹1 CRORE" tag, a red ring round the windscreen and
   "who's inside?" in handwriting. It closes by bringing back the same street, then "A SMARTER QUESTION", the RC
   card with "REGISTERED OWNER: [ ? ]", then a yellow end board with "WATCH NEXT" and a pinned "COMMENT:" prompt.
   (seen: open_12s, end_30s)

## 3. Asset inventory (what is on their boards)

| kind | what they use (seen) | how we make our own |
|---|---|---|
| **Hero object cut-out** | the same black SUV in every chapter, at many sizes, always with a thin white sticker edge and a soft shadow | Blender render of a code-built model (for JCB: a backhoe loader) to a transparent PNG, then a white edge and shadow added in code |
| **People cut-outs** | men from the waist up in a suit, a waistcoat, or a shirt with a lanyard; an older man pointing; a family of four; a chauffeur; a scooter rider | user's own photos (with consent), or a Rocketbox library person rendered in Blender (MIT, ~95 MB, ask first), or no people |
| **Street props** | auto-rickshaw, scooter, traffic light (the red light glows), red sports car | Blender stills or detailed 2D drawings |
| **Location photos** | small taped "photos": a city skyline, a showroom, an office tower | our own renders or the user's photos, framed as a taped print |
| **Documents** | registration certificate (chip, "MH 01 XX 0000", "OWNER: COMPANY NAME" stamped green), showroom invoice, salary slip, sticky notes, a torn-off calendar page "4 OCT" | drawn in code: paper fill, ruled lines, mono type, rubber-stamp text |
| **Objects** | phone showing a reel, POS calculator with "₹1 CR IN HAND", wad of cash, scissors cutting a receipt, magnifier with "?", wall clock, fuel nozzle, spanner and screwdriver, insurance booklet, iced latte | small Blender stills or code drawings, each with the white sticker edge |
| **Data shapes** | brick "WALL 1 / WALL 2" blocks, semicircle gauge (₹50L → ₹1 CR), progress bar (tax-free green, left on books mustard), 5-year bar chart of dashed boxes filling in, India map in mustard with one state in red, flow chips EARN → PAY TAX → SPEND | code (canvas): flat fills, dashed outlines, mono labels |
| **Stamps and tags** | green "₹1 CRORE" price tag, red "REEL MYTHS", "BLOCKED", "REJECTED", "PRE-TAX EXPENSE" outlined stamps at a slight angle, navy label tabs ("QUICK GUESS", "THE REAL DIVIDE") | code: rotated rectangle, ink texture, slight roughness |
| **Hand marks** | red or white rings round a number, arrows, handwritten asides ("a high earner", "who's inside?"), strike-throughs, ticks, red underlines | code: wobbly pencil strokes drawn on over 0.3 to 0.5 s (the dataviz engine already has `ringPath`, `pencilStroke`, `handText`) |
| **Tape and pins** | beige masking tape on top of notes and photos, a red push-pin on the end card | code: translucent strip `#c1b997`, ragged ends |
| **Chrome** | brand tag top left ("D" box + mono name), chapter label top right, tally note under it, a tiny source line bottom left ("SRC: ...") | our own tag and name, never theirs |

## 4. Layout (landscape original, positions as share of the frame)
- Brand tag: top left, x 0.03, y 0.03, about 0.2 wide, tiny.
- Chapter label: top right, mono caps, y 0.03.
- Tally note: top right, x 0.72 to 0.94, y 0.12 to 0.27, tape on top.
- Headline / label tab: top left, y 0.1 to 0.2.
- Working area: the middle 60 %, laid out left to right (object → document → result).
- Source line: bottom left, y 0.97, tiny mono.
- Lots of empty board: measured flat share 0.53. The board is calm, and the busy part is only where the eye
  should go.

**For vertical (1080x1920), our adaptation:** brand tag and chapter label stay at the top; the tally note sits
under them on the right (y 0.08 to 0.15); the working area is stacked top to bottom (object top, document middle,
result number low middle at y 0.6 to 0.7); keep y > 0.82 clear for platform buttons.

## 5. Type (font names are guesses; use free OFL fonts)
| role | look (seen) | free stand-in |
|---|---|---|
| Big numbers and headlines | heavy wide sans, ALL CAPS, tight, red / green / white / black | Archivo Black or Anton |
| Labels and asides | typewriter mono, caps, small, letter-spaced ("MUST EARN, BEFORE TAX · OVER 5 YEARS") | Courier Prime Bold or IBM Plex Mono Bold |
| Handwriting | quick italic marker, red or white | Caveat or Kalam |
| Names under people | heavy sans caps, black, centred ("ROHAN") | same as headlines |

## 6. Colour (picked at 640x360, close not exact)
- Boards, one per chapter: charcoal `#17181d` with a fine woven grid, cream paper `#f2ede6` with grain, pale blue
  `#9cc8ee` with halftone dots, mint `#d1f2e4`, light grey-blue, and a warm yellow `#ffd88d` for the end card.
- Accents: red `#da5148` (numbers) / brick `#ba3636`, green `#127e42`, navy tab `#12365a`, mustard `#b5802b` (map,
  "left on books"), note paper `#f9f4e8`, tape `#c1b997`, ink `#1e1e1e`.
- Measured mood: bright (L* 85), muted (chroma 5.5 overall: colour only in the accents), slightly cool.
- Light: flat. The only depth is a soft drop shadow under every sticker, note and card.

## 7. Motion and timing (seen at 30 fps)
- **Pop-in:** a piece fades in from transparent with a small slide or scale over about 6 frames (0.2 s), then holds
  completely still. (pop_3s, trans_639s: the scooter fades in over ~5 frames)
- **Hand marks** draw on over about 0.3 to 0.5 s; strike-throughs are a single quick stroke.
- **Counters:** some numbers type or count in letter by letter ("₹1 C" → "₹1 CRORE").
- **Only one thing moves at a time.** Small loops are rare: the clock's second hand, the traffic light's glow.
- **Chapter change: a torn-paper wipe.** The new board slides in from the right with a ragged torn edge, about 8 to
  10 frames (0.3 s), and the first pieces of the new chapter then fade in. (trans_60s, trans_639s) The board colour
  changes at the same moment.

## 8. Sound (measured only; nobody listened)
- Loud, steady master: -14.2 LUFS, almost no silence (0.3 %).
- A music bed runs under the voice the whole time: even the quietest 5 % of the film is at -32 dBFS, mostly bass
  (40 to 200 Hz), so roughly 13 to 19 dB under the voice. (guess from levels)
- About 6 short sound onsets per 10 s, which fits a soft pop or tick on each pop-in. (guess)
- Voice speed and pauses not measured (no speech model installed).

## 9. Script shape
Hook question on a scene → the shocking number → chapters, each one question → working shown on paper →
comparison of two people → "WAIT." turn (the catch) → traps / myths counted 1-2-3 → the real rule in one line → back
to the opening scene with a smarter question → comment prompt and a next video.
For a 45 s short, keep: hook scene, 3 or 4 boards, one turn beat, one tally note, the closing question.

## 10. The five things to get right first
1. Cut-out stickers with a white edge and soft shadow, plus taped paper documents, on a textured flat board.
2. One huge red or green rupee number per beat, with a small mono label above or below it.
3. A still camera; a new piece about every 1.1 s, landing on its word; only one thing moves at a time.
4. A board colour per chapter, changed with a 0.3 s torn-paper wipe.
5. Persistent chrome: our tag, a chapter label, and the taped tally note that fills in, plus hand-drawn rings and
   strike-throughs on the key number.

## 11. What we cannot take from it
Their photos (the SUV, the people, the skyline), their brand tag and logo, their voice and their script. We make our
own cut-outs (Blender renders or the user's photos), our own tag, our own words. Photo-real people are the hardest
part to match from code; the user's own photos are the closest honest route.
