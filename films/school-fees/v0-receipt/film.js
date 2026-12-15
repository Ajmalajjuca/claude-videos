// School fees, version 0 "RECEIPT": the original storyboard. The working is shown like a fee receipt, line by line;
// the money left in hand is the hero number, struck and rewritten as each cost lands; who takes the money sits in a
// right-hand column. Every time below is a word onset from ../audio/words.json.
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg,
  pop, sticker, print, text, measure, typed, hand, strokeOn, ring, strike, arrow, paper, priceTag, navyTab, stamp, highlight, shadowed } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // every picture is a real photo (see CREDITS.txt), cut out with engine/tools/cut.py; img/ links into library/
  const names = ['school_photo', 'city_photo', 'bus', 'houseK', 'owner', 'papa', 'teacherW', 'child', 'bulb', 'flask', 'spanner'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.school1 = bakePrint(I.school_photo, 660, 440); ST.school2 = bakePrint(I.school_photo, 390, 260); ST.school3 = bakePrint(I.school_photo, 640, 426);
  ST.city = bakePrint(I.city_photo, 440, 290);
  ST.bus = bakeSticker(I.bus, 300); ST.house = bakeSticker(I.houseK, 330);
  ST.owner = bakeSticker(I.owner, 225); ST.papa = bakeSticker(I.papa, 440); ST.teacher = bakeSticker(I.teacherW, 92);
  ST.child = bakeSticker(I.child, 175); ST.bulb = bakeSticker(I.bulb, 70, { edge: 5 });
  ST.flask = bakeSticker(I.flask, 70, { edge: 5 }); ST.spanner = bakeSticker(I.spanner, 120, { edge: 5 });
}

// ================= BOARD 1 · hook (cream) =================
function b1(g, t) {
  print(g, t, .5, 'school1', 540, 560, { rot: -.02 });
  sticker(g, t, 1.36, 'child', 125, 875);
  pop(g, t, 1.5, 110, 1018, q => text(q, 'HAR BACCHA', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 2.62, 600, 920, q => priceTag(q, '₹1,00,000', { size: 70, sub: 'HAR SAAL' }), { thump: true, rot: -.05 });
  pop(g, t, 3.58, 600, 825, q => text(q, 'SAALANA FEES', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 3 }));
  sticker(g, t, 4.68, 'owner', 300, 1160);
  pop(g, t, 5.36, 425, 1305, q => navyTab(q, 'MAALIK', { size: 26 }));
  arrow(g, t, 5.74, 690, 995, 800, 1080, { c: C.red, w: 6, bend: -.25, dash: true });
  sticker(g, t, 6.3, 'house', 860, 1200);
  ring(g, t, 6.4, 860, 1200, 190, 160, { seed: 2 });
  hand(g, t, 6.62, 'ghar?', 505, 1190, { size: 64, d: .4 });
}

// ================= BOARD 2 · maan lo (charcoal) =================
function b2(g, t) {
  pop(g, t, 7.85, 40, 300, q => navyTab(q, 'MAAN LO', { fill: C.yellow, c: C.ink }));
  hand(g, t, 8.2, 'ek example', 270, 312, { size: 40, c: '#e9e4da', d: .45 });
  print(g, t, 8.66, 'city', 280, 530, { rot: -.03 });
  pop(g, t, 9.02, 80, 712, q => navyTab(q, 'TIER-2 SHEHAR', { size: 24 }));
  print(g, t, 13.1, 'school2', 820, 530, { rot: .03 });
  pop(g, t, 13.3, 860, 712, q => stamp(q, 'CBSE', { size: 50, c: '#36b36e', rot: -.14 }), { thump: true });
  pop(g, t, 10.9, 60, 778, q => text(q, 'LAGAAYE', 0, 0, { f: MONO, size: 26, c: '#a9a59c', track: 3 }));
  typed(g, t, 9.9, '₹20 CRORE', 54, 890, { size: 124, c: C.white }, 22);
  strokeOn(g, [[60, 918], [400, 912], [700, 920]], kk(t, 11.0, .3), { c: C.red, w: 8 }); reg(11.0, 'pen', { d: .3 });
  // the seats: 60 x 25 = 1,500 squares, filled row by row while the voice says "1500 seats"
  const ta = 11.5, tb = 12.9, n = Math.round(clamp((t - ta) / (tb - ta)) * 1500);
  reg(ta, 'fill', { d: tb - ta });
  if (t >= ta - .1) {
    const cnt = Math.round(n / 10) * 10;
    text(g, `${cnt.toLocaleString('en-IN')} SEATS`, 60, 1005, { size: 64, c: n >= 1500 ? C.yellow : C.white });
    const x0 = 96, y0 = 1040, s = 14.8;
    for (let i = 0; i < 1500; i++) {
      const cx = x0 + (i % 60) * s, cy = y0 + Math.floor(i / 60) * s;
      g.fillStyle = i < n ? C.yellow : 'rgba(255,255,255,.08)'; g.fillRect(cx, cy, s - 3.5, s - 3.5);
    }
  }
}

