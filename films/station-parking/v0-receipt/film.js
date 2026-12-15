// Station parking, version 0 "RECEIPT". The ₹1,085 day rate → how the space is let (e-auction, highest bid) → Egmore's
// licence fee, broken into a day → 77 full-day cars just for the rent → Bandra's +145% → the twist: the bid ends up in
// the parchi; the land is the railway's. Real photos (Unsplash, see CREDITS.txt): the car is a cut-out; the station and
// the car park are taped prints. The parking slip is drawn in code. Times come from T in ../captions.js (-en reuses it).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg, shadowed,
  pop, sticker, print, drawSticker, text, measure, counter, hand, strokeOn, ring, strike, tick, cross, arrow, paper, priceTag, navyTab, stamp, highlight } from './kit.js';
import { T, LANG } from './captions.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';
const L = (hi, en) => (LANG === 'en' ? en : hi);

export async function init() {
  await kitInit();
  const names = ['indcar', 'station_photo', 'garage_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.car = bakeSticker(I.indcar, 480); ST.carS = bakeSticker(I.indcar, 260); ST.carT = bakeSticker(I.indcar, 92, { edge: 4, shadow: .2 });
  ST.station = bakePrint(I.station_photo, 520, 600, { fx: .38, fy: .5 });
  ST.stationS = bakePrint(I.station_photo, 300, 340, { fx: .38, fy: .5 });
  ST.garage = bakePrint(I.garage_photo, 600, 400, { fx: .5, fy: .62 });
}

// a parking slip ("parchi"), drawn at its own origin
function parchi(q, lines, amount, { w = 360, h = 440, seed = 2 } = {}) {
  shadowed(q, () => { q.fillStyle = '#fbf8f0'; q.fillRect(-w / 2, -h / 2, w, h); }, { a: .3, blur: 18, y: 8 });
  q.fillStyle = 'rgba(30,30,30,.25)'; for (let x = -w / 2 + 8; x < w / 2; x += 16) { q.beginPath(); q.arc(x, -h / 2, 4, 0, 6.283); q.fill(); }
  text(q, 'PARKING', 0, -h / 2 + 60, { f: MONO, size: 34, c: C.navy, align: 'center', track: 4 });
  q.fillStyle = C.navy; q.fillRect(-w / 2 + 30, -h / 2 + 78, w - 60, 3);
  lines.forEach((s, i) => text(q, s, -w / 2 + 30, -h / 2 + 130 + i * 40, { f: MONO, size: 22, c: C.ink }));
  if (amount) text(q, amount, 0, h / 2 - 50, { size: 64, c: C.brick, align: 'center' });
}

// ================= 1 · hook: ₹1,085 a day, costlier than the airport =================
function b1(g, t) {
  sticker(g, t, T.car, 'car', 380, 700, { rot: -.03 });
  pop(g, t, T.r1085, 800, 960, q => parchi(q, ['STATION', '24 HRS · CAR'], '₹1,085'), { thump: true, rot: .05 });
  pop(g, t, T.airport, 330, 1170, q => stamp(q, L('AIRPORT SE MEHENGA', 'COSTLIER THAN AIRPORT'), { size: 44, c: C.red, rot: -.06 }), { thump: true });
}

// ================= 2 · Chennai Egmore's multi-level parking =================
function b2(g, t) {
  print(g, t, T.chennai, 'station', 310, 740, { rot: -.03 });
  pop(g, t, T.chennai + .3, 310, 1080, q => text(q, L('RAILWAY STATION (PHOTO: UJJAIN JN)', 'RAILWAY STATION (PHOTO: UJJAIN JN)'), 0, 0, { f: MONO, size: 16, c: C.inkSoft, align: 'center', track: 1 }));
  pop(g, t, T.egmore, 790, 560, q => navyTab(q, 'CHENNAI EGMORE', { size: 24 }));
  pop(g, t, T.mlcp, 820, 800, q => parchi(q, ['MULTI-LEVEL', t >= T.h24 ? '24 HRS · CAR' : ''], t >= T.h24 ? '₹1,085' : '', { w: 330, h: 400, seed: 3 }), { rot: .03 });
  hand(g, t, T.notOnly, L('sirf Chennai nahi', 'not just Chennai'), 600, 1110, { size: 48, c: C.ink, d: .5 });
  pop(g, t, T.parchi, 700, 1250, q => priceTag(q, L('PARCHI KAUN LIKHTA?', 'WHO WRITES THE SLIP?'), { size: 40, fill: C.red }), { rot: .03 });
}

// ================= 3 · the railway lets the space by e-auction =================
function b3(g, t) {
  pop(g, t, T.bigStations, 40, 330, q => navyTab(q, L('BADE STATIONS', 'BIG STATIONS')));
  const box = (x, y, a, s, sub, col) => pop(g, t, a, x, y, q => { paper(q, 280, 170, { ruled: false, seed: x, tapeW: 90, fill: col }); text(q, s, 0, -6, { size: 40, c: C.ink, align: 'center' }); text(q, sub, 0, 40, { f: MONO, size: 18, c: C.inkSoft, align: 'center', track: 1 }); });
  box(190, 560, T.notRun, 'RAILWAY', L('ZAMEEN KI MAALIK', 'OWNS THE LAND'), '#e6eef3');
  box(540, 560, T.eauction, 'e-AUCTION', L('THEKA', 'CONTRACT'), C.note);
  box(890, 560, T.theka, L('THEKEDAAR', 'OPERATOR'), L('PARKING CHALATA', 'RUNS PARKING'), '#e3f1e8');
  arrow(g, t, T.eauction - .2, 335, 560, 395, 560, { c: C.ink, w: 4, bend: 0, d: .2 });
  arrow(g, t, T.theka - .2, 685, 560, 745, 560, { c: C.ink, w: 4, bend: 0, d: .2 });
  const bids = [['₹2.1 CR', 0], ['₹2.6 CR', .2], ['₹3.06 CR', .4]];
  bids.forEach(([s, d], i) => pop(g, t, T.highest + d, 200 + i * 340, 900, q => { paper(q, 260, 140, { ruled: false, seed: 20 + i, tapeOn: false, fill: i === 2 ? '#fff3c4' : '#f6f2e6' }); text(q, L('BOLI', 'BID'), 0, -24, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }); text(q, s, 0, 34, { size: 46, c: i === 2 ? C.green : C.ink, align: 'center' }); }, { rot: (i - 1) * .04 }));
  pop(g, t, T.highest + .7, 540, 1030, q => text(q, L('BEECH KI BOLIYAN SIRF MISAAL', 'EARLIER BIDS ARE ILLUSTRATIVE'), 0, 0, { f: MONO, size: 18, c: C.inkSoft, align: 'center', track: 1 }));
  if (t >= T.theka) ring(g, t, T.theka, 880, 900, 160, 95, { seed: 6, w: 6 });
  pop(g, t, T.theka + .3, 700, 1170, q => stamp(q, L('SABSE OONCHI = THEKA', 'HIGHEST BID WINS'), { size: 36, c: C.green, rot: -.05 }), { thump: true });
}

