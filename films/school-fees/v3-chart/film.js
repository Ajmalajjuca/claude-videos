// School fees, variant 3 "DATA DESK": the same voice and story told with charts.
// Hook = a donut of the fee · spec sheet · a waterfall bar chart of one child's fee · the chart under Papa's magnifier
// · a rule table + an enrolment line chart · two lines compared (fees vs land). Data-board style (kit.js).
import {
  setup, kitInit, ST, C, HEAD, MONO, HAND, W, H, canvas, bakeSticker, bakePrint, loadImg, reg, box, clamp, eo, eio, kk,
  pop, slide, sticker, print, drawSticker, text, measure, typed, counter, hand, strokeOn, line, ring, strike, tick, cross,
  arrow, tape, paper, navyTab, stamp, highlight, bubble, shadowed,
} from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

let CHART = null;                                   // the finished waterfall card, baked once for the Papa board
export async function init() {
  await kitInit();
  const names = ['classroom', 'owner', 'house', 'campus', 'teacher', 'bus', 'gen', 'beakers', 'hammer', 'bank', 'magnifier', 'land', 'papa'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.classroom = bakePrint(I.classroom, 640, 400); ST.classMini = bakePrint(I.classroom, 150, 100, { border: 8 });
  ST.house = bakePrint(I.house, 360, 230); ST.campus = bakePrint(I.campus, 450, 290);
  ST.bank = bakePrint(I.bank, 150, 100, { border: 8 }); ST.land = bakePrint(I.land, 440, 270);
  ST.owner = bakeSticker(I.owner, 240); ST.papa = bakeSticker(I.papa, 360); ST.teacher = bakeSticker(I.teacher, 118);
  ST.bus = bakePrint(I.bus, 160, 84, { border: 7, fx: .55, fy: .5 }); ST.gen = bakePrint(I.gen, 74, 56, { border: 5, fx: .6, fy: .4 }); ST.beakers = bakeSticker(I.beakers, 64, { edge: 5 });
  ST.hammer = bakeSticker(I.hammer, 70, { edge: 5 }); ST.magnifier = bakeSticker(I.magnifier, 260);
  const [c, q] = canvas(W, H); drawChart(q, 1e6); CHART = c;
}

// ================= BOARD 1 · hook: the whole fee as a donut (cream) =================
function donut(g, t, cx, cy, r, w) {
  pop(g, t, 2.0, cx, cy, q => { q.strokeStyle = 'rgba(30,30,30,.1)'; q.lineWidth = w; q.beginPath(); q.arc(0, 0, r, 0, 6.283); q.stroke(); });
  reg(2.6, 'tick', { d: .8 });
  const u = eo(kk(t, 2.6, .8)); if (u <= 0) return;
  shadowed(g, () => { g.strokeStyle = C.green; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + u * 6.283); g.stroke(); }, { a: .2, blur: 10, y: 4 });
}
function b1(g, t) {
  print(g, t, .58, 'classroom', 400, 480, { rot: -.02 });
  pop(g, t, 1.36, 80, 735, q => text(q, 'HAR BACCHE SE  ↓', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 2 }));
  donut(g, t, 300, 990, 185, 46);
  pop(g, t, 3.2, 300, 945, q => text(q, '100%', 0, 0, { f: MONO, size: 24, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 2.96, 300, 1008, q => text(q, '₹1,00,000', 0, 0, { size: 46, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, 3.58, 300, 1238, q => text(q, 'SAALANA FEES', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 3 }));
  sticker(g, t, 4.68, 'owner', 835, 865);
  pop(g, t, 5.36, 745, 1095, q => navyTab(q, 'MAALIK', { size: 26 }));
  arrow(g, t, 5.74, 470, 905, 690, 850, { c: C.red, w: 6, bend: -.2, dash: true });
  print(g, t, 6.38, 'house', 725, 1252, { rot: .025 });
  ring(g, t, 6.5, 725, 1250, 215, 132, { seed: 2 });
  hand(g, t, 6.62, 'ghar?', 470, 1318, { size: 64, d: .4, align: 'right' });
}

// ================= BOARD 2 · maan lo: the spec sheet (charcoal) =================
function b2(g, t) {
  pop(g, t, 7.85, 40, 300, q => navyTab(q, 'MAAN LO', { fill: C.yellow, c: C.ink }));
  hand(g, t, 8.2, 'ek example', 270, 312, { size: 40, c: '#e9e4da', d: .45 });
  const X = 540, Y = 990;
  pop(g, t, 8.38, X, Y, q => {
    paper(q, 960, 660, { ruled: false, seed: 5, tapeW: 150 });
    text(q, 'SPEC SHEET · NAYA SCHOOL', -430, -262, { f: MONO, size: 24, c: C.ink, track: 3 });
    q.fillStyle = C.ink; q.fillRect(-430, -244, 860, 3);
    q.save(); q.strokeStyle = 'rgba(30,30,30,.25)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    for (const y of [-110, 22, 158]) { q.beginPath(); q.moveTo(-430, y); q.lineTo(430, y); q.stroke(); } q.restore();
    [['SHEHAR', -162], ['LAGAAYE', -36], ['SEATS', 92], ['BOARD', 230]].forEach(([s, y]) => text(q, s, -430, y, { f: MONO, size: 24, c: C.inkSoft, track: 2 }));
  }, { dy: 10 });
  typed(g, t, 9.02, 'TIER-2 SHEHAR', X - 160, Y - 158, { size: 50, c: C.ink }, 24);
  typed(g, t, 9.9, '₹20 CRORE', X - 160, Y - 26, { size: 88, c: C.brick }, 20);
  line(g, t, 11.0, [[X - 156, Y - 8], [X + 100, Y - 12], [X + 380, Y - 6]], { c: C.red, w: 7, d: .3 });
  // seats: count to 1,500 while a capacity bar fills
  counter(g, t, 11.52, 1.3, 0, 1500, X - 160, Y + 96, { pre: '', suf: ' SEATS', step: 10, size: 50, c: C.ink });
  reg(11.52, 'fill', { d: 1.3 });
  if (t >= 11.52) {
    const u = eo(kk(t, 11.52, 1.3)), bx = X - 160, bw = 580;
    g.fillStyle = 'rgba(30,30,30,.1)'; g.fillRect(bx, Y + 118, bw, 18);
    g.fillStyle = C.mustard; g.fillRect(bx, Y + 118, bw * u, 18);
  }
  pop(g, t, 13.3, X + 10, Y + 216, q => stamp(q, 'CBSE', { size: 50, c: C.green, rot: -.1 }), { thump: true });
  print(g, t, 14.04, 'campus', 765, 470, { rot: .03 });
}

// ================= BOARD 3 · the waterfall (cream) =================
const CX = [235, 410, 585, 760, 935], BW = 130, Y0 = 960, PX = 4.6;      // ₹ thousands → y
const YV = v => Y0 - PX * v;
const BARS = [
  { lo: 0, hi: 100, a: 17.08, c: C.green, lab: '₹1,00,000', ly: YV(100) - 14 },
  { lo: 45, hi: 100, a: 20.72, c: C.red, down: true, lab: '−₹55,000', ly: YV(45) + 40 },
  { lo: 20, hi: 45, a: 27.74, c: C.red, down: true, lab: '−₹25,000', ly: YV(20) + 40 },
  { lo: 8, hi: 20, a: 33.46, c: C.red, down: true, lab: '−₹12,000', ly: YV(20) - 14 },
  { lo: 0, hi: 8, a: 36.54, c: C.green, lab: '₹8,000', ly: YV(8) - 14 },
];
const CATS = [[16.74, 'FEES', ''], [19.62, 'STAFF', 'SALARY'], [24.76, 'BUS·BIJLI', 'LABS·MAINT.'], [31.92, 'BUILDING', 'LOAN EMI'], [36.22, 'BACHA', '']];
function drawChart(g, t) {
  pop(g, t, 16.2, 540, 790, q => {
    paper(q, 1010, 860, { ruled: false, seed: 3, tapeW: 160 });
    text(q, 'EK BACCHA · 1 SAAL', -470, -362, { f: MONO, size: 22, c: C.ink, track: 2 });
    text(q, 'FEES KAHAN JAATI HAI?', 470, -362, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-470, -346, 940, 3);
  }, { dy: 8 });
  // axis + gridlines
  reg(16.5, 'pen', { d: .3 });
  if (t >= 16.5) {
    const u = eo(kk(t, 16.5, .3));
    g.save(); g.globalAlpha *= u;
    [0, 25, 50, 75, 100].forEach(v => {
      g.strokeStyle = v ? 'rgba(30,30,30,.12)' : 'rgba(30,30,30,.7)'; g.lineWidth = v ? 1.5 : 3; g.setLineDash(v ? [6, 8] : []);
      g.beginPath(); g.moveTo(150, YV(v)); g.lineTo(150 + 860 * u, YV(v)); g.stroke();
      text(g, v === 100 ? '₹1L' : v ? `₹${v}K` : '₹0', 140, YV(v) + 7, { f: MONO, size: 18, c: C.inkSoft, align: 'right' });
    });
    g.setLineDash([]); g.restore();
  }
  CATS.forEach(([a, l1, l2], i) => pop(g, t, a, CX[i], 992, q => { text(q, l1, 0, 0, { f: MONO, size: 18, c: C.ink, align: 'center', track: 1 }); if (l2) text(q, l2, 0, 22, { f: MONO, size: 18, c: C.ink, align: 'center', track: 1 }); }, { dy: 6 }));
  BARS.forEach((b, i) => {
    reg(b.a, 'bar', { i });
    if (t < b.a) return;
    const u = eo(kk(t, b.a, .4)), top = YV(b.hi), bot = YV(b.lo), h = (bot - top) * u, x = CX[i] - BW / 2;
    shadowed(g, () => { g.fillStyle = b.c; if (b.down) g.fillRect(x, top, BW, h); else g.fillRect(x, bot - h, BW, h); }, { a: .22, blur: 8, y: 4 });
    // dashed connector from the previous bar's level
    if (i) { g.save(); g.strokeStyle = 'rgba(30,30,30,.55)'; g.lineWidth = 2.5; g.setLineDash([7, 6]); const lv = YV(b.down ? b.hi : b.hi); g.beginPath(); g.moveTo(CX[i - 1] + BW / 2, lv); g.lineTo(CX[i - 1] + BW / 2 + (CX[i] - CX[i - 1] - BW) * u, lv); g.stroke(); g.restore(); }
  });
  BARS.forEach((b, i) => pop(g, t, b.a + .28, CX[i], b.ly, q => text(q, b.lab, 0, 0, { size: b.c === C.red ? 32 : 34, c: b.c, align: 'center' }), { thump: b.c === C.red, dy: 6 }));
  // what each bar is: a picture under its column
  print(g, t, 17.66, 'classMini', CX[0], 1110, { rot: -.03 });
  sticker(g, t, 18.88, 'teacher', CX[1], 1108);
  print(g, t, 25.02, 'bus', CX[2], 1082, { from: .7, rot: -.02, tapeOn: false });
  print(g, t, 25.7, 'gen', CX[2] - 62, 1170, { from: .7, rot: .04, tapeOn: false });
  sticker(g, t, 26.36, 'beakers', CX[2] + 4, 1170, { from: .7 });
  sticker(g, t, 26.98, 'hammer', CX[2] + 66, 1172, { from: .7, rot: -.4 });
  print(g, t, 32.26, 'bank', CX[3], 1110, { rot: .03 });
}
const LEFT = [{ v: '₹45,000', a: 23.0, end: 30.04, c: C.green }, { v: '₹20,000', a: 30.36, end: 36.22, c: C.green }, { v: '₹8,000', a: 36.54, end: 1e9, c: C.red }];
function b3(g, t) {
  pop(g, t, 15.95, 40, 300, q => navyTab(q, 'EK BACCHE KI FEES · WATERFALL'));
  drawChart(g, t);
  // the hero under the chart: what is left in hand
  pop(g, t, 22.34, 60, 1246, q => text(q, 'AB HAATH MEIN', 0, 0, { f: MONO, size: 26, c: C.ink, track: 3 }));
  LEFT.forEach((L, i) => {
    const next = LEFT[i + 1], last = !next;
    if (last) highlight(g, 50, 1276, measure(g, L.v, HEAD, 92) + 24, 92, kk(t, 36.72, .22));
    if (next && t >= next.a) { reg(L.a, 'stamp'); if (L.end < 1e9) reg(L.end, 'strike'); return; }
    pop(g, t, L.a, 60, 1350, q => text(q, L.v, 0, 0, { size: 92, c: L.c }), { thump: true });
    if (L.end < 1e9) { if (t >= L.end) { const wv = measure(g, L.v, HEAD, 92); strike(g, t, L.end, 54, 1320, 70 + wv, 1316, { c: C.red, w: 9 }); } else reg(L.end, 'strike'); }
  });
  if (t >= 36.9) { const wv = measure(g, '₹8,000', HEAD, 92); ring(g, t, 36.9, 60 + wv / 2, 1322, wv / 2 + 46, 56, { seed: 5, w: 7 }); }
  else reg(36.9, 'pen', { d: .4 });
  ring(g, t, 37.0, CX[4], YV(4) - 12, 82, 70, { seed: 6, w: 5 });
  hand(g, t, 35.72, 'sirf!', 470, 1340, { size: 60, d: .35 });
}

// ================= BOARD 4 · Papa looks closer (pale blue) =================
function b4(g, t) {
  // the finished chart shrinks to the upper left
  reg(37.45, 'slide', { d: .5 });
  slide(g, t, 37.45, .5, 540, 790, 290, 560, q => q.drawImage(CHART, -540, -790), { s0: 1, s1: .5 });
  pop(g, t, 37.62, 40, 300, q => navyTab(q, 'PAPA KA SAWAAL'));
  sticker(g, t, 37.84, 'papa', 830, 640);
  pop(g, t, 38.1, 830, 990, q => text(q, 'PAPA', 0, 0, { size: 44, align: 'center' }));
  // magnifier over the tiny last bar (mini chart: x = 290 + (935-540)/2, y = 560 + (YV(4)-790)/2)
  sticker(g, t, 38.42, 'magnifier', 566, 619, { rot: Math.PI + .3 });
  // what Papa sees through the lens: the last bar, bigger
  if (t >= 38.6) {
    g.save(); g.globalAlpha *= eo(kk(t, 38.6, .25)); g.beginPath(); g.arc(487, 630, 58, 0, 6.283); g.clip();
    g.fillStyle = C.note; g.fillRect(420, 560, 140, 140); g.translate(487, 630); g.scale(.85, .85); g.drawImage(CHART, -935, -922); g.restore();
  }
  pop(g, t, 39.2, 320, 1035, q => bubble(q, 540, 290, 300, -230));
  hand(g, t, 39.38, 'Matlab', 90, 975, { size: 58, c: C.ink, d: .3, rot: 0 });
  hand(g, t, 39.68, '₹8,000 hi', 90, 1060, { size: 70, c: C.brick, d: .5, rot: 0 });
  hand(g, t, 40.72, 'bache?', 90, 1140, { size: 58, c: C.ink, d: .35, rot: 0 });
  hand(g, t, 41.54, 'Haan...', 650, 1195, { size: 58, c: C.ink, d: .3 });
  pop(g, t, 42.18, 540, 1342, q => text(q, 'ULTA HAI.', 0, 0, { size: 150, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 42.6, [[150, 1372], [540, 1364], [930, 1374]], { c: C.ink, w: 7, d: .25 });
}

// ================= BOARD 5 · the rule table + the slow years (charcoal) =================
function b5(g, t) {
  pop(g, t, 43.2, 40, 300, q => navyTab(q, 'KANOON KYA KEHTA HAI', { fill: C.yellow, c: C.ink }));
  const X = 540, Y = 640;
  pop(g, t, 43.72, X, Y, q => {
    paper(q, 960, 430, { ruled: false, seed: 7, tapeW: 140 });
    text(q, 'TRUST DEED · NIYAM', -440, -140, { size: 36, c: C.ink });
    q.fillStyle = C.ink; q.fillRect(-440, -122, 880, 3);
  }, { rot: -.012 });
  g.save(); g.translate(X, Y); g.rotate(-.012);
  pop(g, t, 45.04, 300, -150, q => stamp(q, 'NON-PROFIT', { size: 34, c: C.green, rot: -.08 }), { thump: true });
  hand(g, t, 45.7, 'Trust / Society chalata hai', -440, -70, { size: 38, c: C.navy, d: .5, rot: 0 });
  pop(g, t, 46.12, 0, -16, q => { text(q, 'PAISA KAHAN JAAYE?', -440, 0, { f: MONO, size: 20, c: C.inkSoft, track: 2 }); text(q, 'ALLOWED?', 440, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 2 }); }, { dy: 6 });
  pop(g, t, 46.86, -440, 58, q => text(q, 'PROFIT → MAALIK KI JEB', 0, 0, { size: 36, c: C.ink }), { dy: 6 });
  cross(g, t, 47.62, 380, 44, 26, { c: C.red });
  pop(g, t, 47.92, -440, 142, q => text(q, 'PAISA → SCHOOL MEIN WAPAS', 0, 0, { size: 36, c: C.ink }), { dy: 6 });
  tick(g, t, 48.16, 380, 130, 46);
  g.restore();
  // enrolment line chart, drawn on the board
  pop(g, t, 49.32, 60, 965, q => text(q, '800', 0, 0, { size: 76, c: C.white }));
  pop(g, t, 50.16, 60 + measure(g, '800', HEAD, 76) + 14, 965, q => text(q, '– 1,000 BACCHE', 0, 0, { size: 76, c: C.white }));
  pop(g, t, 51.16, 60, 1012, q => text(q, 'JUTAANE MEIN', 0, 0, { f: MONO, size: 24, c: C.grey, track: 3 }));
  const base = 1318, top = 1070, Yc = v => base - (base - top) * v / 1500, PXs = [200, 390, 580, 770, 960];
  reg(50.56, 'pop');
  if (t >= 50.56) {
    const u = kk(t, 50.56, .3);
    g.save(); g.globalAlpha *= u;
    g.fillStyle = 'rgba(255,216,141,.22)'; g.fillRect(110, Yc(1000), 890, Yc(800) - Yc(1000)); g.strokeStyle = 'rgba(255,216,141,.6)'; g.lineWidth = 2; g.setLineDash([6, 6]); g.strokeRect(110, Yc(1000), 890, Yc(800) - Yc(1000)); g.setLineDash([]);
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2.5; g.setLineDash([10, 9]);
    g.beginPath(); g.moveTo(110, Yc(1500)); g.lineTo(1000, Yc(1500)); g.stroke(); g.setLineDash([]);
    text(g, '1,500 SEATS', 1000, Yc(1500) - 12, { f: MONO, size: 20, c: '#cfcac0', align: 'right', track: 2 });
    g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(110, base, 890, 3); g.restore();
  }
  const vals = [200, 400, 600, 800, 1000], at = [51.54, 51.78, 52.0, 52.24, 52.5];
  vals.forEach((v, i) => {
    reg(at[i], 'bar', { i });
    if (t < at[i]) return;
    const u = eo(kk(t, at[i], .22));
    if (i) strokeOn(g, [[PXs[i - 1], Yc(vals[i - 1])], [PXs[i], Yc(v)]], u, { c: C.yellow, w: 6 });
    g.save(); g.globalAlpha *= u; g.fillStyle = i === 4 ? C.yellow : C.white; g.beginPath(); g.arc(PXs[i], Yc(v), 11, 0, 6.283); g.fill(); g.restore();
    text(g, `SAAL ${i + 1}`, PXs[i], base + 32, { f: MONO, size: 20, c: '#cfcac0', align: 'center', track: 1, alpha: u });
  });
  hand(g, t, 52.24, '~5 saal!', 520, 1046, { size: 60, c: C.red, d: .35 });
  ring(g, t, 52.68, PXs[4], Yc(1000), 62, 50, { seed: 8, w: 6 });
}

// ================= BOARD 6 · two lines compared: fees vs land (mint) =================
function b6(g, t) {
  pop(g, t, 53.66, 40, 300, q => navyTab(q, 'ASLI WEALTH'));
  const X = 540, Y = 740;
  pop(g, t, 54.04, X, Y, q => {
    paper(q, 960, 520, { ruled: false, seed: 11, tapeW: 140 });
    text(q, 'KAMAAI KAHAN SE BANTI HAI?', -440, -205, { f: MONO, size: 22, c: C.ink, track: 2 });
    q.fillStyle = C.ink; q.fillRect(-440, -188, 880, 3);
    q.strokeStyle = 'rgba(30,30,30,.7)'; q.lineWidth = 3; q.beginPath(); q.moveTo(-400, -160); q.lineTo(-400, 190); q.lineTo(420, 190); q.stroke();
    text(q, 'SAAL →', 420, 224, { f: MONO, size: 18, c: C.inkSoft, align: 'right', track: 2 });
    text(q, '₹', -430, -140, { f: MONO, size: 22, c: C.inkSoft, align: 'center' });
  }, { dy: 8 });
  g.save(); g.translate(X, Y);
  // the fee surplus: flat
  line(g, t, 54.34, [[-400, 150], [-100, 146], [200, 140], [400, 136]], { c: '#7d776c', w: 6, d: .5 });
  pop(g, t, 54.6, 400, 112, q => text(q, 'FEES SE BACHAT', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 }));
  strike(g, t, 55.02, 170, 104, 404, 100, { c: C.red, w: 6 });
  hand(g, t, 55.1, 'nahi!', -330, 90, { size: 52, d: .3 });
  // the land value: rising
  const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40; pts.push([-400 + f * 810, 150 - f * f * 310 - Math.sin(f * 12) * 5 * (1 - f)]); }
  reg(56.78, 'rise', { d: .8 }); strokeOn(g, pts, kk(t, 56.78, .8), { c: C.green, w: 9 });
  if (t > 57.55) { const [x1, y1] = pts[40], [x0, y0] = pts[37], a = Math.atan2(y1 - y0, x1 - x0); strokeOn(g, [[x1 - Math.cos(a - .5) * 32, y1 - Math.sin(a - .5) * 32], [x1, y1], [x1 - Math.cos(a + .5) * 32, y1 - Math.sin(a + .5) * 32]], 1, { c: C.green, w: 9 }); }
  pop(g, t, 57.14, 330, -150, q => text(q, 'ZAMEEN KI KEEMAT', 0, 0, { f: MONO, size: 22, c: C.green, align: 'right', track: 1 }));
  g.restore();
  // the campus land, marked out as a plot
  print(g, t, 55.6, 'land', 285, 1185, { rot: -.02 });
  g.save(); g.setLineDash([16, 11]); line(g, t, 56.14, [[105, 1095], [465, 1085], [470, 1285], [100, 1290], [105, 1095]], { c: C.navy, w: 5, d: .45 }); g.restore();
  pop(g, t, 56.3, 540, 1100, q => navyTab(q, 'CAMPUS KI ZAMEEN', { size: 24 }));
  pop(g, t, 57.14, 545, 1215, q => text(q, 'ZAMEEN KI', 0, 0, { size: 64, c: C.green }), { thump: true });
  pop(g, t, 57.3, 545, 1295, q => text(q, 'KEEMAT ↑', 0, 0, { size: 64, c: C.green }), { thump: true });
}

setup({ bg: null,
  boards: [
    { t: 0, bg: 'cream', label: 'DATA: SCHOOL FEES', dark: false, draw: b1 },
    { t: 7.62, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2 },
    { t: 15.72, bg: 'cream', label: '02 · WATERFALL', dark: false, draw: b3 },
    { t: 37.3, bg: 'blue', label: '03 · PAPA KA SAWAAL', dark: false, draw: b4 },
    { t: 42.95, bg: 'charcoal', label: '04 · KANOON', dark: true, draw: b5 },
    { t: 53.45, bg: 'mint', label: '05 · ASLI WEALTH', dark: false, draw: b6 },
  ],
});
