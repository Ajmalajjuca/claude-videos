// Kites (patang), version 0 "RECEIPT". One ₹10 kite is followed down the chain: retail → wholesale → input costs →
// the woman who made it (10–14 paise) → the season gap → the twist: the money is in stock, shop and timing.
// Real photos (Unsplash, see CREDITS.txt): the patang and the manja spools are cut out; the rooftop, the Surat shop wall
// and the kite pile are taped prints. Every time comes from T in ../captions.js, so the -en film reuses this file.
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg, shadowed,
  pop, sticker, print, text, measure, counter, hand, strokeOn, ring, strike, tick, cross, arrow, paper, priceTag, navyTab, stamp, highlight } from './kit.js';
import { T, LANG } from './captions.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';
const L = (hi, en) => (LANG === 'en' ? en : hi);

export async function init() {
  await kitInit();
  const names = ['patang', 'spools', 'festival_photo', 'shop_photo', 'pile_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.patangBig = bakeSticker(I.patang, 380); ST.patang = bakeSticker(I.patang, 230); ST.patangS = bakeSticker(I.patang, 170);
  ST.spools = bakeSticker(I.spools, 460);
  ST.fest = bakePrint(I.festival_photo, 640, 427, { fx: .45, fy: .4 });
  ST.shop = bakePrint(I.shop_photo, 660, 440);
  ST.pile = bakePrint(I.pile_photo, 430, 287);
}

function calPage(q, top, big, w = 250) {
  paper(q, w, w, { ruled: false, seed: 4, tapeW: 90 });
  q.fillStyle = C.red; q.fillRect(-w / 2, -w / 2, w, 62);
  text(q, top, 0, -w / 2 + 43, { f: MONO, size: 26, c: '#fff', align: 'center', track: 3 });
  text(q, big, 0, w * .2, { size: w * .44, c: C.ink, align: 'center' });
}

// ================= 1 · hook: a ₹10 kite, 14 paise for the maker =================
function b1(g, t) {
  sticker(g, t, T.hook, 'patangBig', 540, 700, { rot: -.06 });
  pop(g, t, T.hook + .4, 830, 470, q => priceTag(q, '₹10', { size: 80, fill: C.green }), { thump: true, rot: .06 });
  hand(g, t, T.maker, L('banaane waali ko?', 'and the maker?'), 120, 1080, { size: 54, c: C.ink, d: .5 });
  pop(g, t, T.p14, 760, 1210, q => stamp(q, L('14 PAISE', '14 PAISE'), { size: 74, c: C.red, rot: -.08 }), { thump: true });
}

// ================= 2 · Uttarayan: all of Gujarat on the roof =================
function b2(g, t) {
  print(g, t, T.uttarayan, 'fest', 540, 610, { rot: -.02 });
  pop(g, t, T.jan14, 230, 1050, q => calPage(q, 'JAN 2027', '14'), { rot: -.05 });
  hand(g, t, T.gujarat, L('poora Gujarat chhat par', 'all of Gujarat on the roof'), 400, 960, { size: 46, c: C.ink, d: .6 });
  pop(g, t, T.hands, 400, 1060, q => navyTab(q, L('KAI HAATHON SE', 'THROUGH MANY HANDS')));
  pop(g, t, T.money, 690, 1240, q => priceTag(q, L('PAISA KAHAN RUKTA?', 'WHERE DOES IT STOP?'), { size: 40, fill: C.red }), { rot: .03 });
}

// ================= 3 · the big number =================
function b3(g, t) {
  pop(g, t, T.big - .1, 40, 330, q => navyTab(q, L('PEHLE BADA NUMBER', 'FIRST, THE BIG NUMBER')));
  print(g, t, T.industry, 'shop', 540, 650, { rot: .02 });
  pop(g, t, T.industry + .3, 760, 900, q => text(q, 'SURAT, GUJARAT', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 2 }));
  pop(g, t, T.c600, 540, 1070, q => text(q, t < T.c650 ? '₹600' : '₹600–650 CR', 0, 0, { size: 104, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, T.c650 + .5, 540, 1140, q => text(q, L('GUJARAT KI PATANG INDUSTRY · ANUMAAN', 'GUJARAT KITE INDUSTRY · ESTIMATE'), 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 2 }));
  pop(g, t, T.lakh, 540, 1270, q => navyTab(q, L('1 LAKH+ LOG JUDE', '1 LAKH+ PEOPLE'), { fill: C.yellow, c: C.ink }));
}

// ================= 4 · follow one kite: the bazaar price =================
function b4(g, t) {
  pop(g, t, T.follow, 40, 330, q => navyTab(q, L('EK PATANG FOLLOW KARO', 'FOLLOW ONE KITE')));
  sticker(g, t, T.follow + .2, 'patang', 250, 650, { rot: -.08 });
  pop(g, t, T.bazaar, 700, 470, q => text(q, L('AHMEDABAD BAZAAR', 'AHMEDABAD BAZAAR'), 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 2 }));
  // the price scale ₹5 … ₹50
  const x0 = 470, x1 = 1010, y = 640, X = v => x0 + (x1 - x0) * (v - 5) / 45;
  strokeOn(g, [[x0, y], [x1, y]], kk(t, T.r5, .5), { c: C.ink, w: 5 }); reg(T.r5, 'pen', { d: .5 });
  pop(g, t, T.r5, x0, y + 60, q => text(q, '₹5', 0, 0, { size: 48, c: C.ink, align: 'center' }));
  pop(g, t, T.r50, x1, y + 60, q => text(q, '₹50', 0, 0, { size: 48, c: C.ink, align: 'center' }));
  hand(g, t, T.maan, L('maan lo', 'say'), 520, 860, { size: 52, c: C.inkSoft, d: .3 });
  pop(g, t, T.r10, X(10), y - 70, q => priceTag(q, '₹10', { size: 54, fill: C.green }), { thump: true });
  if (t >= T.r10 + .4) ring(g, t, T.r10 + .4, X(10) + 10, y - 70, 110, 60, { seed: 2, w: 6 });
  pop(g, t, T.r10 + .6, 540, 1150, q => text(q, L('TUMNE DIYE: ₹10', 'YOU PAID: ₹10'), 0, 0, { size: 80, c: C.ink, align: 'center' }), { thump: true });
}