// ================= 4 · Egmore's contract =================
function b4(g, t) {
  print(g, t, T.egmoreTheka, 'garage', 540, 560, { rot: .02 });
  pop(g, t, T.egmoreTheka + .3, 540, 800, q => text(q, L('MULTI-LEVEL PARKING (PHOTO)', 'MULTI-LEVEL PARKING (PHOTO)'), 0, 0, { f: MONO, size: 16, c: C.inkSoft, align: 'center', track: 1 }));
  pop(g, t, T.c306 - .2, 540, 1060, q => { paper(q, 820, 400, { seed: 4, tapeW: 140 }); text(q, L('EGMORE MLCP · THEKA', 'EGMORE MLCP · CONTRACT'), -370, -140, { f: MONO, size: 26, c: C.ink, track: 2 }); q.fillStyle = C.ink; q.fillRect(-370, -122, 740, 3); }, { rot: -.01 });
  pop(g, t, T.licence, 170, 1000, q => text(q, L('LICENCE FEE / SAAL', 'LICENCE FEE / YEAR'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.c306, 910, 1010, q => text(q, '₹3.06 CR', 0, 0, { size: 64, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, T.five, 170, 1130, q => text(q, L('5 SAAL KA TOTAL', '5-YEAR TOTAL'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.c1625, 910, 1140, q => text(q, '₹16.25 CR', 0, 0, { size: 64, c: C.ink, align: 'right' }), { thump: true });
}

// ================= 5 · break it into a day =================
function b5(g, t) {
  pop(g, t, T.daily, 40, 330, q => navyTab(q, L('ROZ MEIN TODO', 'BREAK IT INTO DAYS')));
  pop(g, t, T.divide, 540, 560, q => text(q, '₹3.06 CR', 0, 0, { size: 90, c: C.ink, align: 'center' }));
  pop(g, t, T.d365, 540, 680, q => text(q, '÷ 365', 0, 0, { size: 90, c: C.inkSoft, align: 'center' }));
  pop(g, t, T.d365 + .3, 540, 730, q => { q.fillStyle = C.ink; q.fillRect(-260, 0, 520, 6); });
  highlight(g, 140, 790, 800, 170, kk(t, T.d84k + .6, .3));
  counter(g, t, T.d84k, .8, 0, 84000, 540, 920, { size: 130, c: C.brick, align: 'center', step: 100 });
  pop(g, t, T.d84k + .7, 540, 1010, q => text(q, L('HAR DIN', 'EVERY DAY'), 0, 0, { f: MONO, size: 30, c: C.ink, align: 'center', track: 4 }));
  hand(g, t, T.profit, L('profit? baad mein', 'profit? later'), 150, 1140, { size: 52, c: C.inkSoft, d: .5 });
  pop(g, t, T.pay, 770, 1240, q => stamp(q, L('PEHLE YE BHARO', 'PAY THIS FIRST'), { size: 46, c: C.red, rot: -.07 }), { thump: true });
}

// ================= 6 · 77 full-day cars just for the rent =================
function b6(g, t) {
  const n = Math.round(clamp((t - T.c77) / 1.1) * 77);
  reg(T.c77, 'fill', { d: 1.1 });
  if (t >= T.cars) for (let i = 0; i < 77; i++) {
    const x = 105 + (i % 9) * 108, y = 430 + Math.floor(i / 9) * 72;
    if (i < n) { g.save(); g.translate(x, y); drawSticker(g, 'carT', 1); g.restore(); }
    else { g.strokeStyle = 'rgba(30,30,30,.15)'; g.lineWidth = 2; g.strokeRect(x - 42, y - 24, 84, 48); }
  }
  pop(g, t, T.c77, 540, 1120, q => text(q, L('77 CARS · PURA DIN', '77 FULL-DAY CARS'), 0, 0, { size: 78, c: C.brick, align: 'center' }), { thump: true });
  pop(g, t, T.rentOnly, 540, 1190, q => text(q, L('= SIRF RAILWAY KA KIRAYA', '= JUST THE RAILWAY RENT'), 0, 0, { f: MONO, size: 28, c: C.ink, align: 'center', track: 2 }));
  [[T.staff, 'STAFF'], [T.bijli, L('BIJLI', 'POWER')], [T.maint, 'MAINTENANCE']].forEach(([a, s], i) => pop(g, t, a, 120 + i * 300, 1300, q => navyTab(q, '+ ' + s, { size: 24, fill: C.inkSoft })));
}

// ================= 7 · the flip line =================
function b7(g, t) {
  pop(g, t, T.flip, 540, 780, q => text(q, L('KAHANI PALATTI HAI', 'THE STORY FLIPS'), 0, 0, { size: 96, c: C.brick, align: 'center' }), { thump: true });
  strokeOn(g, [[150, 830], [540, 820], [930, 834]], kk(t, T.flip + .5, .3), { c: C.ink, w: 7 }); reg(T.flip + .5, 'pen', { d: .3 });
}

// ================= 8 · Bandra: the same spot's rent, +145% =================
function b8(g, t) {
  pop(g, t, T.mumbai, 40, 330, q => navyTab(q, 'MUMBAI · BANDRA TERMINUS'));
  const bar = (y, a, w, col, lbl, v) => {
    if (t < a) return; const u = eo(kk(t, a, .6));
    shadowed(g, () => { g.fillStyle = col; g.fillRect(60, y, w * u, 100); }, { a: .2, blur: 8, y: 4 });
    pop(g, t, a, 60, y - 22, q => text(q, lbl, 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }));
    pop(g, t, a + .3, 84, y + 70, q => text(q, v, 0, 0, { size: 54, c: '#fff' }));
  };
  bar(520, T.b152, 940, C.red, L('NAYA THEKA / SAAL', 'NEW CONTRACT / YEAR'), '₹1.52 CR');
  bar(720, T.l62, 383, C.inkSoft, L('PICHHLA THEKA', 'PREVIOUS CONTRACT'), '₹62 L');
  reg(T.b152, 'fill', { d: .6 }); reg(T.l62, 'fill', { d: .6 });
  pop(g, t, T.p145, 760, 820, q => stamp(q, '+145%', { size: 88, c: C.red, rot: -.08 }), { thump: true });
  pop(g, t, T.wr, 60, 1050, q => text(q, L('WESTERN RAILWAY · 22 PARKINGS', 'WESTERN RAILWAY · 22 LOTS'), 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }));
  pop(g, t, T.w75, 60, 1170, q => text(q, L('₹7.5 CR / SAAL', '₹7.5 CR / YEAR'), 0, 0, { size: 80, c: C.green }), { thump: true });
}

// ================= 9 · the twist: the bid ends up in your parchi =================
function b9(g, t) {
  pop(g, t, T.ulta, 540, 440, q => text(q, L('ULTA HAI.', "IT'S THE OTHER WAY."), 0, 0, { size: LANG === 'en' ? 90 : 140, c: C.brick, align: 'center' }), { thump: true });
  const steps = [[T.auctionBid, L('BOLI ↑', 'BID ↑')], [T.higher, L('KIRAYA ↑', 'RENT ↑')], [T.parchiIn, L('PARCHI ↑', 'SLIP ↑')]];
  steps.forEach(([a, s], i) => { pop(g, t, a, 190 + i * 350, 640, q => { paper(q, 270, 130, { ruled: false, seed: 30 + i, tapeW: 80 }); text(q, s, 0, 16, { size: 46, c: i === 2 ? C.brick : C.ink, align: 'center' }); }); if (i) arrow(g, t, a - .2, 190 + i * 350 - 220, 640, 190 + i * 350 - 140, 640, { c: C.ink, w: 4, bend: 0, d: .2 }); });
  hand(g, t, T.bhaiya, L('bhaiya rate nahi banaate', "the attendant doesn't set it"), 120, 820, { size: 44, c: C.inkSoft, d: .6 });
  print(g, t, T.land, 'stationS', 300, 1120, { rot: -.03 });
  pop(g, t, T.railwayLand, 760, 1140, q => stamp(q, L('ZAMEEN = RAILWAY', 'LAND = RAILWAY'), { size: 44, c: C.navy, rot: -.06 }), { thump: true });
}

// ================= 10 · comment card and the loop =================
function b10(g, t) {
  pop(g, t, T.comment, 540, 520, q => {
    paper(q, 620, 320, { fill: '#fff3c4', ruled: false, seed: 6, tapeW: 140 });
    text(q, L('COMMENT MEIN LIKHO', 'COMMENT ONE WORD'), 0, -80, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: -.02 });
  pop(g, t, T.word, 540, 620, q => text(q, 'PARCHI', 0, 0, { size: 120, c: C.brick, align: 'center' }), { thump: true });
  sticker(g, t, T.loop, 'carS', 300, 1000, { rot: -.03 });
  pop(g, t, T.loop1085, 780, 1040, q => parchi(q, ['STATION', '24 HRS · CAR'], '₹1,085', { w: 320, h: 380 }), { thump: true, rot: .05 });
}

setup({
  boards: [
    { t: 0, label: L('STATION PARKING', 'STATION PARKING'), draw: b1 },
    { t: T.s2, label: 'CHENNAI', draw: b2 },
    { t: T.s3, label: 'e-AUCTION', draw: b3, wipe: 'up' },
    { t: T.s4, label: 'EGMORE', draw: b4 },
    { t: T.s5, label: L('HISAAB', 'THE MATHS'), draw: b5, wipe: 'up' },
    { t: T.s6, label: L('HISAAB', 'THE MATHS'), draw: b6 },
    { t: T.s7, label: L('TWIST', 'TWIST'), draw: b7, wipe: 'up' },
    { t: T.s8, label: 'MUMBAI', draw: b8 },
    { t: T.s9, label: L('SEEDHI BAAT', 'BOTTOM LINE'), draw: b9, wipe: 'up' },
    { t: T.s10, label: 'COMMENT', draw: b10 },
  ],
  tally: {
    rows: [
      { k: L('PARCHI:', 'SLIP:'), v: [[0, '?', C.ink], [T.r1085, '₹1,085', C.red]] },
      { k: L('KIRAYA/DIN:', 'RENT/DAY:'), v: [[0, '?', C.ink], [T.d84k + .8, '₹84K', C.red]] },
    ],
    ring: { t: T.d84k + 1.2, row: 1 },
  },
  source: 'DT NEXT (EGMORE) · WESTERN RLY (BANDRA) · 77 CARS = ILLUSTRATION',
});
