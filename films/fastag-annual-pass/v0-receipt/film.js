// FASTag annual pass, version 0 "RECEIPT": the pass worked like a toll receipt / FASTag statement. ₹3,075 ÷ 200 = ₹15 a
// crossing vs a normal ₹74; the money comes first (₹2,733 CR in the khaata); a usage meter stops at 87 of 200 with the
// rest "KHATAM"; the hero number per crossing is struck and rewritten (₹15 -> ₹35); the turn strikes the car toll
// (₹14,281 CR -> ₹12,893 CR); the rule splits a ₹100 toll by vehicle; the verdict is the 42-crossing break-even.
// Every time below is a word onset from ../audio/words.json (exact ElevenLabs word timings).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, eio, kk, reg, hash,
  pop, sticker, print, text, measure, counter, hand, strokeOn, ring, strike, tick, arrow,
  paper, priceTag, navyTab, stamp, highlight, shadowed } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // every picture is a real photo (see CREDITS.txt): cut-outs from engine/tools/cut.py, a print for the plaza
  const names = ['car', 'toll_photo', 'lens', 'truck', 'bus', 'driver'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.car = bakeSticker(I.car, 600, { edge: 6 });
  ST.toll = bakePrint(I.toll_photo, 560, 340, { fy: .55 });
  ST.lens = bakeSticker(I.lens, 230, { edge: 6 });
  ST.truck = bakeSticker(I.truck, 360, { edge: 6 });
  ST.bus = bakeSticker(I.bus, 320, { edge: 6 });
  ST.driver = bakeSticker(I.driver, 290);
}

// ---------- code-drawn props ----------
// the FASTag annual-pass tag, centred at its origin (w x h): QR block left, wordmark right
function fastag(q, w, h) {
  shadowed(q, () => { q.fillStyle = '#fdfdfb'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, 18); q.fill(); }, { a: .3, blur: 18, y: 8 });
  q.fillStyle = '#cfdcea'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h * .2, [18, 18, 0, 0]); q.fill();
  text(q, 'NATIONAL HIGHWAY · ETC', -w / 2 + 24, -h / 2 + h * .2 - 18, { f: MONO, size: h * .07, c: C.navy, track: 2 });
  const s = h * .58, x0 = -w / 2 + 24, y0 = -h / 2 + h * .28, n = 9, c = s / n;
  q.fillStyle = '#fff'; q.fillRect(x0, y0, s, s);
  q.fillStyle = C.ink;
  const finder = (i, j) => (i < 3 && j < 3) ? [i, j] : (i > 5 && j < 3) ? [i - 6, j] : (i < 3 && j > 5) ? [i, j - 6] : null;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const f = finder(i, j), on = f ? !(f[0] === 1 && f[1] === 1) || true : hash(i * 13 + j * 7 + 3) > .5;
    if (on) q.fillRect(x0 + i * c, y0 + j * c, c + .5, c + .5);
  }
  q.fillStyle = '#fff'; for (const [a, b] of [[0, 0], [6, 0], [0, 6]]) q.fillRect(x0 + (a + .6) * c, y0 + (b + .6) * c, c * 1.8, c * 1.8);
  q.fillStyle = C.ink; for (const [a, b] of [[0, 0], [6, 0], [0, 6]]) q.fillRect(x0 + (a + 1) * c, y0 + (b + 1) * c, c, c);
  const tx = x0 + s + 28;
  text(q, 'FASTag', tx, -h / 2 + h * .42, { size: h * .2, c: C.navy });
  q.fillStyle = '#a8dcbc'; q.fillRect(tx, -h / 2 + h * .5, w / 2 - tx - 24, h * .14);
  text(q, 'ANNUAL PASS', tx + 12, -h / 2 + h * .6, { f: MONO, size: h * .075, c: C.green, track: 3 });
  text(q, 'PRIVATE CAR · NH PLAZA', tx, -h / 2 + h * .76, { f: MONO, size: h * .055, c: C.inkSoft, track: 1 });
  text(q, '1 SAAL YA 200 TRIP', tx, -h / 2 + h * .86, { f: MONO, size: h * .055, c: C.inkSoft, track: 1 });
}
// a thermal toll slip, centred at its origin, zig-zag torn bottom, taped on top
function slip(q, w, h, { seed = 1, fill = '#fbfaf4' } = {}) {
  shadowed(q, () => {
    q.fillStyle = fill; q.beginPath(); q.moveTo(-w / 2, -h / 2); q.lineTo(w / 2, -h / 2); q.lineTo(w / 2, h / 2);
    const n = Math.round(w / 22); for (let i = 0; i <= n; i++) q.lineTo(w / 2 - i * w / n, h / 2 - (i % 2 ? 12 : 0));
    q.closePath(); q.fill();
  }, { a: .3, blur: 16, y: 8 });
  q.save(); q.strokeStyle = 'rgba(30,30,30,.35)'; q.lineWidth = 2; q.setLineDash([6, 6]);
  q.beginPath(); q.moveTo(-w / 2 + 22, -h / 2 + 74); q.lineTo(w / 2 - 22, -h / 2 + 74); q.stroke(); q.restore();
  const tw = 90 + hash(seed) * 30; q.save(); q.translate(0, -h / 2 + 2); q.rotate((hash(seed * 5) - .5) * .1);
  q.fillStyle = C.tape; q.fillRect(-tw / 2, -16, tw, 32); q.restore();
}
const dash = (q, x0, y, x1, c = C.ink, w = 3) => { q.save(); q.strokeStyle = c; q.lineWidth = w; q.setLineDash([12, 9]); q.beginPath(); q.moveTo(x0, y); q.lineTo(x1, y); q.stroke(); q.restore(); };
// a hatched grey block (the unused part)
function hatch(q, x, y, w, h, c = 'rgba(30,30,30,.22)') {
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); q.fillStyle = '#d8d3ca'; q.fillRect(x, y, w, h);
  q.strokeStyle = c; q.lineWidth = 3; for (let k = -h; k < w; k += 18) { q.beginPath(); q.moveTo(x + k, y + h); q.lineTo(x + k + h, y); q.stroke(); }
  q.restore();
}

