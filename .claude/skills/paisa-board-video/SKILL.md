---
name: paisa-board-video
description: Make a Paisa Explain money-explainer short in the house "data board" style (cut-out photos and taped papers on flat boards, big red/green ₹ numbers, torn-paper wipes, vertical 1080x1920, Hinglish voiceover), and make several storyboard versions of the same voiceover (receipt, flow, coins, chart, notebook). Use for any new Paisa Explain / money / finance explainer video, "same voice different storyboard", "make versions of this video", or "make a video like the school fees one".
---

# Paisa Explain board video

Everything lives in this folder (`/home/ajmal/p/claude video`):

| folder | what |
|---|---|
| `style/STYLE-GUIDE.md` | the look (read "House decisions" first) + measured reference sheets |
| `brand/` | Paisa Explain logos (`logo-light.png`, `logo-dark.png`, 5 colour versions in `logos/`) and fonts |
| `engine/` | `kit.js` (the engine, API in `KIT.md`), `STORYBOARD-METHODS.md` (the 5 methods), `pe` (the helper), `tools/`, `templates/` |
| `library/` | 65 reusable real photos (people / objects / places) with credits in `catalog.json`; browse `contact-*.jpg` |
| `films/<film>/` | one voiceover: audio, captions.js, PLAN.md, FACTS.md, `videos/`, one folder per storyboard version |

Worked example: `films/school-fees/` (59.6 s, five versions v0-receipt … v4-notebook; finished MP4s in `videos/`).
The render core is outside this folder: `/home/ajmal/lemo-opuscar/core/render` (its venv `.venv` has Pillow +
onnxruntime; cut-out models in `/home/ajmal/models`; whisper in `~/.venvs/media`). `pe` handles all of it:
`PE="/home/ajmal/p/claude video/engine/pe"`.

## Rules (from the user)
- **Light boards only:** no charcoal/dark board backgrounds (the user dislikes them); cream / mint / blue / greyblue /
  yellow, `dark: false`, dark text.
- **One background for every board:** the kit's default `bg: 'grid'` (warm off-white + faint grid) overrides each
  board's `bg`; don't pass `bg` to setup(). Logo is drawn larger. Old school-fees versions pin `bg: null`.
- Voiceovers are conversational Hinglish with numbers in English (see paisa-script); captions follow the voice.
  English variants live in `films/<slug>-en/`.
- Real photos only, cut out (white sticker edge) or as taped prints. **No 3D/Blender, no code-drawn people.**
  Never recognisable public figures; never photos of real banknotes (draw money in code). Skip photos whose page asks
  to be contacted before commercial use. Reuse `library/` first; **no photo twice in one set of versions**
  (check `same_source_as`).
- The user's voice is used as supplied, never edited or re-timed. Pieces land on their word's onset.
- Same style in every version (chrome, captions, textures, wipes, sound); change the method, layout, pictures, board
  colours/order, wipe direction and music key.
- Render one video at a time (machine has ~2 GB free RAM; `pe build` queues itself, 3 workers). Keep SFX quiet.
- Facts: check every factual claim (FACTS.md); illustrative numbers carry the `EXAMPLE · MAAN LO` source line.
- Render only the captioned version unless asked. Report weak spots honestly (bad cut-outs, foreign-looking photos).

## Steps
1. **Intake.** Get the voiceover (ElevenLabs MP3) and the script text. No script or no topic yet: use the
   **paisa-script** skill first (topic cards → script package in `films/<slug>/script.md`, `script.txt`,
   `FACTS.md`), and ask the user to record `script.txt`. Ask how many versions and which methods (default: 4, the
   methods that fit). The script's spine maps onto the boards: shine = hook, "मान लो" = setup, follow-one-note /
   month-end khata = the working, "उल्टा है।" = turn, the real path = rule, the one line + comment CTA = verdict.
2. **Set up the film:** `$PE new <film>`; put `audio/vo.mp3` and `script.txt`; `$PE transcribe <film>`;
   `$PE cues <film>` then edit `captions.js` (₹ numbers as shown on screen, fix spellings against the script; keep
   onsets). Write FACTS.md (check claims on the web) and PLAN.md (`engine/templates/PLAN.md`): beats with word times,
   the tally note, and a board-by-board table per version.
3. **Per version:** `$PE version <film>/<v>` (or `--from school-fees/<method example>` to start from a worked
   example) and write `film.js` boards on the word onsets from `audio/words.json`.
   - Pictures: `$PE lib <word>` → `$PE use <film>/<v> <library file> <img name>`; new ones:
     `$PE search <film>/<v> <name> "<query>"` (look at `dl/<name>/sheet.jpg`), `$PE pick <film>/<v> <name> <i>`,
     then cut-outs via `cutouts.json` + `$PE cut <film>/<v>` (check `dl/cutouts.jpg`) or `$PE print …` for places.
     Commons rate-limits: run fetches one at a time.
   - Check: `$PE stills <film>/<v> <t> <t> …` and LOOK at `stills/sheet.jpg` (every board at its busiest moment);
     `$PE audit <film>/<v>` (only wipe-moment tab overlaps are acceptable). Fix and repeat.
   - `mix.py`: set the sections to this version's board times; pick a `key`.
   - Several versions can be built in parallel by subagents (brief each with its method, board colours and an
     exclusive list of photo subjects; give them this skill and `engine/STORYBOARD-METHODS.md`).
4. **Build:** `$PE build <film>/<v>` → `films/<film>/videos/<film>_<v>.mp4` (~2–6 min each, queued). Then
   `$PE sheet <mp4>` and look at it; check 1080x1920, duration = DUR, audio present, −14 LUFS in the build log.
5. **Finish:** `$PE credits <film>/<v>` (CREDITS.txt for the description), `$PE promote <film>/<v>
   [img=people/descriptive-name …]` to add new photos to the library, then delete scratch (`dl/`, `stills/`, `out/`).
   Tell the user: the MP4 paths, one line per version on how it explains, and any weak spots.

## Gotchas
- Paths contain a space ("claude video"): always quote them.
- The kit reads `captions.js` from the film folder through the version's link; a missing link = blank page.
- `pe stills` / `pe audit` / `pe build` print page errors (e.g. `xyz is not defined` = a missing import from kit.js).
- Captions sit at y ≈ 1470; keep pieces above y 1385. The first frame is a thumbnail: land the first piece by 0.3 s.
- Cut-outs: `human` model for people (waist-up, plain background works best), `isnet` for objects; buildings as prints.