// ================= 5 · the receipt: wholesale and input costs =================
function b5(g, t) {
  pop(g, t, T.wholesale, 540, 800, q => {
    paper(q, 800, 760, { seed: 3, tapeW: 160 });
    text(q, L('EK PATANG KA HISAAB', 'ONE KITE, ITEMISED'), -350, -310, { f: MONO, size: 30, c: C.ink, track: 3 });
    q.fillStyle = C.ink; q.fillRect(-350, -290, 700, 3);
  }, { rot: -.01 });
  g.save(); g.translate(540, 800); g.rotate(-.01); g.translate(-540, -800);
  pop(g, t, T.wholesale + .2, 190, 600, q => text(q, L('TUMNE DIYE (RETAIL)', 'YOU PAID (RETAIL)'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.wholesale + .4, 890, 610, q => text(q, '₹10', 0, 0, { size: 56, c: C.ink, align: 'right' }));
  pop(g, t, T.traders, 190, 730, q => text(q, L('WHOLESALE BHAAV', 'WHOLESALE PRICE'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.traders + .2, 190, 765, q => text(q, L('TRADERS KE HISAAB SE', 'PER TRADERS'), 0, 0, { f: MONO, size: 18, c: C.inkSoft }), { dy: 6 });
  pop(g, t, T.w4, 760, 745, q => text(q, '₹4', 0, 0, { size: 56, c: C.inkSoft, align: 'right' }));
  if (t >= T.w5) strike(g, t, T.w5 - .1, 690, 728, 770, 722, { c: C.red, w: 6 });
  pop(g, t, T.w5, 890, 745, q => text(q, '₹5', 0, 0, { size: 60, c: C.red, align: 'right' }), { thump: true });
  const items = [[T.paper, 'PAPER'], [T.baans, L('BAANS KI TEELI', 'BAMBOO STICKS')], [T.labour, L('MAZDOORI', 'LABOUR')]];
  items.forEach(([a, s], i) => pop(g, t, a, 190, 880 + i * 60, q => text(q, '· ' + s, 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 }));
  pop(g, t, T.pct, 890, 950, q => text(q, '+25–30%', 0, 0, { size: 60, c: C.red, align: 'right' }), { thump: true });
  g.restore();
  pop(g, t, T.pct + .6, 540, 1250, q => text(q, L('KACHCHA MAAL MAHANGA', 'INPUTS COST MORE'), 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 2 }));
}

// ================= 6 · the woman who made it: 10–14 paise a kite =================
function b6(g, t) {
  pop(g, t, T.home, 40, 330, q => navyTab(q, L('JISNE BANAYA', 'WHO MADE IT')));
  pop(g, t, T.report, 540, 470, q => text(q, L('EK REPORT · AHMEDABAD KI EK BASTI', 'ONE REPORT · AN AHMEDABAD SETTLEMENT'), 0, 0, { f: MONO, size: 24, c: C.inkSoft, align: 'center', track: 1 }));
  pop(g, t, T.thousand, 60, 620, q => text(q, L('1,000 PATANG', '1,000 KITES'), 0, 0, { size: 70, c: C.ink }));
  pop(g, t, T.h100, 1020, 620, q => text(q, '= ₹100', 0, 0, { size: 70, c: C.ink, align: 'right' }), { thump: true });
  pop(g, t, T.season, 60, 740, q => text(q, L('SEASON MEIN', 'IN SEASON'), 0, 0, { f: MONO, size: 30, c: C.ink, track: 2 }));
  pop(g, t, T.s130, 1020, 745, q => text(q, t < T.s140 ? '₹130' : '₹130–140', 0, 0, { size: 60, c: C.ink, align: 'right' }));
  highlight(g, 50, 850, 980, 190, kk(t, T.p14b + .3, .3));
  pop(g, t, T.p10, 540, 990, q => text(q, t < T.p14b ? '10' : L('10–14 PAISE', '10–14 PAISE'), 0, 0, { size: 132, c: C.brick, align: 'center' }), { thump: true });
  pop(g, t, T.p14b + .4, 540, 1080, q => text(q, L('EK PATANG KE', 'PER KITE'), 0, 0, { f: MONO, size: 28, c: C.ink, align: 'center', track: 3 }));
  sticker(g, t, T.p14b + .6, 'patangS', 880, 1230, { rot: .1 });
}

// ================= 7 · wait: the money doesn't even come all year =================
function b7(g, t) {
  hand(g, t, T.wait, L('ruko…', 'wait…'), 60, 400, { size: 70, c: C.ink, d: .3 });
  const M = ['NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  M.forEach((m, i) => {
    const a = i < 2 ? T.novdec + i * .25 : T.janmar + (i - 2) * .2, busy = i < 2;
    pop(g, t, a, 130 + i * 205, 640, q => {
      paper(q, 180, 220, { ruled: false, seed: 10 + i, tapeW: 70, fill: busy ? '#ffe9c9' : '#eceae4' });
      q.fillStyle = busy ? C.red : C.grey; q.fillRect(-90, -110, 180, 50);
      text(q, m, 0, -74, { f: MONO, size: 28, c: '#fff', align: 'center', track: 3 });
      text(q, busy ? L('KAAM', 'WORK') : '—', 0, 40, { size: busy ? 40 : 60, c: busy ? C.brick : C.grey, align: 'center' });
    }, { rot: (i % 2 ? .03 : -.03) });
  });
  hand(g, t, T.sleep, L('raat ko 2–3 ghante neend', '2–3 hours of sleep'), 100, 900, { size: 52, c: C.brick, d: .6 });
  pop(g, t, T.nowork, 760, 1100, q => stamp(q, L('KAAM NAHI', 'NO WORK'), { size: 62, c: C.inkSoft, rot: -.08 }), { thump: true });
  arrow(g, t, T.nowork - .3, 760, 1020, 760, 780, { c: C.inkSoft, w: 4, bend: .1, d: .3 });
}

// ================= 8 · the twist: the money is in selling at the right time =================
function b8(g, t) {
  pop(g, t, T.ulta, 540, 450, q => text(q, L('ULTA HAI.', "IT'S THE OTHER WAY."), 0, 0, { size: LANG === 'en' ? 96 : 140, c: C.brick, align: 'center' }), { thump: true });
  sticker(g, t, T.notMaking - .5, 'patang', 220, 690, { rot: -.05 });
  if (t >= T.notMaking) cross(g, t, T.notMaking, 220, 690, 100, { c: C.red, w: 10 });
  pop(g, t, T.notMaking + .2, 220, 880, q => text(q, L('BANAANE MEIN NAHI', 'NOT IN MAKING'), 0, 0, { f: MONO, size: 22, c: C.red, align: 'center', track: 1 }));
  pop(g, t, T.twoWeeks, 760, 690, q => calPage(q, L('2 HAFTE', '2 WEEKS'), '14', 240), { rot: .04 });
  pop(g, t, T.selling, 760, 880, q => text(q, L('BECHNE MEIN', 'IN SELLING'), 0, 0, { f: MONO, size: 22, c: C.green, align: 'center', track: 1 }));
  print(g, t, T.stock - .3, 'pile', 290, 1120, { rot: -.03 });
  const tabs = [[T.stock, 'STOCK'], [T.shop, L('DUKAAN', 'SHOP')], [T.timing, 'TIMING']];
  tabs.forEach(([a, s], i) => { pop(g, t, a, 590, 1010 + i * 100, q => navyTab(q, s, { fill: C.green })); tick(g, t, a + .3, 900, 1005 + i * 100, 36); });
}

// ================= 9 · comment card and the loop =================
function b9(g, t) {
  pop(g, t, T.comment, 540, 520, q => {
    paper(q, 620, 320, { fill: '#fff3c4', ruled: false, seed: 6, tapeW: 140 });
    text(q, L('COMMENT MEIN LIKHO', 'COMMENT ONE WORD'), 0, -80, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: -.02 });
  pop(g, t, T.word, 540, 620, q => text(q, 'PATANG', 0, 0, { size: 120, c: C.brick, align: 'center' }), { thump: true });
  sticker(g, t, T.pech, 'spools', 300, 930, { rot: -.04 });
  hand(g, t, T.pech + .3, L('pech!', 'fight!'), 120, 1120, { size: 56, c: C.ink, d: .3 });
  sticker(g, t, T.loop10, 'patang', 790, 930, { rot: .06 });
  pop(g, t, T.loop10 + .3, 900, 800, q => priceTag(q, '₹10', { size: 50, fill: C.green }), { thump: true });
  pop(g, t, T.loop14, 640, 1230, q => stamp(q, L('14 PAISE', '14 PAISE'), { size: 66, c: C.red, rot: -.06 }), { thump: true });
}

setup({
  boards: [
    { t: 0, label: 'PATANG', draw: b1 },
    { t: T.s2, label: 'UTTARAYAN', draw: b2 },
    { t: T.s3, label: L('INDUSTRY', 'INDUSTRY'), draw: b3, wipe: 'up' },
    { t: T.s4, label: 'BAZAAR', draw: b4 },
    { t: T.s5, label: L('HISAAB', 'THE MATHS'), draw: b5, wipe: 'up' },
    { t: T.s6, label: L('KAARIGAR', 'THE MAKER'), draw: b6 },
    { t: T.s7, label: 'SEASON', draw: b7, wipe: 'up' },
    { t: T.s8, label: L('TWIST', 'TWIST'), draw: b8 },
    { t: T.s9, label: 'COMMENT', draw: b9, wipe: 'up' },
  ],
  tally: {
    rows: [
      { k: 'RETAIL:', v: [[0, '?', C.ink], [T.r10, '₹10', C.green]] },
      { k: L('KAARIGAR:', 'MAKER:'), v: [[0, '?', C.ink], [T.p14b, '10–14p', C.red]] },
    ],
    ring: { t: T.p14b + .5, row: 1 },
  },
  source: 'TRADER QUOTES JAN 2026 · IDR GROUND REPORT · INDUSTRY ESTIMATE · ₹10 = EXAMPLE',
});
