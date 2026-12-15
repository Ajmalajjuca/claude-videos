// Wedding cost, version 0 "RECEIPT". One night vs a year's income: the season total → the CAIT average (₹14 lakh) →
// the survey average (₹41 lakh, and why it differs) → the twist: only ~9% took a bank loan, ~81% used savings → 11.5
// months of household income → the example household → savings nobody counts. Real photos (Unsplash, see CREDITS.txt):
// the decorated venue is a taped print, the gold necklace a cut-out. Times come from T in ../captions.js (-en reuses it).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg, shadowed,
  pop, sticker, print, text, measure, counter, hand, strokeOn, ring, strike, tick, cross, arrow, paper, priceTag, navyTab, stamp, highlight } from './kit.js';
import { T, LANG } from './captions.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';
const L = (hi, en) => (LANG === 'en' ? en : hi);

export async function init() {
  await kitInit();
  const names = ['necklace', 'venue_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  I.venue = I.venue_photo;
  ST.venue = bakePrint(I.venue, 760, 506); ST.venueS = bakePrint(I.venue, 420, 280);
  ST.necklace = bakeSticker(I.necklace, 300); ST.necklaceS = bakeSticker(I.necklace, 190);
}

// ================= 1 · hook: one night, a whole year's income =================
function b1(g, t) {
  print(g, t, T.hook, 'venue', 540, 620, { rot: -.02 });
  hand(g, t, T.night, L('ek raat…', 'one night…'), 90, 1000, { size: 64, c: C.ink, d: .4 });
  pop(g, t, T.year, 640, 1150, q => stamp(q, L('= 1 SAAL KI KAMAAI', "= A YEAR'S INCOME"), { size: 52, c: C.red, rot: -.06 }), { thump: true });
}

// ================= 2 · the season: 52 lakh weddings, ₹7.5 lakh crore =================
function b2(g, t) {
  pop(g, t, T.season, 40, 330, q => navyTab(q, L('SHAADI SEASON 2026', 'WEDDING SEASON 2026')));
  pop(g, t, T.cait, 60, 470, q => text(q, L('CAIT (TRADERS) KA ANUMAAN', 'CAIT (TRADERS) ESTIMATE'), 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 2 }));
  pop(g, t, T.days, 60, 600, q => text(q, L('25 DIN', '25 DAYS'), 0, 0, { size: 80, c: C.ink }));
  pop(g, t, T.days + .3, 380, 598, q => text(q, '21 NOV – 15 DEC', 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 2 }));
  counter(g, t, T.lakh52, .8, 0, 52, 60, 760, { pre: '', suf: L(' LAKH SHAADIYAN', ' LAKH WEDDINGS'), size: 74, c: C.ink });
  sticker(g, t, T.spend - .3, 'necklaceS', 900, 1110, { rot: .05 });
  highlight(g, 50, 920, 700, 150, kk(t, T.cr75 + .3, .3));
  pop(g, t, T.cr75, 60, 1040, q => text(q, L('₹7.5 LAKH CR', '₹7.5 LAKH CR'), 0, 0, { size: 104, c: C.green }), { thump: true });
  pop(g, t, T.bill, 540, 1240, q => priceTag(q, L('BILL KAUN BHARTA?', 'WHO PAYS THE BILL?'), { size: 46, fill: C.red }), { rot: .03 });
}

// ================= 3 · the CAIT average =================
function b3(g, t) {
  pop(g, t, T.avg, 40, 330, q => navyTab(q, L('PEHLE AVERAGE', 'FIRST, THE AVERAGE')));
  pop(g, t, T.divide, 540, 560, q => text(q, '₹7.5 LAKH CR', 0, 0, { size: 88, c: C.ink, align: 'center' }));
  pop(g, t, T.d52, 540, 680, q => text(q, L('÷ 52 LAKH SHAADIYAN', '÷ 52 LAKH WEDDINGS'), 0, 0, { size: 60, c: C.inkSoft, align: 'center' }));
  pop(g, t, T.d52 + .3, 540, 730, q => { q.fillStyle = C.ink; q.fillRect(-380, 0, 760, 6); });
  highlight(g, 120, 800, 840, 170, kk(t, T.l14 + .4, .3));
  pop(g, t, T.l14, 540, 930, q => text(q, L('≈ ₹14 LAKH', '≈ ₹14 LAKH'), 0, 0, { size: 130, c: C.brick, align: 'center' }), { thump: true });
  pop(g, t, T.l14 + .5, 540, 1030, q => text(q, L('EK SHAADI · CAIT KE HISAAB SE', 'PER WEDDING · BY CAIT'), 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 2 }));
}

