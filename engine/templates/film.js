// <FILM> · version <NAME>: <one line: the explaining method>.
// Every time below is a word onset from ../audio/words.json (a piece lands on the word that names it, ~1 per 1.1 s).
// Worked examples of each method: films/school-fees/v0-receipt … v4-notebook (see engine/STORYBOARD-METHODS.md).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg,
  pop, slide, sticker, print, text, measure, typed, counter, hand, strokeOn, line, ring, strike, tick, cross, arrow,
  paper, priceTag, navyTab, stamp, highlight, bubble, pin } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // pictures: img/<name>.png (link library pictures with `engine/pe use`, new ones via pe search/pick/cut)
  const names = [];   // e.g. ['owner', 'school_photo']
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  // ST.owner = bakeSticker(I.owner, 240);            // cut-out: width in px; white edge + shadow baked in
  // ST.school = bakePrint(I.school_photo, 620, 410); // taped print: w x h, cover-cropped
}

// ===== BOARD 1 · hook =====
function b1(g, t) {
  pop(g, t, .6, 540, 700, q => priceTag(q, '₹1,00,000', { size: 70, sub: 'HAR SAAL' }), { thump: true, rot: -.04 });
  hand(g, t, 1.4, 'kya sach mein?', 300, 900, { size: 56 });
}
// ===== BOARD 2 · the working =====
function b2(g, t) {
  pop(g, t, 3.0, 40, 300, q => navyTab(q, 'MAAN LO'));
}

setup({
  boards: [
    { t: 0, bg: 'cream', label: 'TOPIC KA HISAAB', dark: false, draw: b1 },
    { t: 2.8, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2 },   // wipe: 'up' for a bottom-up tear
  ],
  // tally: { rows: [{ k: 'FEES:', v: [[0, '₹???', C.inkSoft], [2.6, '₹1,00,000', C.green]] }, ...], ring: { t: 57.9, row: 1 } },
  // source: 'EXAMPLE · MAAN LO · NUMBERS ILLUSTRATIVE',
});
