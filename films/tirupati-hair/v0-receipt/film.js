// Tirupati hair, version 0 "RECEIPT". Offered hair → washed, sorted by length → the auction rate list → the temple's
// budget line → the twist: the value is made after the auction (factories, wigs, export). No photos: hair bundles, the
// rate card, the budget bar and the export chain are drawn in code. No people, no deity images (respectful, factual).
// Every time comes from T in ../captions.js, so the English film (../../tirupati-hair-en) reuses this file.
import { setup, kitInit, ST, bakePrint, loadImg, print, C, HEAD, XB, MONO, HAND, clamp, eo, kk, reg, shadowed, mulberry,
  pop, text, measure, counter, hand, strokeOn, ring, strike, tick, arrow, paper, priceTag, navyTab, stamp, highlight } from './kit.js';
import { T, LANG } from './captions.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';
const L = (hi, en) => (LANG === 'en' ? en : hi);

export async function init() {
  await kitInit();
  const names = ['temple_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.temple = bakePrint(I.temple_photo, 600, 338, { fx: .5, fy: .5 });
}

// ---------- drawn objects ----------
// a bundle of hair hanging from a red thread tie at (0, 0), len px long
function hairBundle(q, len, { col = '#1f1b18', w = 70, seed = 3 } = {}) {
  const R = mulberry(seed);
  q.save(); q.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x0 = (R() - .5) * 18, sway = (R() - .5) * w, l = len * (.82 + R() * .18);
    q.strokeStyle = col; q.globalAlpha = .45 + R() * .5; q.lineWidth = 1.2 + R() * 1.6;
    q.beginPath(); q.moveTo(x0, 0); q.bezierCurveTo(x0 + sway * .2, l * .35, x0 + sway * .9, l * .6, x0 + sway * .6, l); q.stroke();
  }
  q.globalAlpha = 1; q.fillStyle = C.red; q.beginPath(); q.roundRect(-20, -10, 40, 22, 6); q.fill();
  q.strokeStyle = '#8f2a22'; q.lineWidth = 2; q.beginPath(); q.moveTo(-20, 0); q.lineTo(20, 2); q.stroke();
  q.restore();
}
function card(q, w, h, title, { fill = C.note, seed = 2, size = 30, c = C.ink } = {}) {
  paper(q, w, h, { ruled: false, seed, tapeW: Math.min(110, w * .4), fill });
  text(q, title, 0, size * .35, { f: MONO, size, c, align: 'center', track: 2 });
}

// ================= 1 · hook: offered hair, then the auction =================
function b1(g, t) {
  pop(g, t, T.hook, 540, 470, q => hairBundle(q, 640, { seed: 7, w: 130 }));
  hand(g, t, T.god, L('bhagwaan ko arpan', 'offered to God'), 600, 1180, { size: 54, c: C.ink, d: .5 });
  pop(g, t, T.auction, 300, 1200, q => stamp(q, 'AUCTION', { size: 70, c: C.red, rot: -.12 }), { thump: true });
}