// ================= 4 · the survey's ₹41 lakh, and why it differs =================
function b4(g, t) {
  pop(g, t, T.platform, 540, 560, q => { paper(q, 820, 300, { seed: 5, tapeW: 140, fill: '#f6f2e6' }); text(q, L('WEDDING PLATFORM SURVEY 2026', 'WEDDING PLATFORM SURVEY 2026'), 0, -90, { f: MONO, size: 28, c: C.ink, align: 'center', track: 2 }); }, { rot: -.01 });
  pop(g, t, T.budget, 540, 600, q => text(q, L('AVERAGE BUDGET', 'AVERAGE BUDGET'), 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, T.l41, 540, 690, q => text(q, '₹41 LAKH', 0, 0, { size: 110, c: C.red, align: 'center' }), { thump: true });
  const bar = (y, a, w, col, lbl) => { if (t < a) return; const u = eo(kk(t, a, .5)); g.fillStyle = col; g.fillRect(60, y, w * u, 70); text(g, lbl, 76, y + 50, { size: 40, c: '#fff' }); };
  bar(830, T.l41 + .5, 330, C.inkSoft, 'CAIT ≈ ₹14L');
  bar(930, T.l41 + .8, 960, C.red, 'SURVEY ≈ ₹41L');
  reg(T.l41 + .5, 'fill', { d: .5 });
  hand(g, t, T.city, L('zyaadatar shehar ke, zyada kharch waale', 'mostly city couples who spend more'), 70, 1110, { size: 40, c: C.ink, d: .8 });
  pop(g, t, T.dontCompare, 560, 1250, q => stamp(q, L('AVERAGE SE MAT TAULO', "DON'T COMPARE TO AVERAGES"), { size: 40, c: C.navy, rot: -.05 }), { thump: true });
}

// ================= 5 · where does the money come from? =================
function b5(g, t) {
  pop(g, t, T.question, 540, 560, q => text(q, L('ASLI SAWAAL', 'THE REAL QUESTION'), 0, 0, { f: MONO, size: 34, c: C.inkSoft, align: 'center', track: 4 }));
  pop(g, t, T.where, 540, 760, q => text(q, L('PAISA KAHAN SE?', 'WHERE FROM?'), 0, 0, { size: 110, c: C.ink, align: 'center' }), { thump: true });
  pop(g, t, T.loan, 330, 1050, q => priceTag(q, 'LOAN?', { size: 72, fill: C.navy }), { rot: -.04 });
  pop(g, t, T.emi, 760, 1080, q => priceTag(q, 'EMI?', { size: 72, fill: C.navy }), { rot: .05 });
}

// ================= 6 · the twist: savings, not loans =================
function b6(g, t) {
  pop(g, t, T.ulta, 540, 450, q => text(q, L('ULTA HAI.', "IT'S THE OTHER WAY."), 0, 0, { size: LANG === 'en' ? 92 : 140, c: C.brick, align: 'center' }), { thump: true });
  const bar = (y, a, frac, col, lbl, pct) => {
    if (t < a) return; const u = eo(kk(t, a, .6));
    g.fillStyle = 'rgba(30,30,30,.07)'; g.fillRect(60, y, 960, 110);
    shadowed(g, () => { g.fillStyle = col; g.fillRect(60, y, 960 * frac * u, 110); }, { a: .2, blur: 8, y: 4 });
    if (frac < .2) text(g, pct, 60 + 960 * frac * u + 18, y + 80, { size: 70, c: col }); else text(g, pct, 80, y + 80, { size: 70, c: '#fff' });
    text(g, lbl, 60, y - 18, { f: MONO, size: 26, c: C.ink, track: 1 });
  };
  bar(640, T.p9, .09, C.inkSoft, L('BANK LOAN LIYA', 'TOOK A BANK LOAN'), '~9%');
  bar(880, T.p81, .81, C.green, L('ZYAADATAR APNI BACHAT', 'MAINLY OWN SAVINGS'), '~81%');
  reg(T.p9, 'fill', { d: .6 }); reg(T.p81, 'fill', { d: .6 });
  pop(g, t, T.savings, 760, 1150, q => stamp(q, L('BACHAT', 'SAVINGS'), { size: 70, c: C.green, rot: -.07 }), { thump: true });
  pop(g, t, T.p81 + .4, 60, 1260, q => text(q, L('SURVEY 2026 · COUPLES', 'SURVEY 2026 · COUPLES'), 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 2 }));
}

