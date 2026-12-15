// School fees, variant 1 · "PAISA KA RASTA": follow the money as a flow map (data-board style, vertical 1080x1920).
// The ₹1,00,000 is a green stream that runs down the board; each cost peels off as a branch into a card, the stream
// narrows (width ∝ money left) and the money left rides beside it. Same voice, captions and chrome as the original.
// Times are word onsets from ../../audio/words.json.
import {
  setup, kitInit, ST, C, HEAD, MONO, HAND, clamp, eo, kk, reg, box, canvas, bakeSticker, bakePrint, loadImg, shadowed, pop,
  sticker, print, text, measure, hand, strokeOn, ring, strike, arrow, tape, paper, priceTag, navyTab, stamp, highlight,
  counter, bubble, cross, line, pin,
} from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  const names = ['gate', 'bungalow', 'site', 'plot', 'owner', 'teacher6', 'papa2', 'van2', 'meter', 'micro', 'tools', 'lock'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.gate = bakePrint(I.gate, 520, 300, { fy: .55 });
  ST.bungalow = bakePrint(I.bungalow, 420, 300, { fy: .6 });
  ST.site = bakePrint(I.site, 660, 440, { fy: .45 });
  ST.plot = bakePrint(I.plot, 700, 470, { fy: .78 });
  ST.owner = bakeSticker(I.owner, 230); ST.teacher = bakeSticker(I.teacher6, 200); ST.papa = bakeSticker(I.papa2, 400);
  ST.van = bakeSticker(I.van2, 165); ST.meter = bakeSticker(I.meter, 58, { edge: 5 }); ST.micro = bakeSticker(I.micro, 56, { edge: 5 });
  ST.tools = bakeSticker(I.tools, 96, { edge: 5 }); ST.lock = bakeSticker(I.lock, 160);
}

// ---------- local pieces ----------
const GREEN = '#1f9a58', GREEN_D = '#127e42';
// the money stream: a flat ribbon (butt ends) drawn on along its points, with a light stripe so it reads as flowing
function ribbon(g, pts, u, w, { c = GREEN, stripe = true } = {}) {
  if (u <= 0) return;
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const end = L[L.length - 1] * clamp(u), P = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (L[i] <= end) P.push(pts[i]);
    else { const f = (end - L[i - 1]) / (L[i] - L[i - 1]); P.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]); break; }
  }
  const path = q => { q.beginPath(); q.moveTo(...P[0]); for (const p of P.slice(1)) q.lineTo(...p); };
  g.save(); g.lineCap = 'butt'; g.lineJoin = 'round';
  shadowed(g, () => { path(g); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }, { a: .22, blur: 10, y: 5 });
  if (stripe && w > 14) { path(g); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = Math.max(3, w * .16); g.setLineDash([w * .5, w * .35]); g.stroke(); }
  g.restore();
}
// a branch: straight down from (cx, y0), a quarter turn of radius R, then right to xEnd
function branchPts(cx, y0, R, xEnd) {
  const pts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI - i / 16 * Math.PI / 2; pts.push([cx + R + Math.cos(a) * R, y0 + Math.sin(a) * R]); }
  pts.push([xEnd, y0 + R]); return pts;
}
// a kraft envelope with a printed ₹ (money is always drawn, never a photo of notes)
function envelope(g, w, h) {
  shadowed(g, () => { g.fillStyle = '#d9b77e'; g.fillRect(-w / 2, -h / 2, w, h); }, { a: .3 });
  g.strokeStyle = 'rgba(110,80,30,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, h * .08); g.lineTo(w / 2, -h / 2); g.stroke();
  g.fillStyle = '#c9a466'; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, h * .08); g.lineTo(w / 2, -h / 2); g.closePath(); g.fill();
  g.fillStyle = '#b5802b'; g.beginPath(); g.arc(0, h * .08, 17, 0, 6.283); g.fill();
  text(g, '₹', 0, h * .08 + 8, { size: 24, c: '#fff4dc', align: 'center' });
  text(g, 'FEES', -w / 2 + 18, h / 2 - 18, { f: MONO, size: 18, c: '#6e5020', track: 3 });
}
function card(g, w, h, seed, fill = C.note) { paper(g, w, h, { fill, ruled: false, seed, tapeOn: false }); pin(g, -w / 2 + 22, -h / 2 + 20); }
// tiny classroom chair (seat + back + legs) for the seat grid
function chair(g, x, y, c) { g.fillStyle = c; g.fillRect(x, y, 3, 10); g.fillRect(x, y + 5, 9, 3); g.fillRect(x + 7, y + 8, 2, 4); g.fillRect(x, y + 8, 2, 4); }