// ================= BOARD 3 · one child's fee, line by line (cream) =================
const ROWS = [
  { y: 575, a: 16.74, amt: 17.08, l1: 'SAALANA FEES', l2: '', v: '₹1,00,000', c: C.ink },
  { y: 690, a: 18.88, amt: 20.72, l1: 'TEACHERS + STAFF', l2: 'SALARY', v: '−₹55,000', c: C.red },
  { y: 805, a: 24.76, amt: 27.74, l1: 'BUS · BIJLI · LABS', l2: 'MAINTENANCE', v: '−₹25,000', c: C.red },
  { y: 920, a: 31.92, amt: 33.46, l1: 'BUILDING LOAN', l2: 'EMI', v: '−₹12,000', c: C.red },
];
const LEFT = [{ v: '₹45,000', a: 23.0, end: 30.04 }, { v: '₹20,000', a: 30.36, end: 36.22 }, { v: '₹8,000', a: 36.54, end: 1e9 }];
function b3(g, t) {
  pop(g, t, 15.95, 40, 300, q => navyTab(q, 'EK BACCHE KI FEES'));
  pop(g, t, 16.2, 370, 760, q => {
    paper(q, 650, 640, { seed: 3, tapeW: 150 });
    text(q, 'FEE RECEIPT', -295, -262, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, '1 BACCHA · 1 SAAL', 295, -262, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-295, -244, 590, 3);
  }, { rot: -.01 });
  g.save(); g.translate(370, 760); g.rotate(-.01); g.translate(-370, -760);
  for (const r of ROWS) {
    pop(g, t, r.a, 75, r.y, q => { text(q, r.l1, 0, r.l2 ? -6 : 8, { f: MONO, size: 24, c: C.ink, track: 1 }); if (r.l2) text(q, r.l2, 0, 24, { f: MONO, size: 24, c: C.ink, track: 1 }); }, { dy: 6 });
    pop(g, t, r.amt, 665, r.y + 16, q => text(q, r.v, 0, 0, { size: 46, c: r.c, align: 'right' }), { thump: r.c === C.red });
  }
  pop(g, t, 22.3, 370, 990, q => { q.strokeStyle = C.ink; q.lineWidth = 3; q.setLineDash([12, 9]); q.beginPath(); q.moveTo(-295, 0); q.lineTo(295, 0); q.stroke(); });
  pop(g, t, 22.34, 75, 1040, q => text(q, 'AB HAATH MEIN  ↓', 0, 0, { f: MONO, size: 28, c: C.green, track: 2 }));
  g.restore();
  // the hero: what is left in hand, struck and rewritten as each cost lands
  const histW = measure(g, '₹45,000', HEAD, 50) + 40;
  LEFT.forEach((L, i) => {
    const last = i === LEFT.length - 1;
    const gone = L.end < 1e9 ? eo(kk(t, L.end + .17, .24)) : 0;   // struck values shrink into a history row
    const size = 136 - 86 * gone, x = 60 + i * histW * gone, y = 1240 + 80 * gone;
    if (last) highlight(g, 50, 1132, measure(g, L.v, HEAD, 136) + 22, 136, kk(t, 36.72, .22));
    pop(g, t, L.a, x, y, q => text(q, L.v, 0, 0, { size, c: gone > 0 ? '#8a8378' : last ? C.red : C.green }), { thump: true });
    if (L.end < 1e9 && t >= L.end) { const wv = measure(g, L.v, HEAD, size); strike(g, t, L.end, x - 6, y - size * .33, x + wv + 8, y - size * .36, { c: C.red, w: 9 - 5 * gone }); }
    else if (L.end < 1e9) reg(L.end, 'strike');
  });
  if (t >= 36.9) { const wv = measure(g, '₹8,000', HEAD, 136); ring(g, t, 36.9, 60 + wv / 2, 1195, wv / 2 + 60, 100, { seed: 5, w: 7 }); }
  hand(g, t, 35.72, 'sirf!', 560, 1048, { size: 50, d: .35 });
  // right column: who takes the money
  sticker(g, t, 18.88, 'teacher', 885, 545);
  pop(g, t, 19.24, 885, 748, q => text(q, 'TEACHERS + STAFF', 0, 0, { f: MONO, size: 20, c: C.ink, align: 'center', track: 1 }));
  sticker(g, t, 25.02, 'bus', 880, 835);
  sticker(g, t, 25.7, 'bulb', 765, 1015, { from: .7 });
  sticker(g, t, 26.36, 'flask', 865, 1015, { from: .7 });
  sticker(g, t, 26.98, 'spanner', 985, 1015, { from: .7 });
  pop(g, t, 32.26, 885, 1185, q => {
    paper(q, 270, 160, { fill: '#e6eef3', ruled: false, seed: 9, tapeW: 80 });
    text(q, 'BANK', -115, -30, { f: MONO, size: 24, c: C.navy, track: 3 });
    text(q, 'LOAN EMI', -115, 8, { f: MONO, size: 22, c: C.ink, track: 1 });
    text(q, '₹12,000 / BACCHA', -115, 48, { f: MONO, size: 20, c: C.brick });
  }, { rot: .03 });
}