// ================= 7 · how much savings: 11.5 months =================
function b7(g, t) {
  pop(g, t, T.howMuch, 40, 330, q => navyTab(q, L('BACHAT KITNI?', 'HOW MUCH SAVINGS?')));
  const fill = clamp((t - T.m115) / 1.2) * 11.5;
  reg(T.m115, 'fill', { d: 1.2 });
  const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  M.forEach((m, i) => {
    const x = 70 + (i % 4) * 240, y = 470 + Math.floor(i / 4) * 200, f = clamp(fill - i);
    pop(g, t, T.howMuch + .2 + i * .04, x + 105, y + 80, q => {
      paper(q, 210, 160, { ruled: false, seed: 40 + i, tapeOn: false, fill: '#f6f2e6' });
      text(q, m, 0, -40, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 3 });
    });
    if (f > 0) { g.fillStyle = 'rgba(218,81,72,.85)'; g.fillRect(x, y + 60, 210 * f, 100); }
  });
  pop(g, t, T.m115 + .6, 540, 1160, q => text(q, L('11.5 MAHINE KI KAMAAI', "11.5 MONTHS' INCOME"), 0, 0, { size: 76, c: C.brick, align: 'center' }), { thump: true });
  hand(g, t, T.fullYear, L('≈ poora ek saal', '≈ a full year'), 330, 1260, { size: 56, c: C.ink, d: .4 });
}

// ================= 8 · the example household =================
function b8(g, t) {
  pop(g, t, T.maan, 40, 330, q => navyTab(q, L('MAAN LO', 'SAY'), { fill: C.yellow, c: C.ink }));
  pop(g, t, T.income, 540, 700, q => {
    paper(q, 820, 560, { seed: 7, tapeW: 150 });
    text(q, L('GHAR KI KAMAAI', 'HOUSEHOLD INCOME'), -370, -210, { f: MONO, size: 28, c: C.ink, track: 2 });
    text(q, L('₹1 LAKH / MAHINA', '₹1 LAKH / MONTH'), 370, -205, { size: 46, c: C.ink, align: 'right' });
    q.fillStyle = C.ink; q.fillRect(-370, -180, 740, 3);
    text(q, '× 11.5', -370, -90, { size: 56, c: C.inkSoft });
  }, { rot: -.01 });
  pop(g, t, T.wed115, 540, 750, q => text(q, L('SHAADI ≈ ₹11.5 LAKH', 'WEDDING ≈ ₹11.5 LAKH'), 0, 0, { size: 64, c: C.brick, align: 'center' }), { thump: true });
  pop(g, t, T.noEmi, 180, 880, q => text(q, 'EMI: ₹0', 0, 0, { size: 64, c: C.ink }));
  pop(g, t, T.paid, 720, 880, q => stamp(q, L('PEHLE HI BHAR DIYA', 'ALREADY PAID'), { size: 40, c: C.green, rot: -.06 }), { thump: true });
  sticker(g, t, T.years, 'necklaceS', 860, 1180, { rot: .06 });
  hand(g, t, T.years + .1, L('saalon ki bachat se', 'from years of savings'), 90, 1180, { size: 50, c: C.ink, d: .5 });
}