// ================= BOARD 1 · hook (mint) =================
function b1(g, t) {
  print(g, t, .5, 'gate', 320, 480, { rot: -.03 });
  pop(g, t, 1.36, 60, 680, q => navyTab(q, 'HAR BACCHA', { size: 24 }));
  pop(g, t, 2.0, 790, 470, q => envelope(q, 260, 170), { rot: .03 });
  pop(g, t, 2.96, 790, 655, q => priceTag(q, '₹1,00,000', { size: 58, sub: 'HAR SAAL' }), { thump: true, rot: -.04 });
  pop(g, t, 3.58, 790, 775, q => text(q, 'SAALANA FEES', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 3 }));
  // the money heads off... where?
  reg(4.68, 'pen', { d: .5 });
  ribbon(g, [[720, 800], [660, 850], [560, 890], [470, 930]], kk(t, 4.68, .5), 30);
  if (t >= 5.18) arrow(g, t, 5.18, 470, 930, 440, 944, { c: GREEN_D, w: 6, bend: 0, d: .05 });
  sticker(g, t, 5.36, 'owner', 300, 1015);
  pop(g, t, 5.74, 185, 1205, q => navyTab(q, 'MAALIK', { size: 26 }));
  print(g, t, 6.38, 'bungalow', 770, 1120, { rot: .025 });
  ring(g, t, 6.5, 770, 1120, 250, 195, { seed: 2 });
  hand(g, t, 6.62, 'ghar?', 360, 1330, { size: 66, d: .4 });
}

// ================= BOARD 2 · maan lo (charcoal) =================
function b2(g, t) {
  pop(g, t, 7.85, 40, 300, q => navyTab(q, 'MAAN LO', { fill: C.yellow, c: C.ink }));
  hand(g, t, 8.2, 'ek example', 270, 312, { size: 40, c: '#e9e4da', d: .45 });
  print(g, t, 8.66, 'site', 540, 590, { rot: .02 });
  pop(g, t, 9.36, 60, 850, q => navyTab(q, 'TIER-2 SHEHAR · NAYA SCHOOL', { size: 22 }));
  counter(g, t, 9.9, .8, 0, 20, 56, 1000, { pre: '₹', suf: ' CRORE', size: 118, c: C.white });
  line(g, t, 11.0, [[62, 1028], [380, 1022], [690, 1030]], { d: .3, c: C.red, w: 8 });
  pop(g, t, 13.3, 880, 960, q => stamp(q, 'CBSE', { size: 50, c: '#36b36e', rot: -.14 }), { thump: true });
  // 1,500 seats: 75 x 20 little chairs, filled row by row on "1500 seats"
  const ta = 11.52, tb = 12.9, n = Math.round(clamp((t - ta) / (tb - ta)) * 1500);
  reg(ta, 'fill', { d: tb - ta });
  if (t >= ta - .1) {
    text(g, `${(Math.round(n / 10) * 10).toLocaleString('en-IN')} SEATS`, 60, 1095, { size: 54, c: n >= 1500 ? C.yellow : C.white });
    for (let i = 0; i < 1500; i++) chair(g, 74 + (i % 75) * 12.5, 1118 + Math.floor(i / 75) * 13, i < n ? C.yellow : 'rgba(255,255,255,.1)');
  }
}