// ================= BOARD 4 · Papa's question (pale blue) =================
function b4(g, t) {
  pop(g, t, 37.55, 40, 300, q => navyTab(q, 'PAPA KA SAWAAL'));
  sticker(g, t, 37.6, 'papa', 290, 690);
  pop(g, t, 37.9, 290, 1010, q => text(q, 'PAPA', 0, 0, { size: 44, align: 'center' }));
  pop(g, t, 38.68, 790, 600, q => paper(q, 470, 330, { fill: '#fff3c4', ruled: false, seed: 6 }), { rot: .03 });
  g.save(); g.translate(790, 600); g.rotate(.03);
  hand(g, t, 39.38, 'Matlab', -200, -60, { size: 64, c: C.ink, d: .3, rot: 0 });
  hand(g, t, 39.68, '₹8,000 hi', -200, 25, { size: 70, c: C.brick, d: .5, rot: 0 });
  hand(g, t, 40.72, 'bache?', -200, 110, { size: 64, c: C.ink, d: .35, rot: 0 });
  g.restore();
  arrow(g, t, 38.9, 470, 520, 560, 560, { c: C.ink, w: 4, bend: -.3, d: .25 });
  hand(g, t, 41.54, 'Haan...', 610, 1075, { size: 60, c: C.ink, d: .3 });
  pop(g, t, 42.18, 540, 1235, q => text(q, 'ULTA HAI.', 0, 0, { size: 150, c: C.brick, align: 'center' }), { thump: true });
  strokeOn(g, [[150, 1270], [540, 1262], [930, 1272]], kk(t, 42.6, .25), { c: C.ink, w: 7 }); reg(42.6, 'pen', { d: .25 });
}

// ================= BOARD 5 · the law, and the slow years (charcoal) =================
function b5(g, t) {
  pop(g, t, 43.2, 40, 300, q => navyTab(q, 'KANOON KYA KEHTA HAI', { fill: C.yellow, c: C.ink }));
  pop(g, t, 43.72, 300, 590, q => {
    paper(q, 500, 400, { seed: 7, tapeW: 130 });
    text(q, 'TRUST DEED', -220, -128, { size: 40, c: C.ink });
    q.fillStyle = C.ink; q.fillRect(-220, -112, 440, 3);
    text(q, 'SCHOOL KAUN CHALATA HAI:', -220, -60, { f: MONO, size: 20, c: C.inkSoft });
    text(q, 'TYPE:', -220, 46, { f: MONO, size: 20, c: C.inkSoft });
  }, { rot: -.025 });
  g.save(); g.translate(300, 590); g.rotate(-.025);
  hand(g, t, 45.7, 'Trust / Society', -220, -12, { size: 46, c: C.navy, d: .45, rot: 0 });
  pop(g, t, 45.04, 10, 105, q => stamp(q, 'NON-PROFIT', { size: 46, c: C.green, rot: -.1 }), { thump: true });
  g.restore();
  // flow: fees -> owner, blocked
  pop(g, t, 47.0, 820, 420, q => priceTag(q, 'FEES', { size: 44 }));
  arrow(g, t, 47.32, 820, 475, 820, 655, { c: '#e9e4da', w: 6, bend: 0, d: .3 });
  pop(g, t, 47.42, 820, 715, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-120, -36, 240, 72); }, { a: .4 });
    text(q, 'MAALIK', 0, 15, { size: 38, align: 'center' });
  });
  pop(g, t, 47.62, 820, 565, q => stamp(q, 'BLOCKED', { size: 40, c: C.red, rot: .1 }), { thump: true });
  // enrolment: 5 years to fill 800-1,000 of 1,500 seats (illustrative)
  pop(g, t, 49.32, 60, 900, q => text(q, '800', 0, 0, { size: 78, c: C.white }));
  pop(g, t, 50.16, 60 + measure(g, '800', HEAD, 78) + 14, 900, q => text(q, '– 1,000 BACCHE', 0, 0, { size: 78, c: C.white }));
  pop(g, t, 51.16, 60, 950, q => text(q, 'JUTAANE MEIN', 0, 0, { f: MONO, size: 24, c: '#a9a59c', track: 3 }));
  const base = 1290, top = 1010, Y = v => base - (base - top) * v / 1500;
  if (t >= 50.5) {
    g.save(); g.globalAlpha *= kk(t, 50.5, .3); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2.5; g.setLineDash([10, 9]);
    g.beginPath(); g.moveTo(80, Y(1500)); g.lineTo(1000, Y(1500)); g.stroke(); g.setLineDash([]);
    text(g, '1,500 SEATS', 1000, Y(1500) - 12, { f: MONO, size: 20, c: '#cfcac0', align: 'right', track: 2 });
    g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(80, base, 920, 3); g.restore();
  }
  reg(50.5, 'pop');
  [200, 400, 600, 800, 1000].forEach((v, i) => {
    const a = 50.6 + i * .3, x = 110 + i * 180, bw = 130, u = eo(kk(t, a, .28));
    reg(a, 'bar', { i });
    if (t < a) return;
    g.save(); g.setLineDash([9, 7]); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.strokeRect(x, Y(1500), bw, base - Y(1500)); g.restore();
    g.fillStyle = i === 4 ? C.yellow : C.mustard; g.fillRect(x, base - (base - Y(v)) * u, bw, (base - Y(v)) * u);
    text(g, `SAAL ${i + 1}`, x + bw / 2, base + 34, { f: MONO, size: 22, c: '#cfcac0', align: 'center', track: 1, alpha: u });
  });
  ring(g, t, 52.24, 830, 1200, 170, 120, { seed: 8, w: 7 });
  hand(g, t, 52.3, '~5 saal!', 520, 1080, { size: 62, c: C.red, d: .35 });
}

