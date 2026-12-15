# kit.js reference (the Paisa Explain board engine)

`engine/kit.js` is linked into every version folder as `./kit.js`. It draws the boards, chrome (logo, chapter
label, tally note, source line), captions and torn wipes; a version's `film.js` only supplies boards and pictures.
Rendering uses the Lemo-Opuscar render core at `/home/ajmal/lemo-opuscar/core/render` (still.mjs, video.mjs,
events.mjs, mux.sh); `engine/pe` calls it for you. Canvas: 1080x1920, 30 fps.

## A version folder
```
films/<film>/
  audio/vo.mp3 · vo48.wav · words.json · lines.json     the voice (never edited or re-timed)
  captions.js       DUR, CUES [[text, onset]], LINE_ENDS: shared by every version (kit imports it)
  PLAN.md · FACTS.md · script.txt
  videos/           finished MP4s (+ .srt)
  <version>/
    film.js         init() loads pictures; setup({ boards }) ; boards b1..bN
    mix.py          music sections matched to this version's boards (engine/tools/mixfilm.py)
    index.html      the page the renderer opens (from engine/templates)
    img/            pictures: links into library/ or new cut-outs; CREDITS.txt via `pe credits`
    kit.js, brand/, fonts/, captions.js       links (made by `pe version`)
    dl/ stills/ out/    scratch (downloads, check stills, render temp): safe to delete after the build
```

## setup({ boards, tally, source, bg })
- `bg`: one background for every board; default `'grid'` (warm off-white + faint square grid; forces `dark: false`).
  Pass `bg: null` to use each board's own `bg` (only the old school-fees versions do).
- `boards: [{ t, bg, label, dark, draw, wipe, noTally }]`: `t` = start (s); `bg` = cream | charcoal | blue | mint |
  greyblue | yellow; `dark: true` for charcoal (white captions, dark logo); `wipe: 'up'` tears from the bottom.
- `tally: { rows: [{ k: 'FEES:', v: [[t, text, colour], ...] }], ring: { t, row } }`: the taped note top right. **Always set it for a new film**: the default is the school-fees one (FEES / MAALIK KO).
- `source`: the tiny line at the bottom (default `EXAMPLE · MAAN LO · NUMBERS ILLUSTRATIVE`).

## Pictures (in init, after `await kitInit()`)
- `ST.x = bakeSticker(img, width, { edge, shadow })`: cut-out with white edge + shadow.
- `ST.x = bakePrint(img, w, h, { border, fx, fy })`: rectangular photo print (fx/fy = crop centre 0..1).
- `loadImg('img/name.png')`.

## Drawing (all take the frame time `t`; `a` = the word onset a piece lands on)
| call | what |
|---|---|
| `pop(g, t, a, x, y, q => …, { thump, rot, from, dy })` | fade+rise in over 0.22 s (`thump`: a stamp landing) |
| `slide(g, t, a, d, x0, y0, x1, y1, (q, u) => …, { s0, s1, sfx })` | move / re-layout between two places |
| `sticker(g, t, a, 'name', x, y)` · `print(g, t, a, 'name', x, y, { rot })` | pop a cut-out / taped print |
| `drawSticker(q, 'name', s)` · `drawPrint(q, 'name')` | draw one inside your own pop/slide |
| `text(g, s, x, y, { f: HEAD/XB/MONO/HAND, size, c, align, track })` · `measure(g, s, f, size)` | type |
| `typed(g, t, a, s, x, y, o, cps)` · `counter(g, t, a, d, v0, v1, x, y, { pre, suf, step })` | type-on, count-up |
| `hand(g, t, a, s, x, y, { size, c, d })` | handwriting revealed left → right |
| `ring` · `strike` · `tick` · `cross` · `arrow(… { dash, bend })` · `line(g, t, a, pts)` · `highlight(g, x, y, w, h, u)` | hand marks |
| `paper(q, w, h, { fill, ruled, margin, tapeOn })` · `tape` · `pin` | documents |
| `priceTag(q, s, { size, fill, sub })` · `navyTab(q, s, { fill, c })` · `stamp(q, s, { c, rot })` · `bubble(q, w, h, tx, ty)` | tags, tabs, stamps, speech bubbles |
| `reg(t, type, o)` | add a sound event yourself (pop stamp type write pen strike fill bar rise rip coin tick slide) |

Colours: `C.red` (cost), `C.green` (money kept / legal), `C.yellow` highlight (the answer), `C.navy` tabs,
`C.mustard`, `C.ink`, `C.inkSoft`, `C.note`, `C.white`, `C.grey`. Easing: `eo`, `eio`, `back`, `kk(t, a, d)` (0→1).