// ================= BOARD 1 · hook: pay ₹3,075, 200 tolls free (mint) =================
function b1(g, t) {
  // the tag is on the board from frame 0 (thumbnail)
  reg(.04, 'pop');
  g.save(); g.translate(600, 520); g.rotate(-.04); fastag(g, 600, 300); g.restore();
  pop(g, t, .04, 190, 335, q => priceTag(q, '₹3,075', { size: 66, fill: C.red, sub: 'EK BAAR' }), { thump: true, rot: -.08 });
  hand(g, t, .72, 'do,', 90, 450, { size: 60, c: C.brick, d: .3 });
  sticker(g, t, 1.4, 'car', 560, 850);
  pop(g, t, 2.0, 560, 1010, q => text(q, 'PRIVATE CAR · NATIONAL HIGHWAY', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  counter(g, t, 2.6, .5, 0, 200, 60, 1190, { pre: '', size: 150, c: C.green });
  const w2 = measure(g, '200', HEAD, 150);
  pop(g, t, 2.96, 60 + w2 + 26, 1128, q => text(q, 'BAAR', 0, 0, { f: MONO, size: 34, c: C.ink, track: 3 }));
  pop(g, t, 3.44, 60 + w2 + 26, 1180, q => text(q, 'TOLL', 0, 0, { f: MONO, size: 34, c: C.ink, track: 3 }));
  pop(g, t, 3.76, 820, 1140, q => stamp(q, 'MAAF', { size: 76, c: C.green, rot: -.1 }), { thump: true });
  pop(g, t, 4.64, 540, 1345, q => text(q, 'GHAATA KISKA?', 0, 0, { size: 100, c: C.brick, align: 'center' }), { thump: true });
  strokeOn(g, [[150, 1372], [540, 1366], [930, 1374]], kk(t, 5.1, .3), { c: C.ink, w: 7 }); reg(5.1, 'pen', { d: .3 });
}

// ================= BOARD 2 · one crossing: ₹15 vs ₹74 (pale blue) =================
function b2(g, t) {
  pop(g, t, 5.8, 40, 300, q => navyTab(q, 'EK CROSSING KA DAAM'));
  print(g, t, 6.0, 'toll', 345, 545, { rot: -.025 });
  // left slip: with the pass
  pop(g, t, 6.56, 290, 1030, q => {
    slip(q, 440, 400, { seed: 2 });
    text(q, 'PASS SE', -190, -150, { f: MONO, size: 30, c: C.green, track: 3 });
    text(q, '₹3,075 ÷ 200', -190, -70, { size: 44, c: C.ink });
    text(q, 'TRIP', -190, -30, { f: MONO, size: 20, c: C.inkSoft, track: 2 });
  }, { rot: -.02 });
  g.save(); g.translate(290, 1030); g.rotate(-.02);
  pop(g, t, 7.08, -190, 105, q => text(q, '≈ ₹15', 0, 0, { size: 112, c: C.green }), { thump: true });
  pop(g, t, 7.44, -186, 150, q => text(q, 'EK CROSSING', 0, 0, { f: MONO, size: 22, c: C.ink, track: 2 }));
  g.restore();
  // right slip: a normal car toll
  pop(g, t, 8.32, 790, 1030, q => {
    slip(q, 440, 400, { seed: 7 });
    text(q, 'BINA PASS', -190, -150, { f: MONO, size: 30, c: C.brick, track: 3 });
    text(q, 'AAM CAR', -190, -70, { size: 44, c: C.ink });
  }, { rot: .025 });
  g.save(); g.translate(790, 1030); g.rotate(.025);
  pop(g, t, 9.68, -190, -30, q => text(q, 'HAR PLAZA · AUSATAN', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 2 }));
  pop(g, t, 11.0, -190, 105, q => text(q, '₹74', 0, 0, { size: 112, c: C.red }), { thump: true });
  pop(g, t, 11.3, -186, 150, q => text(q, 'EK CROSSING', 0, 0, { f: MONO, size: 22, c: C.ink, track: 2 }));
  g.restore();
  hand(g, t, 11.7, '5 guna!', 440, 1300, { size: 54, c: C.brick, d: .35 });
  // right column: 1 crore passes
  pop(g, t, 12.24, 645, 460, q => text(q, '1 CRORE+', 0, 0, { size: 66, c: C.ink }));
  pop(g, t, 13.56, 649, 505, q => text(q, 'PASS BIK CHUKE', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  pop(g, t, 13.9, 649, 543, q => text(q, 'AUG 2025 → SEP 2026', 0, 0, { f: MONO, size: 19, c: C.inkSoft, track: 1 }));
  pop(g, t, 14.68, 640, 655, q => text(q, 'SARKAR', 0, 0, { size: 56, c: C.brick }));
  pop(g, t, 15.12, 640, 725, q => text(q, 'DOOB GAYI?', 0, 0, { size: 56, c: C.brick }));
  const wave = []; for (let i = 0; i <= 40; i++) wave.push([640 + i * 9, 756 + Math.sin(i * .8) * 8]);
  strokeOn(g, wave, kk(t, 15.5, .35), { c: C.navy, w: 6 }); reg(15.5, 'pen', { d: .35 });
}

// ================= BOARD 3 · the pass khaata: money first, used less, ₹15 -> ₹35 (cream) =================
function b3(g, t) {
  pop(g, t, 16.0, 60, 400, q => text(q, 'RUKO.', 0, 0, { size: 110, c: C.brick }), { thump: true });
  pop(g, t, 16.68, 450, 362, q => navyTab(q, 'PAISA PEHLE AATA HAI', { size: 26 }));
  // the statement
  pop(g, t, 17.2, 540, 650, q => {
    paper(q, 960, 330, { seed: 5, tapeW: 160, ruled: false });
    text(q, 'FASTag PASS · KHAATA', -440, -110, { f: MONO, size: 28, c: C.ink, track: 3 });
    text(q, 'IHMCL · AUG 2026 TAK', 440, -110, { f: MONO, size: 19, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-440, -92, 880, 3);
  }, { rot: -.008 });
  g.save(); g.translate(540, 650); g.rotate(-.008); g.translate(-540, -650);
  pop(g, t, 18.4, 100, 610, q => { text(q, 'PASS BIKRI', 0, -6, { f: MONO, size: 25, c: C.ink, track: 1 }); text(q, 'AUGUST 2026 TAK', 0, 24, { f: MONO, size: 20, c: C.inkSoft, track: 1 }); }, { dy: 6 });
  counter(g, t, 20.32, .6, 0, 2733, 980, 625, { suf: ' CR', size: 56, c: C.green, align: 'right' });
  pop(g, t, 22.28, 450, 612, q => stamp(q, 'KHAATE MEIN', { size: 26, c: C.green, rot: -.08 }), { thump: true });
  pop(g, t, 33.68, 100, 718, q => { text(q, '÷ PASS CROSSINGS', 0, -6, { f: MONO, size: 25, c: C.ink, track: 1 }); text(q, '90 LAKH PASS × ~87', 0, 24, { f: MONO, size: 20, c: C.inkSoft, track: 1 }); }, { dy: 6 });
  pop(g, t, 34.12, 980, 733, q => text(q, '78.6 CR', 0, 0, { size: 50, c: C.ink, align: 'right' }));
  g.restore();
  hand(g, t, 23.48, 'gaadi chalne se pehle hi!', 120, 872, { size: 46, c: C.green, d: .8 });
  // the usage meter: one pass, 200 crossings
  const MX = 60, MY = 985, MW = 960, MH = 76, u200 = MW / 200;
  pop(g, t, 25.32, MX, 952, q => text(q, 'EK PASS · 200 CROSSINGS', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  pop(g, t, 25.72, MX + MW / 2, MY + MH / 2, q => {
    shadowed(q, () => { q.fillStyle = '#fbf8f1'; q.fillRect(-MW / 2, -MH / 2, MW, MH); }, { a: .22, blur: 10, y: 4 });
    q.strokeStyle = C.ink; q.lineWidth = 3; q.strokeRect(-MW / 2, -MH / 2, MW, MH);
  }, { sfx: 'pop' });
  if (t >= 25.72) {
    const f = 87 * eo(kk(t, 28.96, .7));
    if (f > 0) { g.fillStyle = '#7fcf9f'; g.fillRect(MX + 2, MY + 2, f * u200 - 2, MH - 4); }
    if (t >= 30.4) { g.save(); g.globalAlpha = kk(t, 30.4, .3); hatch(g, MX + 87 * u200, MY + 2, (200 - 87) * u200 - 2, MH - 4); g.restore(); }
    g.save(); g.strokeStyle = 'rgba(30,30,30,.35)'; g.lineWidth = 2; for (let k = 20; k < 200; k += 20) { g.beginPath(); g.moveTo(MX + k * u200, MY + MH - 16); g.lineTo(MX + k * u200, MY + MH); g.stroke(); } g.restore();
    text(g, '200', MX + MW, MY + MH + 30, { f: MONO, size: 20, c: C.inkSoft, align: 'right' });
  }
  reg(28.96, 'fill', { d: .7 });
  hand(g, t, 26.52, 'yahan tak nahi pahunchta', 560, 945, { size: 36, c: C.brick, d: .6 });
  pop(g, t, 27.56, MX, 1118, q => text(q, 'AB TAK AUSAT', 0, 0, { f: MONO, size: 22, c: C.ink, track: 2 }));
  counter(g, t, 28.96, .7, 0, 87, MX + 87 * u200 - 8, MY + 56, { pre: '', size: 46, c: C.ink, align: 'right' });
  pop(g, t, 30.4, MX + 87 * u200 + 30, 1118, q => text(q, 'BAAKI SAAL KE SAATH', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 2 }));
  pop(g, t, 31.52, MX + 143 * u200, MY + MH / 2, q => stamp(q, 'KHATAM', { size: 50, c: C.red, rot: -.06 }), { thump: true });
  // the hero: what the government got per crossing, struck and rewritten
  pop(g, t, 32.2, 60, 1168, q => text(q, 'SARKAR KO MILA · HAR CROSSING  ↓', 0, 0, { f: MONO, size: 26, c: C.brick, track: 2 }));
  const V = [{ v: '₹15', a: 32.5, end: 34.9 }, { v: '₹35', a: 35.0, end: 1e9 }];
  V.forEach((L, i) => {
    const last = i === V.length - 1, gone = L.end < 1e9 ? eo(kk(t, L.end + .15, .26)) : 0;
    const size = 150 - 86 * gone, x = 60 + 660 * gone, y = 1332 + 22 * gone;
    if (last) highlight(g, 48, 1214, measure(g, L.v, HEAD, 150) + 26, 140, kk(t, 35.44, .24));
    pop(g, t, L.a, x, y, q => text(q, L.v, 0, 0, { size, c: gone > 0 ? '#8a8378' : last ? C.green : C.ink }), { thump: true });
    if (L.end < 1e9 && t >= L.end) { const wv = measure(g, L.v, HEAD, size); strike(g, t, L.end, x - 6, y - size * .33, x + wv + 8, y - size * .36, { c: C.red, w: 10 - 5 * gone }); }
    else if (L.end < 1e9) reg(L.end, 'strike');
  });
  const w35 = measure(g, '₹35', HEAD, 150);
  pop(g, t, 35.6, 60 + w35 + 85, 1287, q => { text(q, 'AB TAK', 0, 0, { f: MONO, size: 22, c: C.ink, track: 2 }); text(q, '₹2,733 CR ÷ 78.6 CR', 0, 32, { f: MONO, size: 19, c: C.inkSoft, track: 1 }); });
  hand(g, t, 36.28, '₹15 nahi!', 720, 1242, { size: 52, c: C.brick, d: .35 });
  if (t >= 36.8) ring(g, t, 36.8, 60 + w35 / 2, 1288, w35 / 2 + 40, 84, { seed: 6, w: 7 });
  else reg(36.8, 'pen', { d: .4 });
}

// ================= BOARD 4 · the turn: the loss is real (pale blue) =================
function b4(g, t) {
  pop(g, t, 37.56, 60, 318, q => text(q, 'LEKIN', 0, 0, { f: MONO, size: 34, c: C.navy, track: 4 }));
  pop(g, t, 38.0, 56, 500, q => text(q, 'GHAATA', 0, 0, { size: 150, c: C.red }), { thump: true });
  pop(g, t, 38.4, 60, 612, q => text(q, 'SACH HAI.', 0, 0, { size: 100, c: C.ink }), { thump: true });
  pop(g, t, 39.32, 40, 690, q => navyTab(q, 'SARKARI ANUMAAN', { fill: C.yellow, c: C.ink }));
  sticker(g, t, 39.76, 'lens', 860, 560, { rot: -.15 });
  pop(g, t, 40.6, 60, 790, q => text(q, 'CAR TOLL KI KAMAI · EK SAAL', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 2 }));
  // the ledger: last year struck, this year written in
  pop(g, t, 41.12, 60, 860, q => text(q, 'PICHHLE SAAL', 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 2 }));
  const gone = eo(kk(t, 45.4, .26));
  {
    const size = 120 - 56 * gone, y = 990 - 40 * gone;
    if (t >= 41.96) counter(g, t, 41.96, .6, 0, 14281, 60, y, { suf: ' CR', size, c: gone > 0 ? '#5f6b78' : C.ink });
    if (t >= 45.24) { const wv = measure(g, '₹14,281 CR', HEAD, size); strike(g, t, 45.24, 54, y - size * .33, 60 + wv + 8, y - size * .36, { c: C.red, w: 9 - 4 * gone }); }
    else reg(45.24, 'strike');
  }
  pop(g, t, 43.3, 1020, 958, q => text(q, 'FY 2025-26', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 1 }));
  pop(g, t, 45.7, 1020, 1118, q => text(q, 'FY 2026-27', 0, 0, { f: MONO, size: 22, c: C.navy, align: 'right', track: 1 }));
  pop(g, t, 44.6, 60, 1040, q => text(q, 'IS SAAL (ANUMAAN)', 0, 0, { f: MONO, size: 24, c: C.navy, track: 2 }));
  pop(g, t, 45.24, 60, 1170, q => text(q, '₹12,893 CR', 0, 0, { size: 120, c: C.navy }), { thump: true });
  // two bars to scale
  const BX = 60, bw = v => v / 14281 * 900;
  pop(g, t, 41.96, BX, 1230, q => { q.fillStyle = '#7d8794'; q.fillRect(0, 0, bw(14281), 34); }, { sfx: null });
  if (t >= 45.24) { g.fillStyle = C.navy; g.fillRect(BX, 1272, bw(12893) * eo(kk(t, 45.24, .5)), 34); }
  reg(45.24, 'fill', { d: .5 });
  if (t >= 46.08) { g.save(); g.globalAlpha = kk(t, 46.08, .25); g.fillStyle = C.red; g.fillRect(BX + bw(12893), 1272, bw(1388), 34); g.restore(); }
  pop(g, t, 46.3, 1020, 1360, q => text(q, '≈ −₹1,388 CR', 0, 0, { size: 56, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, 46.6, 60, 1352, q => text(q, 'PASS KI BIKRI SAMET · IHMCL', 0, 0, { f: MONO, size: 18, c: C.inkSoft, track: 1 }));
  hand(g, t, 47.0, 'ghaata', 880, 1235, { size: 44, c: C.red, d: .3 });
}

// ================= BOARD 5 · who fills the toll box: a ₹100 toll split (grey-blue) =================
function b5(g, t) {
  pop(g, t, 47.96, 60, 370, q => text(q, 'PHIR KHAZANA', 0, 0, { size: 70, c: C.ink }));
  pop(g, t, 48.68, 60, 450, q => text(q, 'KYON NAHI DOOBA?', 0, 0, { size: 70, c: C.brick }), { thump: true });
  pop(g, t, 49.72, 40, 525, q => navyTab(q, 'HAR ₹100 TOLL MEIN'));
  sticker(g, t, 51.12, 'truck', 245, 735, { rot: -.02 });
  sticker(g, t, 51.84, 'bus', 600, 745, { rot: .02 });
  pop(g, t, 53.04, 905, 690, q => { text(q, 'TRUCK, BUS', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }); text(q, 'COMMERCIAL', 0, 34, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }); text(q, 'GAADIYAN', 0, 68, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }); });
  // the ₹100 bar
  const X = 60, Y = 950, BW = 960, BH = 96, u = BW / 100;
  pop(g, t, 50.0, X + BW / 2, Y + BH / 2, q => { shadowed(q, () => { q.fillStyle = '#fbf8f1'; q.fillRect(-BW / 2, -BH / 2, BW, BH); }, { a: .22, blur: 10, y: 4 }); q.strokeStyle = C.ink; q.lineWidth = 3; q.strokeRect(-BW / 2, -BH / 2, BW, BH); });
  if (t >= 50.64) { g.fillStyle = '#e7bd6a'; g.fillRect(X + 2, Y + 2, 75 * u * eo(kk(t, 50.64, .5)) - 2, BH - 4); }
  reg(50.64, 'fill', { d: .5 });
  counter(g, t, 50.64, .5, 0, 75, X + 30, Y + 66, { pre: '', suf: '%', size: 52, c: C.ink });
  pop(g, t, 51.5, X, Y + BH + 36, q => text(q, '₹75 · TRUCK, BUS, COMMERCIAL', 0, 0, { f: MONO, size: 22, c: C.ink, track: 1 }));
  if (t >= 53.52) { g.save(); g.globalAlpha = kk(t, 53.52, .25); g.fillStyle = '#a9c3dc'; g.fillRect(X + 75 * u, Y + 2, 25 * u - 2, BH - 4); g.restore(); }
  pop(g, t, 53.52, X + 80 * u, Y + 66, q => text(q, '₹25', 0, 0, { size: 46, c: C.ink }), { sfx: 'pop' });
  pop(g, t, 53.88, X + 87.5 * u, Y - 16, q => text(q, 'CARS', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 2 }));
  // the loss: a sliver under ₹2
  if (t >= 57.16) { g.save(); g.globalAlpha = kk(t, 57.16, .2); g.fillStyle = C.red; g.fillRect(X + BW - 1.67 * u - 2, Y - 10, 1.67 * u, BH + 20); g.restore(); }
  arrow(g, t, 57.3, 960, 1190, X + BW - 10, Y + BH + 16, { c: C.red, w: 5, bend: -.25, d: .3 });
  hand(g, t, 54.68, 'toh ghaata hai...', 60, 1150, { size: 50, c: C.ink, d: .5 });
  pop(g, t, 56.08, 60, 1316, q => text(q, '₹100 MEIN', 0, 0, { size: 96, c: C.ink }), { dy: 8 });
  const w100 = measure(g, '₹100 MEIN', HEAD, 96);
  pop(g, t, 57.16, 60 + w100 + 50, 1316, q => text(q, '< ₹2', 0, 0, { size: 120, c: C.red }), { thump: true });
  const wl = measure(g, '< ₹2', HEAD, 120);
  if (t >= 57.92) ring(g, t, 57.92, 60 + w100 + 50 + wl / 2, 1276, wl / 2 + 24, 80, { seed: 8, w: 7 });
  else reg(57.92, 'pen', { d: .4 });
  pop(g, t, 57.5, 60, 1364, q => text(q, '₹1,388 CR ÷ ₹82,901 CR KUL TOLL ≈ ₹1.7 · CALCULATED', 0, 0, { f: MONO, size: 17, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 6 · for you: the 42-crossing break-even (yellow) =================
function b6(g, t) {
  pop(g, t, 58.51, 60, 395, q => text(q, 'TUMHARE LIYE?', 0, 0, { size: 88, c: C.ink }), { thump: true });
  sticker(g, t, 58.92, 'driver', 880, 720);
  pop(g, t, 59.48, 345, 680, q => {
    slip(q, 560, 380, { seed: 11 });
    text(q, 'BREAK-EVEN', -250, -140, { f: MONO, size: 28, c: C.ink, track: 3 });
    text(q, '₹3,075 ÷ ₹74', -250, -50, { size: 50, c: C.ink });
    text(q, 'PASS ÷ EK NORMAL TOLL', -250, -12, { f: MONO, size: 19, c: C.inkSoft, track: 1 });
  }, { rot: -.015 });
  g.save(); g.translate(345, 680); g.rotate(-.015);
  pop(g, t, 59.96, -250, 110, q => text(q, '≈ 42', 0, 0, { size: 120, c: C.green }), { thump: true });
  pop(g, t, 60.48, 36, 106, q => text(q, 'CROSSINGS', 0, 0, { f: MONO, size: 30, c: C.ink, track: 2 }));
  g.restore();
  // the crossing ruler 0 .. 200
  const X = 60, Y = 1010, RW = 960, RH = 70, u = RW / 200, k42 = X + 42 * u;
  pop(g, t, 61.12, X + RW / 2, Y + RH / 2, q => { shadowed(q, () => { q.fillStyle = '#fbf8f1'; q.fillRect(-RW / 2, -RH / 2, RW, RH); }, { a: .22, blur: 10, y: 4 }); q.strokeStyle = C.ink; q.lineWidth = 3; q.strokeRect(-RW / 2, -RH / 2, RW, RH); });
  if (t >= 61.84) { g.fillStyle = '#7fcf9f'; g.fillRect(k42, Y + 2, (X + RW - 2 - k42) * eo(kk(t, 61.84, .5)), RH - 4); }
  reg(61.84, 'fill', { d: .5 });
  if (t >= 63.04) { g.fillStyle = '#ee8d84'; g.fillRect(X + 2, Y + 2, (k42 - X - 2) * eo(kk(t, 63.04, .35)), RH - 4); }
  reg(63.04, 'fill', { d: .35 });
  if (t >= 61.12) {
    g.save(); g.globalAlpha = kk(t, 61.12, .22);
    text(g, '0', X, Y + RH + 30, { f: MONO, size: 20, c: C.inkSoft }); text(g, '200', X + RW, Y + RH + 30, { f: MONO, size: 20, c: C.inkSoft, align: 'right' });
    g.fillStyle = C.ink; g.fillRect(k42 - 3, Y - 26, 6, RH + 40); text(g, '42', k42, Y - 36, { f: MONO, size: 24, c: C.ink, align: 'center' });
    g.restore();
  }
  pop(g, t, 62.24, X + 120 * u, Y + 48, q => text(q, 'FAAYDA TUMHARA', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 2 }));
  pop(g, t, 62.5, X + 87 * u, Y + RH + 30, q => text(q, '↑ AB TAK AUSAT 87', 0, 0, { f: MONO, size: 19, c: C.inkSoft, track: 1 }));
  hand(g, t, 62.76, 'kam chale?', 60, 1170, { size: 52, c: C.brick, d: .4, rot: -.02 });
  arrow(g, t, 63.3, 200, 1130, X + 20 * u, Y + RH + 6, { c: C.brick, w: 5, bend: -.3, d: .3 });
  pop(g, t, 64.08, 60, 1310, q => text(q, 'FAAYDA SARKAR KA', 0, 0, { size: 76, c: C.red }), { thump: true });
  pop(g, t, 64.5, 60, 1358, q => text(q, 'ASLI PLAZA TOLL ALAG-ALAG · YEH SALAAH NAHI, HISAAB HAI', 0, 0, { f: MONO, size: 17, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 7 · the loop: next time someone says it (mint) =================
function b7(g, t) {
  pop(g, t, 65.08, 40, 310, q => navyTab(q, 'AGLI BAAR KOI BOLE'));
  pop(g, t, 66.44, 600, 600, q => fastag(q, 600, 300), { rot: .03 });
  pop(g, t, 66.8, 210, 455, q => priceTag(q, '₹3,075', { size: 66, fill: C.red, sub: 'DO' }), { thump: true, rot: -.08 });
  pop(g, t, 68.44, 60, 960, q => text(q, '200 BAAR', 0, 0, { size: 110, c: C.green }), { thump: true });
  pop(g, t, 69.12, 64, 1015, q => text(q, 'TOLL', 0, 0, { f: MONO, size: 30, c: C.ink, track: 3 }));
  pop(g, t, 69.44, 820, 920, q => stamp(q, 'MAAF', { size: 70, c: C.green, rot: -.1 }), { thump: true });
  hand(g, t, 70.04, 'toh poochna,', 60, 1150, { size: 60, c: C.ink, d: .45 });
  pop(g, t, 70.84, 540, 1310, q => text(q, 'GHAATA KISKA?', 0, 0, { size: 100, c: C.brick, align: 'center' }), { thump: true });
  const wg = measure(g, 'GHAATA KISKA?', HEAD, 100);
  if (t >= 71.4) ring(g, t, 71.4, 540, 1275, wg / 2 + 22, 82, { seed: 9, w: 7 });
  else reg(71.4, 'pen', { d: .4 });
}

setup({
  boards: [
    { t: 0, bg: 'mint', label: 'FASTAG PASS KA HISAAB', dark: false, draw: b1 },
    { t: 5.76, bg: 'blue', label: '01 · EK CROSSING', dark: false, draw: b2, wipe: 'up' },
    { t: 16.0, bg: 'cream', label: '02 · PAISA PEHLE', dark: false, draw: b3, wipe: 'up' },
    { t: 37.56, bg: 'blue', label: '03 · GHAATA SACH HAI', dark: false, draw: b4, wipe: 'up' },
    { t: 47.96, bg: 'greyblue', label: '04 · TOLL KAUN BHARTA', dark: false, draw: b5, wipe: 'up' },
    { t: 58.51, bg: 'yellow', label: '05 · TUMHARE LIYE', dark: false, draw: b6, wipe: 'up' },
    { t: 65.08, bg: 'mint', label: '06 · AGLI BAAR', dark: false, draw: b7, wipe: 'up' },
  ],
  tally: {
    rows: [
      { k: 'PASS/TRIP:', v: [[0, '₹???', C.inkSoft], [7.08, '₹15', C.ink]] },
      { k: 'ASLI/TRIP:', v: [[0, '₹???', C.inkSoft], [35.0, '₹35', C.green]] },
    ],
    ring: { t: 64.08, row: 1 },
  },
  source: 'SOURCE: IHMCL/MoRTH/NHAI REPORT · SEP 2026 · ECONOMIC TIMES',
});