// ================= 9 · what nobody counts =================
function b9(g, t) {
  pop(g, t, T.emiWatch, 290, 540, q => { paper(q, 440, 260, { seed: 8, tapeW: 100, fill: '#e6eef3' }); text(q, L('LOAN KI EMI', 'LOAN EMI'), 0, -30, { size: 50, c: C.navy, align: 'center' }); text(q, L('SAB DEKHTE HAIN', 'EVERYONE WATCHES'), 0, 40, { f: MONO, size: 22, c: C.ink, align: 'center', track: 2 }); }, { rot: -.03 });
  pop(g, t, T.gone, 790, 540, q => { paper(q, 440, 260, { seed: 9, tapeW: 100, fill: '#fde8e4' }); text(q, L('BACHAT GAYI', 'SAVINGS GONE'), 0, -30, { size: 50, c: C.brick, align: 'center' }); text(q, L('KOI NAHI GINTA', 'NOBODY COUNTS'), 0, 40, { f: MONO, size: 22, c: C.ink, align: 'center', track: 2 }); }, { rot: .03 });
  // the money that could have grown: a rising line with no number on it
  pop(g, t, T.grow, 60, 760, q => text(q, L('WAHI PAISA KAHIN AUR HOTA…', 'IF THAT MONEY WERE ELSEWHERE…'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  const pts = []; for (let i = 0; i <= 30; i++) { const f = i / 30; pts.push([90 + f * 880, 1120 - Math.pow(f, 1.6) * 280]); }
  strokeOn(g, pts, kk(t, T.ten, .8), { c: C.green, w: 8 }); reg(T.ten, 'pen', { d: .8 });
  pop(g, t, T.ten + .6, 1000, 800, q => text(q, L('10 SAAL', '10 YEARS'), 0, 0, { f: MONO, size: 26, c: C.green, align: 'right', track: 2 }));
  pop(g, t, T.safety, 540, 1260, q => { paper(q, 900, 130, { ruled: false, seed: 11, tapeOn: false, fill: '#fff3c4' }); text(q, L('PAISA LAGAANE SE PEHLE: KHUD HISAAB · EXPERT SE BAAT', 'BEFORE YOU SPEND: DO THE MATHS · ASK AN EXPERT'), 0, 10, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }); });
}

// ================= 10 · comment card and the loop =================
function b10(g, t) {
  pop(g, t, T.comment, 540, 520, q => {
    paper(q, 620, 320, { fill: '#fff3c4', ruled: false, seed: 6, tapeW: 140 });
    text(q, L('COMMENT MEIN LIKHO', 'COMMENT ONE WORD'), 0, -80, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: -.02 });
  pop(g, t, T.word, 540, 620, q => text(q, 'BUDGET', 0, 0, { size: 120, c: C.brick, align: 'center' }), { thump: true });
  print(g, t, T.loop, 'venueS', 300, 1000, { rot: -.03 });
  pop(g, t, T.loopYear, 780, 1000, q => text(q, L('1 RAAT', '1 NIGHT'), 0, -30, { size: 70, c: C.ink, align: 'center' }));
  pop(g, t, T.loopYear + .3, 780, 1100, q => text(q, L('= 1 SAAL?', '= 1 YEAR?'), 0, 0, { size: 70, c: C.brick, align: 'center' }), { thump: true });
}

setup({
  boards: [
    { t: 0, label: L('SHAADI', 'WEDDING'), draw: b1 },
    { t: T.s2, label: 'SEASON', draw: b2 },
    { t: T.s3, label: 'AVERAGE', draw: b3, wipe: 'up' },
    { t: T.s4, label: 'SURVEY', draw: b4 },
    { t: T.s5, label: L('SAWAAL', 'QUESTION'), draw: b5, wipe: 'up' },
    { t: T.s6, label: L('TWIST', 'TWIST'), draw: b6 },
    { t: T.s7, label: L('BACHAT', 'SAVINGS'), draw: b7, wipe: 'up' },
    { t: T.s8, label: L('MAAN LO', 'EXAMPLE'), draw: b8 },
    { t: T.s9, label: L('SEEDHI BAAT', 'BOTTOM LINE'), draw: b9, wipe: 'up' },
    { t: T.s10, label: 'COMMENT', draw: b10 },
  ],
  tally: {
    rows: [
      { k: 'CAIT AVG:', v: [[0, '?', C.ink], [T.l14, '₹14L', C.ink]] },
      { k: 'SURVEY:', v: [[0, '?', C.ink], [T.l41, '₹41L', C.red]] },
    ],
    ring: { t: T.p81, row: 1 },
  },
  source: 'CAIT NOV 2026 · WEDDING SURVEY 2026 · ₹1 LAKH INCOME = EXAMPLE',
});