// ================= BOARD 6 · the real wealth (mint) =================
function b6(g, t) {
  pop(g, t, 53.66, 40, 300, q => navyTab(q, 'ASLI WEALTH'));
  pop(g, t, 54.34, 330, 450, q => priceTag(q, 'FEES ₹1,00,000', { size: 46 }), { rot: -.04 });
  strike(g, t, 55.02, 120, 440, 560, 456, { c: C.red, w: 9 });
  hand(g, t, 55.1, 'nahi!', 640, 470, { size: 60, d: .3 });
  // the campus photo, then the land it stands on marked out as a plot
  print(g, t, 55.6, 'school3', 540, 800, { rot: -.015 });
  const plot = [[190, 560], [890, 560], [890, 1040], [190, 1040]];
  g.save(); g.setLineDash([18, 12]); strokeOn(g, [...plot, plot[0]], kk(t, 56.14, .45), { c: C.navy, w: 6 }); g.restore();
  reg(56.14, 'pen', { d: .45 });
  pop(g, t, 56.3, 190, 1080, q => navyTab(q, 'ZAMEEN (LAND)', { size: 26 }));
  // the land value rising
  const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40; pts.push([110 + f * 830, 1250 - f * f * 120 - Math.sin(f * 14) * 6 * (1 - f)]); }
  strokeOn(g, pts, kk(t, 56.78, .8), { c: C.green, w: 9 }); reg(56.78, 'rise', { d: .8 });
  if (t > 57.55) { const [x1, y1] = pts[40], [x0, y0] = pts[37], a = Math.atan2(y1 - y0, x1 - x0); strokeOn(g, [[x1 - Math.cos(a - .5) * 34, y1 - Math.sin(a - .5) * 34], [x1, y1], [x1 - Math.cos(a + .5) * 34, y1 - Math.sin(a + .5) * 34]], 1, { c: C.green, w: 9 }); }
  pop(g, t, 57.14, 60, 1330, q => text(q, 'ZAMEEN KI KEEMAT ↑', 0, 0, { size: 62, c: C.green }), { thump: true });
}
setup({ bg: null, boards: [
  { t: 0, bg: 'cream', label: 'PRIVATE SCHOOL KA HISAAB', dark: false, draw: b1 },
  { t: 7.62, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2 },
  { t: 15.72, bg: 'cream', label: '02 · EK BACCHE KI FEES', dark: false, draw: b3 },
  { t: 37.3, bg: 'blue', label: '03 · PAPA KA SAWAAL', dark: false, draw: b4 },
  { t: 42.95, bg: 'charcoal', label: '04 · KANOON', dark: true, draw: b5 },
  { t: 53.45, bg: 'mint', label: '05 · ASLI WEALTH', dark: false, draw: b6 },
] });