// ================= 2 · no secret: the temple sells it online =================
function b2(g, t) {
  pop(g, t, T.secret, 40, 330, q => navyTab(q, L('KOI SECRET NAHI', 'NO SECRET')));
  print(g, t, T.temple, 'temple', 540, 560, { rot: .02 });
  pop(g, t, T.temple + .1, 540, 760, q => text(q, L('EK MANDIR (PHOTO) · ANDHRA PRADESH', 'A TEMPLE (PHOTO) · ANDHRA PRADESH'), 0, 0, { f: MONO, size: 16, c: C.inkSoft, align: 'center', track: 1 }));
  pop(g, t, T.sells, 540, 990, q => { q.scale(.8, .8);
    shadowed(q, () => { q.fillStyle = '#fff'; q.fillRect(-400, -230, 800, 460); }, { a: .28, blur: 20, y: 10 }); q.scale(1,1);
    q.fillStyle = C.navy; q.fillRect(-400, -230, 800, 64);
    for (let i = 0; i < 3; i++) { q.fillStyle = ['#da5148', '#ffd88d', '#9fd7b8'][i]; q.beginPath(); q.arc(-370 + i * 30, -198, 9, 0, 6.283); q.fill(); }
    text(q, 'e-AUCTION · HUMAN HAIR', -270, -188, { f: MONO, size: 24, c: '#fff', track: 2 });
    text(q, 'LOT 01 · 31" + BLACK', -360, -100, { f: MONO, size: 30, c: C.ink, track: 1 });
    text(q, 'LOT 02 · 16–30"', -360, -30, { f: MONO, size: 30, c: C.ink, track: 1 });
    text(q, 'LOT 03 · GREY', -360, 40, { f: MONO, size: 30, c: C.ink, track: 1 });
    q.fillStyle = C.green; q.fillRect(150, 110, 220, 70); text(q, 'BID', 260, 158, { size: 40, c: '#fff', align: 'center' });
  }, { rot: -.015 });
  pop(g, t, T.online, 860, 860, q => stamp(q, 'ONLINE', { size: 50, c: C.green, rot: -.08 }), { thump: true });
  hand(g, t, T.online + .5, L('sabke saamne', 'in the open'), 110, 1270, { size: 52, c: C.ink, d: .45 });
  pop(g, t, T.real, 790, 1270, q => priceTag(q, L('ASLI DAAM?', 'REAL VALUE?'), { size: 44, fill: C.red }), { rot: .03 });
}

