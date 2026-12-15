# Storyboard methods: one voiceover, five ways to show it

Every board film can be told in several ways over the **same** voice, captions and channel look. These five were
built for `films/school-fees/` (59.6 s, a ₹1,00,000 fee split into costs, a turn, the law, a verdict). Open the
version's `film.js` as the worked example; every board is one function (`b1` … `b6`).

All five share the same backbone, so map a new script onto it first:

| beat | job | typical board |
|---|---|---|
| hook | the scene + the big number + the question | light (cream / mint / greyblue / blue) |
| setup "maan lo" | the example's numbers | yellow / mint (light: no dark boards) |
| the working | the hero: the money split step by step, the number left in hand struck and rewritten | cream |
| turn | a person reacts ("Matlab … hi bache?"), a huge "ULTA HAI." style beat, a sub drop in the music | blue / mint |
| the rule | why it is so (law, tax, rule) + one supporting data shape | greyblue / cream |
| verdict | the real answer, the tally note fills, a ring | mint / yellow |

**Light boards only:** the user doesn't want charcoal/dark boards in new films (the school-fees examples still have
them; when copying a dark board, switch it to a light colour and recolour its white/pale text to ink).
**One background:** new films use a single grid background for every board (kit default `bg: 'grid'`), so the board
colours in the tables below no longer show; tell boards apart with pictures, tabs and wipes.

## v0 · RECEIPT (`films/school-fees/v0-receipt`): show the working like a bill
- **Method:** a taped fee receipt; each cost is a line with a red amount; the money left is a huge green number that
  is struck and rewritten (₹45,000 → ₹20,000 → ₹8,000) and the struck ones shrink into a history row.
- **Layout:** document on the left, "who takes the money" cut-outs in a right column, hero number low middle.
- **Best for:** any "where does the money go" or "what's left" sum; the default, closest to the reference.
- **Pieces:** `paper` + rows of `text`, `strike`, `highlight`, `ring`, seat grid (1,500 squares), a 5-year bar chart.

## v1 · FLOW (`v1-flow`): follow the money as a stream
- **Method:** the amount is a thick green ribbon running top → bottom; at each cost a branch peels off sideways into
  a pinned card (photo + −₹ amount), and the stream gets thinner (width ∝ money left), ending as a trickle.
- **Layout:** vertical flow down the middle, cards on the right, running totals on the left.
- **Rule board:** a pipe FEES → MAALIK stopped by a padlock cut-out + BLOCKED stamp; a water tank filling year by year.
- **Verdict:** the stream re-routes into the land photo and a gauge needle swings up.
- **Best for:** money passing through hands (salary → tax → EMI → savings, a product's price → each middleman).

## v2 · COINS (`v2-coins`): a unit chart, 100 coins
- **Method:** the total is 100 code-drawn coins (1 coin = 1 %, here ₹1,000); on each cost exactly that many coins
  arc (`slide`) out of the 10×10 grid into a labelled tray with a photo; a big "HAATH MEIN __ SIKKE" counter drops.
- **Layout:** the grid in the middle, trays in a row below; every wipe tears up from the bottom (`wipe: 'up'`).
- **Turn:** the last coins fall into Papa's cupped hands. **Rule:** gavel + piggy bank "SCHOOL TRUST", coins to the
  owner get a red ✗ and slide back; 5 torn-off calendar pages count up. **Verdict:** a short coin stack vs a tall rising one.
- **Best for:** percentages and shares ("out of every ₹100 …"); very easy to read on a phone.
- **Note:** pre-bake the coin once in `init`; keep 'coin' sound events sparse (one per few coins).

## v3 · CHART (`v3-chart`): a data desk
- **Method:** charts on paper cards: a donut that fills to 100 % in the hook, a typed spec sheet for the setup, a
  **waterfall bar chart** (green total, red floating bars stepping down, small green remainder) for the working,
  a ✓/✗ rule table and an enrolment **line chart** for the rule, a two-line comparison (flat "fees" vs rising
  "land value") for the verdict.
- **Layout:** left → right across the middle; the finished chart `slide`s small into a corner for the turn, where Papa
  looks at the tiny bar through a magnifying-glass cut-out.
- **Best for:** comparisons over time, growth vs flat, anything with several numbers to compare.

## v4 · NOTEBOOK (`v4-notebook`): worked by hand, told through the family
- **Method:** a big ruled school-notebook page with a red margin; the sum is written by hand (Kalam) as a long
  subtraction on the words, a ruler line under each step, the answer boxed in red; small photo stickers in the margin
  name each cost; a calculator and pencil cut-out lie on the page.
- **Layout:** one page fills most of the screen; people (child, Papa, owner) stand at the edges with speech/thought
  bubbles (`bubble`). Setup was a chalk slate (charcoal board + white Kalam, tally marks); now use a light board with ink Kalam.
- **Rule:** a rule-book page with a yellow `highlight` sweep + stamp, a red `cross`, 5 sticky notes for the years.
  **Verdict:** back to the notebook, "Answer:", the wrong answer struck, the real one double-underlined.
- **Best for:** family / everyday-life stories, "Papa ka sawaal" style scripts, warm rather than data-heavy.

## Choosing and making a new set
1. For a new script, pick **2–4 methods** that fit it (receipt and notebook suit any sum; coins suits shares;
   flow suits money passing through hands; chart suits growth and comparisons). The user liked all five.
2. Keep across versions: the voice, `captions.js`, board timings (a board changes on the sentence that starts the
   new beat), the tally note, the source line. Change: the method, the layout, the pictures, the board colours and
   order, the wipe direction, the music key (`key=` in mix.py: 0, 2, −2, 3 …).
3. **No photo twice in one set.** Each version gets its own pictures (check `same_source_as` in the library:
   v2/v3/v4 here accidentally share one Papa photo, and v1/v2 the bungalow; don't repeat that).
4. Build each version with `engine/pe` (see `.claude/skills/paisa-board-video/SKILL.md`); several versions can be
   written in parallel by subagents, but renders run one at a time (the build queues itself).

## Craft rules learned on these films
- A piece every ~1.1 s, landing on its word (use word onsets from `audio/words.json`); no empty stretch > 2.5 s.
- Keep y > 1385 clear (captions at ~1470 and the platform buttons); nothing leaves the frame; no text on a photo.
- Run `pe audit`: the only acceptable hits are tab overlaps during the 0.34 s torn wipes.
- Look at stills of every board at its busiest moment before the full render (`pe stills`).
- People photos: waist-up, facing camera, plain background cut out best (`human` model); buildings never cut out
  well, so use taped prints; small objects use the `isnet` model.
- The first frame is the default thumbnail on some platforms: put the hook's first piece at t ≈ 0–0.3 s.