// ================= BOARD 3 · the flow (cream) =================
// stream geometry: left edge fixed at x 400; widths 200 → 90 → 40 → 16 px (₹1,00,000 → 45k → 20k → 8k)
const XL = 400, Y0 = 455, S1 = 560, S2 = 840, S3 = 1160, YEND = 1322;
const HEROES = [
  { v: '₹1,00,000', lab: 'FEES · 1 SAAL', y: 430, a: 17.08, la: 17.66, end: 18.88, c: GREEN_D, size: 60 },
  { v: '₹45,000', lab: 'AB HAATH MEIN', y: 728, a: 23.0, la: 22.34, end: 24.76, c: GREEN_D, size: 72 },
  { v: '₹20,000', lab: 'AB HAATH MEIN', y: 1030, a: 30.04, la: 29.04, end: 31.92, c: GREEN_D, size: 72 },
  { v: '₹8,000', lab: 'AB HAATH MEIN', y: 1318, a: 36.22, la: 35.06, end: 1e9, c: C.red, size: 86 },
];
function b3(g, t) {
  pop(g, t, 15.95, 40, 300, q => navyTab(q, 'EK BACCHE KI FEES'));
  pop(g, t, 16.2, 500, 392, q => envelope(q, 230, 140));
  // the stream, segment by segment, and the three branches
  reg(16.74, 'slide', { d: .4 }); ribbon(g, [[500, Y0], [500, S1 + 1]], kk(t, 16.74, .4), 200);
  reg(18.88, 'slide', { d: .5 }); ribbon(g, branchPts(545, S1, 90, 692), kk(t, 18.88, .5), 110);
  reg(22.34, 'slide', { d: .4 }); ribbon(g, [[XL + 45, S1], [XL + 45, S2 + 1]], kk(t, 22.34, .4), 90);
  reg(24.76, 'slide', { d: .5 }); ribbon(g, branchPts(465, S2, 75, 692), kk(t, 24.76, .5), 50);
  reg(29.04, 'slide', { d: .4 }); ribbon(g, [[XL + 20, S2], [XL + 20, S3 + 1]], kk(t, 29.04, .4), 40);
  reg(31.92, 'slide', { d: .5 }); ribbon(g, branchPts(428, S3, 60, 692), kk(t, 31.92, .5), 24, { stripe: false });
  reg(35.06, 'slide', { d: .5 }); ribbon(g, [[XL + 8, S3], [XL + 8, YEND]], kk(t, 35.06, .5), 16, { stripe: false });
  if (t >= 35.5) { g.save(); g.globalAlpha *= kk(t, 35.5, .2); g.fillStyle = GREEN; g.beginPath(); g.ellipse(XL + 8, YEND + 6, 26, 9, 0, 0, 6.283); g.fill(); g.restore(); }
  // the money left, riding beside the stream (old values struck and greyed when the next cost starts)
  HEROES.forEach((h, i) => {
    pop(g, t, h.la, 380, h.y - h.size * (i === 3 ? 1.12 : .95), q => text(q, h.lab, 0, 0, { f: MONO, size: 20, c: i ? C.green : C.inkSoft, align: 'right', track: 2 }), { dy: 6 });
    const gone = h.end < 1e9 && t >= h.end + .2;
    if (i === 3) { const w = measure(g, h.v, HEAD, h.size); highlight(g, 380 - w - 12, h.y - h.size * .78, w + 24, h.size * .95, kk(t, 36.6, .22)); }
    pop(g, t, h.a, 380, h.y, q => text(q, h.v, 0, 0, { size: h.size, c: gone ? '#9a9286' : h.c, align: 'right' }), i === 3 ? { thump: true } : { sfx: 'stamp', from: .8 });
    if (h.end < 1e9) { const w = measure(g, h.v, HEAD, h.size); strike(g, t, h.end + .1, 380 - w - 6, h.y - h.size * .32, 386, h.y - h.size * .36, { c: C.red, w: 7 }); }
  });
  hand(g, t, 35.72, 'sirf!', 40, 1215, { size: 46, d: .3 });
  if (t >= 36.9) { const w = measure(g, '₹8,000', HEAD, 86); ring(g, t, 36.9, 380 - w / 2, 1294, w / 2 + 34, 56, { seed: 5, w: 7 }); }
  // card 1: teachers + staff
  pop(g, t, 18.7, 860, 650, q => card(q, 350, 300, 3));
  sticker(g, t, 18.88, 'teacher', 860, 590);
  pop(g, t, 19.62, 860, 720, q => text(q, 'TEACHERS + STAFF', 0, 0, { f: MONO, size: 21, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 20.72, 860, 778, q => text(q, '−₹55,000', 0, 0, { size: 46, c: C.red, align: 'center' }), { thump: true });
  // card 2: running costs
  pop(g, t, 24.6, 860, 962, q => card(q, 350, 352, 5));
  sticker(g, t, 25.02, 'van', 860, 878);
  sticker(g, t, 25.7, 'meter', 772, 1008, { from: .7 });
  sticker(g, t, 26.36, 'micro', 862, 1004, { from: .7 });
  sticker(g, t, 26.98, 'tools', 962, 1012, { from: .7 });
  pop(g, t, 27.4, 860, 1080, q => text(q, 'BUS · BIJLI · LABS · REPAIR', 0, 0, { f: MONO, size: 17, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 27.74, 860, 1124, q => text(q, '−₹25,000', 0, 0, { size: 40, c: C.red, align: 'center' }), { thump: true });
  // card 3: the bank's EMI (a passbook page)
  pop(g, t, 32.26, 860, 1226, q => {
    card(q, 350, 150, 9, '#e6eef3');
    text(q, 'BANK PASSBOOK', -150, -34, { f: MONO, size: 20, c: C.navy, track: 3 });
    q.fillStyle = 'rgba(18,54,90,.35)'; q.fillRect(-150, -24, 300, 2);
  }, { rot: .015 });
  pop(g, t, 32.74, 860, 1222, q => text(q, 'BUILDING LOAN · EMI', 0, 0, { f: MONO, size: 18, c: C.ink, align: 'center' }), { dy: 6 });
  pop(g, t, 33.46, 860, 1278, q => text(q, '−₹12,000', 0, 0, { size: 40, c: C.red, align: 'center' }), { thump: true });
}

// ================= BOARD 4 · Papa's question (blue) =================
function b4(g, t) {
  pop(g, t, 37.55, 40, 300, q => navyTab(q, 'PAPA KA SAWAAL'));
  sticker(g, t, 37.6, 'papa', 265, 700);
  pop(g, t, 37.98, 265, 1015, q => text(q, 'PAPA', 0, 0, { size: 44, align: 'center' }));
  pop(g, t, 38.68, 770, 560, q => bubble(q, 500, 320, -250, 150), { rot: .02 });
  g.save(); g.translate(770, 560); g.rotate(.02);
  hand(g, t, 39.38, 'Matlab', -200, -60, { size: 62, c: C.ink, d: .3, rot: 0 });
  hand(g, t, 39.68, '₹8,000 hi', -200, 28, { size: 72, c: C.brick, d: .5, rot: 0 });
  hand(g, t, 40.72, 'bache?', -200, 112, { size: 62, c: C.ink, d: .35, rot: 0 });
  g.restore();
  hand(g, t, 41.54, 'Haan...', 620, 1080, { size: 60, c: C.ink, d: .3 });
  pop(g, t, 42.18, 540, 1245, q => text(q, 'ULTA HAI.', 0, 0, { size: 150, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 42.6, [[150, 1280], [540, 1272], [930, 1282]], { d: .25, c: C.ink, w: 7 });
}

// ================= BOARD 5 · the law, and the slow years (charcoal) =================
function b5(g, t) {
  pop(g, t, 43.2, 40, 300, q => navyTab(q, 'KANOON KYA KEHTA HAI', { fill: C.yellow, c: C.ink }));
  pop(g, t, 43.72, 290, 540, q => {
    paper(q, 470, 320, { seed: 7, tapeW: 130 });
    text(q, 'TRUST DEED', -205, -88, { size: 38, c: C.ink });
    q.fillStyle = C.ink; q.fillRect(-205, -74, 410, 3);
    text(q, 'SCHOOL KAUN CHALATA HAI:', -205, -30, { f: MONO, size: 19, c: C.inkSoft });
  }, { rot: -.025 });
  g.save(); g.translate(290, 540); g.rotate(-.025);
  pop(g, t, 45.04, 0, 102, q => stamp(q, 'NON-PROFIT', { size: 44, c: C.green, rot: -.08 }), { thump: true });
  hand(g, t, 45.7, 'Trust / Society', -205, 22, { size: 44, c: C.navy, d: .45, rot: 0 });
  g.restore();
  // the pipe from fees to the owner, locked shut
  pop(g, t, 46.86, 830, 395, q => priceTag(q, 'FEES', { size: 42 }));
  reg(47.0, 'slide', { d: .35 }); ribbon(g, [[830, 440], [830, 560]], kk(t, 47.0, .35), 40);
  sticker(g, t, 47.32, 'lock', 830, 600);
  if (t >= 47.5) { g.save(); g.globalAlpha *= kk(t, 47.5, .2); g.setLineDash([10, 9]); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; g.strokeRect(810, 680, 40, 70); g.restore(); }
  pop(g, t, 47.62, 830, 712, q => stamp(q, 'BLOCKED', { size: 34, c: C.red, rot: .08 }), { thump: true });
  pop(g, t, 47.92, 830, 800, q => { shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-120, -34, 240, 68); }, { a: .4 }); text(q, 'MAALIK', 0, 14, { size: 36, align: 'center' }); });
  // enrolment: a tank that fills year by year to 800-1,000 of 1,500 seats (illustrative)
  pop(g, t, 49.32, 60, 885, q => text(q, '800', 0, 0, { size: 76, c: C.white }));
  pop(g, t, 50.16, 60 + measure(g, '800', HEAD, 76) + 14, 885, q => text(q, '– 1,000 BACCHE', 0, 0, { size: 76, c: C.white }));
  pop(g, t, 51.16, 60, 935, q => text(q, 'JUTAANE MEIN', 0, 0, { f: MONO, size: 24, c: C.grey, track: 3 }));
  const X0 = 100, X1 = 600, TOP = 990, BOT = 1335, Y = v => BOT - (BOT - TOP) * v / 1500;
  reg(50.5, 'pop');
  if (t >= 50.5) {
    g.save(); g.globalAlpha *= kk(t, 50.5, .25);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.beginPath(); g.moveTo(X0, TOP - 10); g.lineTo(X0, BOT); g.lineTo(X1, BOT); g.lineTo(X1, TOP - 10); g.stroke();
    g.setLineDash([10, 9]); g.lineWidth = 2.5; g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(X0, TOP); g.lineTo(X1, TOP); g.stroke(); g.setLineDash([]);
    text(g, '1,500 SEATS', X1, TOP - 18, { f: MONO, size: 20, c: '#cfcac0', align: 'right', track: 2 });
    g.restore();
  }
  let lvl = 0;
  [200, 400, 600, 800, 1000].forEach((v, i) => {
    const a = 50.6 + i * .3; reg(a, 'bar', { i });
    if (t < a) return; const u = eo(kk(t, a, .28)); lvl = Math.max(lvl, (i ? [200, 400, 600, 800][i - 1] : 0) + (v - (i ? [200, 400, 600, 800][i - 1] : 0)) * u);
    g.save(); g.globalAlpha *= u; g.strokeStyle = i === 4 ? C.yellow : 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X1, Y(v)); g.lineTo(X1 + 24, Y(v)); g.stroke(); g.restore();
    text(g, `SAAL ${i + 1}`, X1 + 34, Y(v) + 8, { f: MONO, size: 21, c: i === 4 ? C.yellow : '#cfcac0', track: 1, alpha: u });
  });
  if (lvl > 0) {
    const y = Y(lvl), wg = g.createLinearGradient(0, y, 0, BOT); wg.addColorStop(0, 'rgba(120,190,240,.95)'); wg.addColorStop(1, 'rgba(40,110,180,.95)');
    g.fillStyle = wg; g.fillRect(X0 + 4, y, X1 - X0 - 8, BOT - y - 2);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(X0 + 4, y, X1 - X0 - 8, 4);
  }
  ring(g, t, 52.24, X1 + 80, Y(1000) - 2, 92, 34, { seed: 8, w: 6 });
  hand(g, t, 52.3, '~5 saal!', 760, 1170, { size: 62, c: C.red, d: .35 });
}

// ================= BOARD 6 · the real wealth (yellow) =================
function b6(g, t) {
  pop(g, t, 53.66, 40, 300, q => navyTab(q, 'ASLI WEALTH'));
  pop(g, t, 54.34, 330, 430, q => priceTag(q, 'FEES ₹1,00,000', { size: 46 }), { rot: -.04 });
  strike(g, t, 55.02, 120, 420, 560, 436, { c: C.red, w: 9 });
  hand(g, t, 55.1, 'nahi!', 640, 450, { size: 60, d: .3 });
  // the money's real route: down into the land under the campus
  print(g, t, 55.6, 'plot', 540, 830, { rot: -.015 });
  const plot = [[230, 720], [850, 700], [870, 1010], [210, 1030]];
  g.save(); g.setLineDash([18, 12]); line(g, t, 56.14, [...plot, plot[0]], { d: .45, c: C.navy, w: 6 }); g.restore();
  pop(g, t, 56.3, 190, 1110, q => navyTab(q, 'CAMPUS KI ZAMEEN', { size: 26 }));
  // a value gauge whose needle swings up on "badhti keemat"
  const cx = 840, cy = 1310, r = 120;
  reg(56.5, 'slide', { d: .3 }); ribbon(g, [[cx, 1062], [cx, 1150]], kk(t, 56.5, .3), 30);
  if (t >= 56.8) arrow(g, t, 56.8, cx, 1150, cx, 1168, { c: GREEN, w: 7, bend: 0, d: .05 });
  pop(g, t, 56.64, cx, cy, q => {
    q.lineCap = 'butt'; q.lineWidth = 26;
    [[C.brick, Math.PI, Math.PI * 1.33], [C.mustard, Math.PI * 1.33, Math.PI * 1.66], [GREEN, Math.PI * 1.66, Math.PI * 2]].forEach(([c, a0, a1]) => { q.strokeStyle = c; q.beginPath(); q.arc(0, 0, r, a0, a1); q.stroke(); });
    text(q, 'KEEMAT', 0, 52, { f: MONO, size: 20, c: C.ink, align: 'center', track: 3 });
  });
  if (t >= 56.64) {
    reg(56.78, 'rise', { d: .8 });
    const a = Math.PI * (1.12 + .8 * eo(kk(t, 56.78, .8)));
    g.save(); g.translate(cx, cy); g.strokeStyle = C.ink; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * (r - 20), Math.sin(a) * (r - 20)); g.stroke();
    g.fillStyle = C.ink; g.beginPath(); g.arc(0, 0, 12, 0, 6.283); g.fill(); g.restore();
  } else reg(56.78, 'rise', { d: .8 });
  pop(g, t, 57.14, 60, 1250, q => text(q, 'ZAMEEN KI', 0, 0, { size: 60, c: GREEN_D }), { thump: true });
  pop(g, t, 57.3, 60, 1325, q => text(q, 'KEEMAT ↑', 0, 0, { size: 60, c: GREEN_D }), { thump: true });
}

setup({ bg: null,
  boards: [
    { t: 0, bg: 'mint', label: 'PAISA KA RASTA', dark: false, draw: b1 },
    { t: 7.62, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2 },
    { t: 15.72, bg: 'cream', label: '02 · PAISA KAHAN GAYA', dark: false, draw: b3 },
    { t: 37.3, bg: 'blue', label: '03 · PAPA KA SAWAAL', dark: false, draw: b4 },
    { t: 42.95, bg: 'charcoal', label: '04 · KANOON', dark: true, draw: b5 },
    { t: 53.45, bg: 'yellow', label: '05 · ASLI WEALTH', dark: false, draw: b6 },
  ],
});