// ================= 3 · May: twelve lakh tonsures in 27 days =================
function b3(g, t) {
  pop(g, t, T.may, 260, 600, q => {
    paper(q, 300, 300, { ruled: false, seed: 4, tapeW: 100 });
    q.fillStyle = C.red; q.fillRect(-150, -150, 300, 70);
    text(q, 'MAY 2026', 0, -103, { f: MONO, size: 30, c: '#fff', align: 'center', track: 3 });
    text(q, t < T.days ? '' : '27', 0, 80, { size: 140, c: C.ink, align: 'center' });
  }, { rot: -.04 });
  pop(g, t, T.days + .2, 260, 800, q => text(q, L('SIRF 27 DIN', 'JUST 27 DAYS'), 0, 0, { f: MONO, size: 28, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, T.tirumala, 560, 560, q => navyTab(q, 'TIRUMALA'));
  counter(g, t, T.lakh, 1.1, 0, 1243063, 560, 720, { pre: '', size: 96, c: C.brick });
  pop(g, t, T.mundan, 560, 790, q => text(q, L('MUNDAN · 1–27 MAY', 'TONSURES · 1–27 MAY'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 2 }));
  if (t >= T.mundan) for (let i = 0; i < 5; i++) pop(g, t, T.mundan + .15 + i * .12, 220 + i * 160, 1000, q => hairBundle(q, 200, { seed: 11 + i, w: 60 }), { from: .7 });
  pop(g, t, T.mundan + .9, 540, 1300, q => text(q, L('har bundle = ek bhakt', 'each bundle = one devotee'), 0, 0, { f: HAND, size: 44, c: C.inkSoft, align: 'center' }));
}

// ================= 4 · washed, dried, sorted by length =================
function b4(g, t) {
  const steps = [[T.wash, L('DHONA', 'WASH')], [T.dry, L('SUKHANA', 'DRY')], [T.sort, L('LAMBAI SE', 'SORT BY')]];
  steps.forEach(([a, s], i) => pop(g, t, a, 190 + i * 350, 440, q => card(q, 280, 130, s, { seed: 3 + i, size: 32 }), { rot: (i - 1) * .03 }));
  pop(g, t, T.sort + .15, 890, 492, q => text(q, L('CHHAANTNA', 'LENGTH'), 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  arrow(g, t, T.dry - .15, 340, 440, 395, 440, { c: C.ink, w: 4, bend: 0, d: .15 });
  arrow(g, t, T.sort - .15, 690, 440, 745, 440, { c: C.ink, w: 4, bend: 0, d: .15 });
  const lens = [[120, 230], [260, 540], [420, 850]];
  lens.forEach(([len, x], i) => pop(g, t, T.length + i * .25, x, 620, q => hairBundle(q, len, { seed: 21 + i, w: 40 + i * 20 }), { from: .8 }));
  pop(g, t, T.length + .6, 540, 1110, q => { q.strokeStyle = C.inkSoft; q.lineWidth = 3; q.beginPath(); q.moveTo(-400, 0); q.lineTo(400, 0); q.stroke(); text(q, L('CHHOTE  →  LAMBE', 'SHORT  →  LONG'), 0, 40, { f: MONO, size: 24, c: C.inkSoft, align: 'center', track: 3 }); });
  highlight(g, 150, 1200, 780, 120, kk(t, T.lenPrice + .1, .3));
  pop(g, t, T.lenPrice, 540, 1295, q => text(q, L('LAMBAI = DAAM', 'LENGTH = PRICE'), 0, 0, { size: 92, c: C.ink, align: 'center' }), { thump: true });
}

// ================= 5 · one auction's rate list =================
function b5(g, t) {
  pop(g, t, T.rateList, 540, 780, q => {
    paper(q, 820, 820, { seed: 5, tapeW: 160 });
    text(q, L('HAIR e-AUCTION · RATE LIST', 'HAIR e-AUCTION · RATE LIST'), -370, -340, { f: MONO, size: 28, c: C.ink, track: 2 });
    q.fillStyle = C.ink; q.fillRect(-370, -320, 740, 3);
    text(q, L('EK PURANI LIST · PER KG', 'AN OLDER LIST · PER KG'), 370, -290, { f: MONO, size: 18, c: C.inkSoft, align: 'right', track: 1 });
  }, { rot: -.01 });
  const rows = [
    { y: 560, a: T.short, v: T.r37, len: 70, col: '#1f1b18', k: L('BAHUT CHHOTE', 'VERY SHORT'), s: '₹37', c: C.ink },
    { y: 780, a: T.grey, v: T.r9k, len: 150, col: '#b9b4aa', k: L('SAFED', 'GREY'), s: '~₹9,000', c: C.ink },
    { y: 1000, a: T.long, v: T.r25k, len: 230, col: '#1f1b18', k: L('LAMBE KAALE', 'LONG BLACK'), s: '₹25,000+', c: C.green },
  ];
  for (const r of rows) {
    pop(g, t, r.a, 200, r.y - 70, q => hairBundle(q, r.len * .8, { col: r.col, seed: r.y, w: 40 }), { from: .7 });
    pop(g, t, r.a + .1, 290, r.y, q => text(q, r.k, 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }), { dy: 6 });
    pop(g, t, r.v, 900, r.y + 10, q => text(q, r.s, 0, 0, { size: r.c === C.green ? 76 : 60, c: r.c, align: 'right' }), { thump: true });
  }
  if (t >= T.above) { const w = measure(g, '₹25,000+', HEAD, 76); ring(g, t, T.above, 900 - w / 2, 985, w / 2 + 40, 70, { seed: 4, w: 7 }); }
  hand(g, t, T.r25k + .4, L('~700 guna!', '~700× more!'), 280, 1130, { size: 54, d: .4 });
}

// ================= 6 · the temple's budget line =================
function b6(g, t) {
  pop(g, t, T.eauction, 40, 330, q => navyTab(q, L('SARKARI e-AUCTION PLATFORM', 'GOVT e-AUCTION PLATFORM')));
  pop(g, t, T.ttd, 60, 500, q => text(q, L('TTD BUDGET 2026–27', 'TTD BUDGET 2026–27'), 0, 0, { size: 56, c: C.navy }));
  pop(g, t, T.c175, 60, 640, q => text(q, L('BAAL SE KAMAAI', 'INCOME FROM HAIR'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 2 }));
  pop(g, t, T.c175, 600, 650, q => text(q, '₹175 CRORE', 0, 0, { size: 70, c: C.green }), { thump: true });
  // the budget bar: the whole budget, then the hair slice (3.2%)
  const x0 = 60, y0 = 820, W0 = 960, H0 = 120, u = eo(kk(t, T.total, .8));
  if (t >= T.total) {
    shadowed(g, () => { g.fillStyle = C.greyblue; g.fillRect(x0, y0, W0 * u, H0); }, { a: .2, blur: 10, y: 4 });
    reg(T.total, 'fill', { d: .8 });
  }
  counter(g, t, T.t5456, .8, 0, 5456, x0, y0 - 36, { suf: L(' CRORE · POORA BUDGET', ' CRORE · WHOLE BUDGET'), size: 50, c: C.ink });
  if (t >= T.share) { g.fillStyle = C.green; g.fillRect(x0, y0, W0 * .032 * eo(kk(t, T.share, .4)), H0); }
  arrow(g, t, T.share + .3, 300, 1150, x0 + 20, y0 + H0 + 6, { c: C.green, w: 5, bend: .25 });
  pop(g, t, T.p3, 560, 1180, q => stamp(q, L('BAAL ≈ 3%', 'HAIR ≈ 3%'), { size: 66, c: C.green, rot: -.06 }), { thump: true });
}

// ================= 7 · the twist: the value is made after the auction =================
function b7(g, t) {
  pop(g, t, T.but, 540, 420, q => text(q, L('LEKIN.', 'BUT.'), 0, 0, { size: 140, c: C.brick, align: 'center' }), { thump: true });
  const chain = [[T.story + .3, 'AUCTION'], [T.factory, 'FACTORY'], [T.untangle, L('SULJHANA', 'UNTANGLE')], [T.colour, L('RANG MILANA', 'COLOUR MATCH')], [T.wig, L('WIG + EXTENSION', 'WIG + EXTENSION')]];
  chain.forEach(([a, s], i) => {
    pop(g, t, a, 60, 560 + i * 140, q => navyTab(q, s, { size: 26, fill: i === 4 ? C.green : C.navy }));
    if (i) arrow(g, t, a - .2, 110, 500 + i * 140, 110, 535 + i * 140, { c: C.ink, w: 4, bend: 0, d: .15 });
  });
  pop(g, t, T.reports, 790, 800, q => { paper(q, 440, 520, { seed: 9, tapeW: 120 }); text(q, L('INDIA EXPORT', 'INDIA EXPORTS'), 0, -180, { f: MONO, size: 28, c: C.ink, align: 'center', track: 2 }); text(q, 'FY 2025–26', 0, -140, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }); }, { rot: .02 });
  pop(g, t, T.export, 790, 760, q => text(q, '₹8,000–', 0, 0, { size: 60, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, T.export + .5, 790, 840, q => text(q, '9,000 CR', 0, 0, { size: 60, c: C.green, align: 'center' }));
  pop(g, t, T.exportWord, 790, 920, q => text(q, L('BAAL + WIG + MORE', 'HAIR + WIGS + MORE'), 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 1 }));
  hand(g, t, T.country, L('poore desh ka', 'whole country'), 610, 1180, { size: 50, c: C.ink, d: .4 });
  pop(g, t, T.notOnly, 790, 1260, q => text(q, L('SIRF TIRUPATI NAHI', 'NOT JUST TIRUPATI'), 0, 0, { f: MONO, size: 24, c: C.red, align: 'center', track: 2 }));
}

// ================= 8 · the ladder: first step vs the chain =================
function b8(g, t) {
  pop(g, t, T.temple175, 40, 330, q => navyTab(q, L('PEHLI SEEDHI', 'THE FIRST STEP')));
  const bar = (y, a, w, col, lbl, v) => {
    if (t < a) return; const u = eo(kk(t, a, .7));
    shadowed(g, () => { g.fillStyle = col; g.fillRect(60, y, w * u, 90); }, { a: .2, blur: 8, y: 4 });
    pop(g, t, a + .2, 60, y - 24, q => text(q, lbl, 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }));
    pop(g, t, a + .5, 80, y + 62, q => text(q, v, 0, 0, { size: 46, c: '#fff' }));
  };
  bar(520, T.temple175, 330, C.green, L('TEMPLE · AUCTION SE', 'TEMPLE · FROM AUCTION'), '₹175 CR');
  bar(720, T.chain, 960, C.navy, L('EXPORT CHAIN · POORA INDIA', 'EXPORT CHAIN · ALL INDIA'), '₹8,000–9,000 CR');
  reg(T.temple175, 'fill', { d: .7 }); reg(T.chain, 'fill', { d: .7 });
  hand(g, t, T.firstStep, L('sirf pehli seedhi', 'only the first step'), 420, 590, { size: 46, c: C.ink, d: .5 });
  pop(g, t, T.priceLen, 540, 1010, q => text(q, L('LAMBAI = DAAM', 'LENGTH = PRICE'), 0, 0, { size: 78, c: C.ink, align: 'center' }), { thump: true });
  highlight(g, 150, 1110, 780, 110, kk(t, T.work + .1, .3));
  pop(g, t, T.work, 540, 1195, q => text(q, L('MEHNAT = KAMAAI', 'WORK = MONEY'), 0, 0, { size: 86, c: C.brick, align: 'center' }), { thump: true });
}

// ================= 9 · comment card, and the loop =================
function b9(g, t) {
  pop(g, t, T.comment, 540, 560, q => {
    paper(q, 600, 340, { fill: '#fff3c4', ruled: false, seed: 6, tapeW: 140 });
    text(q, L('COMMENT MEIN LIKHO', 'COMMENT ONE WORD'), 0, -84, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: -.02 });
  pop(g, t, T.word, 540, 660, q => text(q, 'WIG', 0, 0, { size: 150, c: C.brick, align: 'center' }), { thump: true });
  hand(g, t, T.worthless, L('"baal toh bekaar hain"', '"hair is worthless"'), 160, 930, { size: 56, c: C.ink, d: .6 });
  if (t >= T.remember + .3) strike(g, t, T.remember + .3, 150, 910, 860, 905, { c: C.red, w: 9 });
  pop(g, t, T.loop, 300, 1000, q => hairBundle(q, 260, { seed: 31, w: 70 }), { from: .8 });
  pop(g, t, T.loopAuction, 700, 1180, q => stamp(q, 'AUCTION', { size: 64, c: C.red, rot: -.1 }), { thump: true });
}

setup({
  boards: [
    { t: 0, label: L('TIRUMALA', 'TIRUMALA'), draw: b1 },
    { t: T.s2, label: 'e-AUCTION', draw: b2 },
    { t: T.s3, label: 'MAY 2026', draw: b3, wipe: 'up' },
    { t: T.s4, label: L('PROCESS', 'PROCESS'), draw: b4 },
    { t: T.s5, label: 'RATE LIST', draw: b5, wipe: 'up' },
    { t: T.s6, label: 'TTD BUDGET', draw: b6 },
    { t: T.s7, label: L('TWIST', 'TWIST'), draw: b7, wipe: 'up' },
    { t: T.s8, label: L('SEEDHI BAAT', 'BOTTOM LINE'), draw: b8 },
    { t: T.s9, label: 'COMMENT', draw: b9, wipe: 'up' },
  ],
  tally: {
    rows: [
      { k: 'TTD/YR:', v: [[0, '?', C.ink], [T.c175, '₹175 CR', C.green]] },
      { k: 'EXPORT:', v: [[0, '?', C.ink], [T.export, '₹8–9K CR', C.red]] },
    ],
    ring: { t: T.export + .6, row: 1 },
  },
  source: L('TTD BUDGET 2026–27 · TRADE DATA FY26 · RATES: OLDER AUCTION', 'TTD BUDGET 2026–27 · TRADE DATA FY26 · RATES: OLDER AUCTION'),
});
