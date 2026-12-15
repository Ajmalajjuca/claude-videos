# Paisa Explain: board-style money explainers

Vertical (1080x1920) Hinglish shorts in the house "data board" style: real cut-out photos and taped papers pinned
to flat boards, a big red/green ₹ number on every point, hand-drawn rings and strikes, torn-paper wipes, the
Paisa Explain wordmark and a running tally note. One voiceover can be told as several storyboards.

```
writing/    step 1: SCRIPT-PROMPT.md (topic hunt + Hindi script engine) · topics-used.md (no repeats)
style/      the look: STYLE-GUIDE.md (read "House decisions" first), profile + measurements
brand/      logo-light.png / logo-dark.png (used on the boards), logos/ (5 colour versions), fonts/
engine/     kit.js (the engine) · KIT.md (its API) · STORYBOARD-METHODS.md (5 ways to tell a script)
            pe (one helper for every step) · tools/ · templates/
library/    catalog.json: the reusable real photos (people / objects / places) with source + licence (photos not committed)
films/      one folder per voiceover (text files only); school-fees/ = 5 storyboard versions, the rest = receipt
            versions in Hinglish + English (<slug>-en)
.claude/skills/paisa-script/SKILL.md        Claude's recipe for step 1 (topic + script)
.claude/skills/paisa-board-video/SKILL.md   Claude's recipe for steps 2-4 (voice -> finished videos)
```

## The flow
1. **Topic + script:** ask "naya topic dhundo" (or "tum chuno, 60 sec"). You get 8 topic cards, pick one, and
   receive the script package, saved in `films/<slug>/` (script.md, script.txt, FACTS.md).
2. **Voice:** record `script.txt` in ElevenLabs and save it as `films/<slug>/audio/vo.mp3`.
3. **Videos:** "make 4 versions": captions, storyboards, photos and renders, in `films/<slug>/videos/`.

## Make a new video by hand (short version)
```sh
PE="$PWD/engine/pe"                       # from the repo root
$PE new gold-loan                         # then put audio/vo.mp3 + script.txt in films/gold-loan/
$PE transcribe gold-loan && $PE cues gold-loan        # edit captions.js (₹ numbers, spellings)
$PE version gold-loan/v1-receipt --from school-fees/v0-receipt
$PE lib teacher                           # reuse library photos:  $PE use gold-loan/v1-receipt people/man-in-suit.png owner
$PE stills gold-loan/v1-receipt 1 8 20 40 && $PE audit gold-loan/v1-receipt
$PE build gold-loan/v1-receipt            # -> films/gold-loan/videos/gold-loan_v1-receipt.mp4
$PE credits gold-loan/v1-receipt && $PE promote gold-loan/v1-receipt
```
Or just ask Claude: "make a Paisa Explain video on <topic>, 4 storyboard versions" (it uses the skill).

## What this repo contains (and what it doesn't)
This repo is the **code and the method**: the engine, the helper, the templates, the docs, the Claude skills, the
script prompt and every film's text files (film.js boards, captions.js, PLAN.md, FACTS.md, mix.py, scripts) as
worked examples. Media is **not** committed (see `.gitignore`):

- **Voiceovers** (`films/*/audio/*.mp3`): record your own `script.txt` (we use ElevenLabs) and save it as
  `films/<film>/audio/vo.mp3`. `audio/words.json` holds the word timings of our take; yours will differ, so run
  `pe transcribe <film>` and re-time the boards.
- **Photos** (`library/**/*.png`, `films/*/*/img/`): `library/catalog.json` lists every photo with its source page,
  author and licence (Wikimedia Commons / Flickr, CC0 / CC BY / CC BY-SA). Fetch your own with `pe search` / `pe pick`
  / `pe cut`, and credit them (`pe credits` writes CREDITS.txt).
- **Finished videos** (`films/*/videos/`) and render scratch (`dl/`, `stills/`, `out/`).

So a film folder from this repo will not render as-is: add a voiceover and its pictures first.

## Setup
You need, outside this repo:

| what | default path | override |
|---|---|---|
| Lemo-Opuscar render core (`core/render`: still/video/events/mux) + its Python venv (Pillow, numpy, onnxruntime) | `~/lemo-opuscar` | `LIB=...` |
| cut-out models (`isnet` for objects, `human` for people, .onnx) | `~/models` | `MODELS=...` |
| whisper (for `pe transcribe`) in a Python venv | `~/.venvs/media/bin/python` | `WHISPER_PY=...` |
| ffmpeg 7+, node 18+, Chrome or Brave (headless rendering) | on PATH | |

Renders are memory-hungry: `WORKERS=2 pe build ...` on a machine with little free RAM.

## Brand, fonts, licences
- `brand/` holds the **Paisa Explain** logos. They are this channel's brand: use them to learn and test, but put
  your own logo in `brand/logo-light.png` / `brand/logo-dark.png` before you publish videos.
- `brand/fonts/` are Google Fonts under the SIL Open Font License 1.1 (licence texts beside them: `OFL-*.txt`).
- Photos keep their own licences (see `library/catalog.json`); credit them in every video description.
