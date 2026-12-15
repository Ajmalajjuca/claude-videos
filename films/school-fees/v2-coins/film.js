// School fees, variant 2: "100 SIKKE" — the ₹1,00,000 fee as 100 coins of ₹1,000; each cost carries its coins away.
// Data-board style (shared kit.js): same voice, captions and chrome as the original; new pictures, new layout, new method.
// Every time below is a word onset from ../../audio/words.json.
import {
  setup, kitInit, ST, bakeSticker, bakePrint, loadImg, canvas, C, HEAD, MONO, HAND, W,
  clamp, eo, eio, kk, hash, reg, box, pop, slide, sticker, drawSticker, print, text, measure, typed, counter, hand,
  strokeOn, line, ring, strike, cross, tick, arrow, tape, paper, priceTag, navyTab, stamp, highlight, shadowed,
} from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

// ---------- the coin (baked once) ----------
let COIN = null, COIN_SIDE = null;
function bakeCoin() {
  const S = 128, [c, g] = canvas(S + 24, S + 24), cx = S / 2 + 12, cy = S / 2 + 10, r = S / 2;
  g.save(); g.shadowColor = 'rgba(40,25,5,.38)'; g.shadowBlur = 8; g.shadowOffsetY = 5;
  g.fillStyle = '#a8761f'; g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.fill(); g.restore();
  const gr = g.createRadialGradient(cx - r * .35, cy - r * .4, 4, cx, cy, r); gr.addColorStop(0, '#fbe39a'); gr.addColorStop(.55, '#e7b94a'); gr.addColorStop(1, '#c08a26');
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r * .9, 0, 6.283); g.fill();
  g.strokeStyle = 'rgba(120,80,15,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r * .76, 0, 6.283); g.stroke();
  for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283; g.strokeStyle = 'rgba(110,70,10,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * .92, cy + Math.sin(a) * r * .92); g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.stroke(); }
  g.font = `${S * .36}px ${HEAD}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(255,245,200,.7)'; g.fillText('₹1K', cx + 1.5, cy + 3.5); g.fillStyle = '#8a5d12'; g.fillText('₹1K', cx, cy + 2);
  COIN = { c, S, ox: cx, oy: cy };
  // the side view used for stacks: an ellipse with a ridged edge
  const [s2, q] = canvas(170, 60), rx = 76, ry = 19, th = 13, x0 = 85, y0 = 24;
  q.fillStyle = '#a8761f'; q.beginPath(); q.ellipse(x0, y0 + th, rx, ry, 0, 0, Math.PI); q.lineTo(x0 - rx, y0); q.ellipse(x0, y0, rx, ry, 0, Math.PI, 0, true); q.closePath(); q.fill();
  for (let i = 0; i < 30; i++) { const x = x0 - rx + 4 + i * (2 * rx - 8) / 29, k = Math.sqrt(1 - ((x - x0) / rx) ** 2); q.strokeStyle = 'rgba(90,55,8,.35)'; q.lineWidth = 2; q.beginPath(); q.moveTo(x, y0 + ry * k); q.lineTo(x, y0 + ry * k + th - 2); q.stroke(); }
  const g2 = q.createLinearGradient(x0 - rx, 0, x0 + rx, 0); g2.addColorStop(0, '#d9a73c'); g2.addColorStop(.45, '#fbe39a'); g2.addColorStop(1, '#c79430');
  q.fillStyle = g2; q.beginPath(); q.ellipse(x0, y0, rx, ry, 0, 0, 6.283); q.fill();
  q.strokeStyle = 'rgba(120,80,15,.5)'; q.lineWidth = 2; q.beginPath(); q.ellipse(x0, y0, rx * .78, ry * .72, 0, 0, 6.283); q.stroke();
  COIN_SIDE = { c: s2, w: 170, h: 60, top: y0 };
}
// a coin face of diameter d centred at (x, y)
function coin(g, x, y, d, { alpha = 1, glow = 0 } = {}) {
  const s = d / COIN.S;
  if (glow > 0) { g.save(); g.globalAlpha *= glow * .6; g.fillStyle = '#ffe58a'; g.beginPath(); g.arc(x, y, d * .72, 0, 6.283); g.fill(); g.restore(); }
  g.save(); g.globalAlpha *= alpha; g.drawImage(COIN.c, x - COIN.ox * s, y - COIN.oy * s, COIN.c.width * s, COIN.c.height * s); g.restore();
}
function slot(g, x, y, d, dark = false) { g.save(); g.setLineDash([5, 5]); g.strokeStyle = dark ? 'rgba(255,255,255,.22)' : 'rgba(30,30,30,.22)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, d / 2 - 2, 0, 6.283); g.stroke(); g.restore(); }
// a stack of n coins seen from the side, base at (x, y), each coin th px tall, scale s
function stack(g, x, y, n, s = 1) {
  const th = 13 * s; for (let i = 0; i < n; i++) g.drawImage(COIN_SIDE.c, x - COIN_SIDE.w * s / 2, y - (i + 1) * th - COIN_SIDE.top * s, COIN_SIDE.w * s, COIN_SIDE.h * s);
  return y - n * th - 6 * s;
}

export async function init() {
  await kitInit(); bakeCoin();
  const names = ['girl', 'owner', 'teacher_photo', 'bus', 'fan', 'tubes', 'roller', 'gavel', 'piggy', 'papa', 'house_photo', 'campus_photo', 'bank_photo', 'land_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.girl = bakeSticker(I.girl, 200); ST.owner = bakeSticker(I.owner, 128); ST.ownerS = bakeSticker(I.owner, 88);
  ST.teacher = bakePrint(I.teacher_photo, 236, 150, { border: 10, fx: .6 }); ST.bus = bakeSticker(I.bus, 110, { edge: 5 });
  ST.fan = bakeSticker(I.fan, 78, { edge: 5 }); ST.tubes = bakeSticker(I.tubes, 70, { edge: 5 }); ST.roller = bakeSticker(I.roller, 62, { edge: 5 });
  ST.gavel = bakeSticker(I.gavel, 290); ST.piggy = bakeSticker(I.piggy, 300); ST.papa = bakeSticker(I.papa, 380);
  ST.house = bakePrint(I.house_photo, 390, 250); ST.campus = bakePrint(I.campus_photo, 500, 280);
  ST.bank = bakePrint(I.bank_photo, 226, 140, { border: 10 }); ST.land = bakePrint(I.land_photo, 520, 340);
}

// ================= BOARD 1 · hook (greyblue): 100 coins, all to the owner's house? =================
function b1(g, t) {
  sticker(g, t, 1.36, 'girl', 190, 700);
  pop(g, t, 1.6, 190, 965, q => text(q, 'HAR BACCHA', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  // 100 coins rain into a 10 x 10 block on "saalana ek lakh"
  reg(2.0, 'fill', { d: .8 }); [0, 30, 60, 99].forEach((k, i) => reg(2.0 + k * .008 + .2, 'coin', { i }));
  for (let k = 0; k < 100; k++) {
    const a = 2.0 + k * .008; if (t < a) break;
    const u = kk(t, a, .22), x = 600 + (k % 10) * 40, y = 420 + Math.floor(k / 10) * 40;
    coin(g, x, y - (1 - u * u) * 260, 36, { alpha: clamp(u * 2) });
  }
  pop(g, t, 2.62, 790, 880, q => priceTag(q, '₹1,00,000', { size: 66, sub: 'HAR SAAL' }), { thump: true, rot: -.04 });
  pop(g, t, 3.58, 790, 985, q => text(q, '100 SIKKE · 1 SIKKA = ₹1,000', 0, 0, { f: MONO, size: 21, c: C.ink, align: 'center', track: 1 }));
  sticker(g, t, 4.68, 'owner', 205, 1170);
  pop(g, t, 5.36, 330, 1075, q => navyTab(q, 'MAALIK', { size: 26 }));
  arrow(g, t, 5.74, 610, 960, 600, 1130, { c: C.red, w: 6, bend: .35, dash: true });
  print(g, t, 6.38, 'house', 800, 1225, { rot: .025 });
  ring(g, t, 6.5, 800, 1225, 225, 140, { seed: 2 });
  hand(g, t, 6.62, 'sab ghar?', 690, 1052, { size: 52, d: .4 });
}

// ================= BOARD 2 · maan lo (charcoal) =================
function b2(g, t) {
  pop(g, t, 7.85, 40, 300, q => navyTab(q, 'MAAN LO', { fill: C.yellow, c: C.ink }));
  hand(g, t, 8.2, 'ek example', 270, 312, { size: 40, c: '#e9e4da', d: .45 });
  pop(g, t, 9.02, 40, 395, q => navyTab(q, 'TIER-2 SHEHAR', { size: 24 }));
  counter(g, t, 9.9, .55, 0, 20, 54, 545, { suf: ' CRORE', size: 128, c: C.white });
  pop(g, t, 11.0, 60, 605, q => text(q, 'LAGAAKE  ·  EK SCHOOL', 0, 0, { f: MONO, size: 26, c: C.grey, track: 3 }));
  // 1,500 seats: a 50 x 30 field of dots filling while the voice says "1500 seats"
  const ta = 11.5, tb = 12.95, n = Math.round(clamp((t - ta) / (tb - ta)) * 1500);
  reg(ta, 'fill', { d: tb - ta });
  if (t >= ta - .1) {
    for (let i = 0; i < 1500; i++) {
      const x = 72 + (i % 50) * 19.2, y = 655 + Math.floor(i / 50) * 11.6;
      g.fillStyle = i < n ? C.yellow : 'rgba(255,255,255,.09)'; g.beginPath(); g.arc(x, y, 4.2, 0, 6.283); g.fill();
    }
    text(g, `${(Math.round(n / 10) * 10).toLocaleString('en-IN')} SEATS`, 60, 1065, { size: 62, c: n >= 1500 ? C.yellow : C.white });
  }
  pop(g, t, 13.3, 860, 1040, q => stamp(q, 'CBSE', { size: 50, c: '#36b36e', rot: -.12 }), { thump: true });
  print(g, t, 14.04, 'campus', 540, 1232, { rot: -.02 });
  hand(g, t, 14.3, 'khula!', 860, 1180, { size: 50, c: C.yellow, d: .3 });
}

// ================= BOARD 3 · where the coins go (cream) =================
// grid: coin i at column i % 10, row i / 10. Coins leave from the end; 0..7 stay.
const GX = 82, GY = 382, GS = 50, GD = 45;
const gpos = i => [GX + (i % 10) * GS, GY + Math.floor(i / 10) * GS];
const ROWS = [
  { y: 890, n: 55, a: 18.88, b: 21.6, lab: 19.24, amt: 20.72, l1: 'TEACHERS + STAFF', l2: 'SALARY', v: '−₹55,000' },
  { y: 1048, n: 25, a: 24.9, b: 28.1, lab: 24.76, amt: 27.74, l1: 'BUS · BIJLI', l2: 'LABS · MAINT.', v: '−₹25,000' },
  { y: 1206, n: 12, a: 32.1, b: 33.9, lab: 32.26, amt: 33.46, l1: 'BUILDING LOAN', l2: 'BANK EMI', v: '−₹12,000' },
];
// every moving coin: grid index, row, start time, destination
const MOVES = []; { let idx = 99; ROWS.forEach((r, ri) => { for (let k = 0; k < r.n; k++) { const s = r.a + (r.b - r.a - .5) * (r.n > 1 ? k / (r.n - 1) : 0); MOVES.push({ i: idx--, ri, k, s }); } }); }
const LEAVE = Object.fromEntries(MOVES.map(m => [m.i, m]));
const spos = (r, k) => [640 + (k % 14) * 29, r.y + 42 + Math.floor(k / 14) * 29];
const VALUES = [{ a: 17.08, v: '₹1,00,000', c: C.green }, { a: 23.0, v: '₹45,000', c: C.green }, { a: 30.04, v: '₹20,000', c: C.green }, { a: 36.22, v: '₹8,000', c: C.red }];
function b3(g, t) {
  pop(g, t, 15.95, 40, 300, q => navyTab(q, 'SIKKE KAHAN GAYE?'));
  pop(g, t, 16.2, 470, 308, q => text(q, '1 BACCHA · 1 SAAL', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 2 }));
  // the grid: empty slots + coins popping in row by row on "ek lakh"
  reg(16.74, 'fill', { d: .4 }); reg(16.9, 'coin', { i: 0 }); reg(17.1, 'coin', { i: 1 });
  for (let i = 0; i < 100; i++) {
    const a = 16.74 + i * .004; if (t < a) break;
    const [x, y] = gpos(i); slot(g, x, y, GD);
  }
  // trays (rows): photo · label · amount · coin strip
  for (const r of ROWS) {
    pop(g, t, r.lab, 300, r.y, q => {
      text(q, r.l1, 0, 32, { f: MONO, size: 22, c: C.ink, track: 1 }); text(q, r.l2, 0, 60, { f: MONO, size: 22, c: C.ink, track: 1 });
      q.save(); q.setLineDash([10, 8]); q.strokeStyle = 'rgba(30,30,30,.3)'; q.lineWidth = 2.5; q.beginPath(); q.roundRect(318, 18, 410, 128, 14); q.stroke(); q.restore();
      q.fillStyle = 'rgba(30,30,30,.045)'; q.beginPath(); q.roundRect(318, 18, 410, 128, 14); q.fill();
    }, { dy: 6 });
    pop(g, t, r.amt, 300, r.y + 120, q => text(q, r.v, 0, 0, { size: 44, c: C.red }), { thump: true });
  }
  print(g, t, 18.88, 'teacher', 158, 968, { rot: -.025 });
  sticker(g, t, 25.02, 'bus', 95, 1095);
  sticker(g, t, 25.7, 'fan', 228, 1088, { from: .7 });
  sticker(g, t, 26.36, 'tubes', 92, 1180, { from: .7 });
  sticker(g, t, 26.98, 'roller', 222, 1172, { from: .7 });
  print(g, t, 31.92, 'bank', 152, 1292, { rot: -.03 });
  // coins: resting in the grid, moving, or resting in a tray
  const glow = kk(t, 36.4, .3);
  for (let i = 0; i < 100; i++) {
    const a = 16.74 + i * .004; if (t < a) continue;
    const u0 = eo(kk(t, a, .16)), [gx, gy] = gpos(i), m = LEAVE[i];
    if (!m || t < m.s) { coin(g, gx, gy, GD * (.7 + .3 * u0), { alpha: u0, glow: i < 8 ? glow : 0 }); continue; }
    const r = ROWS[m.ri], [sx, sy] = spos(r, m.k), u = eio(kk(t, m.s, .5)), d = GD + (26 - GD) * u;
    coin(g, gx + (sx - gx) * u, gy + (sy - gy) * u - Math.sin(u * Math.PI) * 60, d);
  }
  MOVES.forEach(m => { if (m.k % 6 === 0) reg(m.s + .45, 'coin', { i: m.k / 6 }); });
  // the counter: coins left in hand
  const left = 100 - MOVES.filter(m => t >= m.s + .25).length;
  pop(g, t, 17.08, 600, 0, q => {
    text(q, 'HAATH MEIN', 10, 420, { f: MONO, size: 24, c: C.inkSoft, track: 3 });
    text(q, String(left), 0, 612, { size: 196, c: left === 8 && t >= 36.22 ? C.red : C.ink });
    text(q, 'SIKKE', 12, 690, { f: MONO, size: 30, c: C.ink, track: 4 });
  }, { dy: 0 });
  // the value line: dims while coins move, the new value thumps on its word
  let vi = -1; VALUES.forEach((v, i) => { if (t >= v.a) vi = i; reg(v.a, 'stamp'); });
  if (vi >= 0) {
    const V = VALUES[vi], moving = MOVES.some(m => t >= m.s && t < m.s + .5) || (vi < 3 && t >= ROWS[vi].a);
    if (vi === 3) highlight(g, 598, 708, measure(g, '= ₹8,000', HEAD, 64) + 24, 66, kk(t, 36.5, .22));
    pop(g, t, V.a, 610, 760, q => text(q, '= ' + V.v, 0, 0, { size: 64, c: V.c, alpha: moving ? .3 : 1 }), { thump: false, dy: 4, sfx: null });
  }
  pop(g, t, 17.3, 612, 815, q => text(q, '1 SIKKA = ₹1,000', 0, 0, { f: MONO, size: 21, c: C.inkSoft, track: 2 }));
  ring(g, t, 36.56, GX + 3.5 * GS, GY, 225, 44, { seed: 5, w: 7 });
  hand(g, t, 35.72, 'sirf!', 880, 690, { size: 56, d: .35 });
}

// ================= BOARD 4 · Papa's question (pale blue) =================
const PAPA_HANDS = [272, 985];        // where his cupped hands are in the cut-out (screen space)
function b4(g, t) {
  pop(g, t, 37.55, 40, 300, q => navyTab(q, 'PAPA KA SAWAAL'));
  sticker(g, t, 37.6, 'papa', 300, 735);
  pop(g, t, 37.95, 300, 1125, q => text(q, 'PAPA', 0, 0, { size: 44, align: 'center' }));
  // 8 coins land one by one in his cupped hands on "hairaan hokar poocha"
  for (let k = 0; k < 8; k++) {
    const a = 38.0 + k * .09; if (k % 3 === 0) reg(a, 'coin', { i: k });
    if (t < a) continue; const u = eo(kk(t, a, .18));
    coin(g, PAPA_HANDS[0] - 57 + (k % 4) * 38, PAPA_HANDS[1] + Math.floor(k / 4) * 30 - (1 - u) * 40, 36, { alpha: u });
  }
  pop(g, t, 38.68, 560, 1010, q => text(q, '8 SIKKE', 0, 0, { f: MONO, size: 28, c: C.ink, track: 3 }));
  arrow(g, t, 38.75, 555, 1000, 400, PAPA_HANDS[1] + 10, { c: C.ink, w: 4, bend: .25, d: .25 });
  pop(g, t, 38.9, 800, 560, q => paper(q, 450, 330, { fill: '#fff3c4', ruled: false, seed: 6 }), { rot: .03 });
  g.save(); g.translate(800, 560); g.rotate(.03);
  hand(g, t, 39.38, 'Matlab', -190, -60, { size: 62, c: C.ink, d: .3, rot: 0 });
  hand(g, t, 39.68, '₹8,000 hi', -190, 25, { size: 68, c: C.brick, d: .5, rot: 0 });
  hand(g, t, 40.72, 'bache?', -190, 108, { size: 62, c: C.ink, d: .35, rot: 0 });
  g.restore();
  hand(g, t, 41.54, 'Haan...', 620, 1150, { size: 58, c: C.ink, d: .3 });
  pop(g, t, 42.18, 540, 1300, q => text(q, 'ULTA HAI.', 0, 0, { size: 118, c: C.brick, align: 'center' }), { thump: true });
}

// ================= BOARD 5 · the law, and the slow years (charcoal) =================
function calPage(q, i, n) {
  const w = 180, h = 230;
  shadowed(q, () => { q.fillStyle = '#fbfaf6'; q.fillRect(-w / 2, -h / 2, w, h); }, { a: .4 });
  q.fillStyle = C.red; q.fillRect(-w / 2, -h / 2, w, 52);
  for (const x of [-50, 50]) { q.fillStyle = C.charcoal; q.beginPath(); q.arc(x, -h / 2 + 12, 6, 0, 6.283); q.fill(); }
  text(q, `SAAL ${i + 1}`, 0, -h / 2 + 42, { f: MONO, size: 22, c: '#fff', align: 'center', track: 2 });
  text(q, n.toLocaleString('en-IN'), 0, 28, { size: 54, c: C.ink, align: 'center' });
  text(q, 'BACCHE', 0, 62, { f: MONO, size: 18, c: C.inkSoft, align: 'center', track: 2 });
  q.fillStyle = 'rgba(30,30,30,.1)'; q.fillRect(-70, 84, 140, 14); q.fillStyle = i === 4 ? C.mustard : '#d3a24a'; q.fillRect(-70, 84, 140 * n / 1500, 14);
}
function b5(g, t) {
  pop(g, t, 43.2, 40, 300, q => navyTab(q, 'KANOON KYA KEHTA HAI', { fill: C.yellow, c: C.ink }));
  sticker(g, t, 43.72, 'gavel', 220, 520, { rot: -.05 });
  sticker(g, t, 44.56, 'piggy', 790, 530);
  pop(g, t, 45.04, 790, 700, q => stamp(q, 'NON-PROFIT', { size: 42, c: '#36b36e', rot: -.08 }), { thump: true });
  pop(g, t, 45.7, 790, 375, q => navyTab(q, 'SCHOOL TRUST', { size: 24, fill: C.white, c: C.ink }), { dy: 6 });
  // profit tries to leave the trust for the owner: blocked
  sticker(g, t, 46.86, 'ownerS', 150, 815);
  pop(g, t, 47.0, 70, 960, q => navyTab(q, 'MAALIK', { size: 22 }));
  arrow(g, t, 47.0, 690, 760, 300, 840, { c: '#e9e4da', w: 5, bend: -.15, d: .3, dash: true });
  for (let k = 0; k < 3; k++) {
    const a = 47.1 + k * .1; if (t < a) continue; const u = eio(kk(t, a, .4)), back = eo(kk(t, 47.75, .3));
    const x = 700 - 210 * u + 60 * back + k * 34, y = 700 + 90 * u - Math.sin(u * Math.PI) * 50;
    coin(g, x, y, 44);
  }
  reg(47.15, 'coin', { i: 0 }); reg(47.35, 'coin', { i: 2 });
  cross(g, t, 47.62, 520, 805, 42, { c: C.red });
  pop(g, t, 47.92, 520, 905, q => stamp(q, 'BLOCKED', { size: 38, c: C.red, rot: .08 }), { thump: true });
  // 800-1,000 children take five years
  pop(g, t, 49.32, 60, 1040, q => text(q, '800', 0, 0, { size: 70, c: C.white }));
  pop(g, t, 50.16, 60 + measure(g, '800', HEAD, 70) + 12, 1040, q => text(q, '– 1,000 BACCHE', 0, 0, { size: 70, c: C.white }));
  pop(g, t, 51.16, 80 + measure(g, '800', HEAD, 70) + measure(g, '– 1,000 BACCHE', HEAD, 70) + 16, 1040, q => text(q, '/ 1,500 SEATS', 0, 0, { f: MONO, size: 22, c: C.grey, track: 2 }), { dy: 4 });
  [200, 400, 600, 800, 1000].forEach((n, i) => pop(g, t, 50.56 + i * .3, 140 + i * 200, 1195, q => calPage(q, i, n), { sfx: 'bar', rot: (hash(i) - .5) * .06 }));
  [0, 1, 2, 3, 4].forEach(i => reg(50.56 + i * .3, 'bar', { i }));
  ring(g, t, 52.24, 940, 1195, 112, 140, { seed: 8, w: 7 });
  hand(g, t, 52.3, '~5 saal!', 735, 950, { size: 56, c: C.red, d: .35 });
}

// ================= BOARD 6 · the real wealth (mint) =================
function b6(g, t) {
  pop(g, t, 53.66, 40, 300, q => navyTab(q, 'ASLI WEALTH'));
  pop(g, t, 54.34, 240, 450, q => priceTag(q, 'FEES ₹8,000', { size: 44 }), { rot: -.04 });
  strike(g, t, 55.02, 60, 440, 420, 452, { c: C.red, w: 9 });
  hand(g, t, 55.1, 'nahi!', 150, 590, { size: 60, d: .3 });
  print(g, t, 55.6, 'land', 770, 570, { rot: .02 });
  pop(g, t, 56.14, 520, 790, q => navyTab(q, 'CAMPUS KI ZAMEEN', { size: 24 }));
  // two stacks: fees saving stays short, the land value climbs
  const base = 1300;
  pop(g, t, 54.6, 0, 0, q => { q.fillStyle = 'rgba(30,30,30,.55)'; q.fillRect(60, base, 960, 4); }, { dy: 0, sfx: null });
  if (t >= 54.6) {
    const n = Math.min(8, Math.floor((t - 54.6) / .05) + 1), top = stack(g, 230, base, n, .95);
    if (t >= 54.9) text(g, '₹8,000', 230, top - 16, { size: 40, c: C.inkSoft, align: 'center' });
  }
  [0, 4].forEach(k => reg(54.6 + k * .05, 'coin', { i: k }));
  reg(56.78, 'rise', { d: .8 });
  if (t >= 56.78) {
    const n = 8 + Math.round(30 * eo(kk(t, 56.78, .85))), top = stack(g, 820, base, n, .95);
    const [x1, y1] = [930, top + 10]; strokeOn(g, [[930, base - 40], [x1, y1]], kk(t, 56.9, .6), { c: C.green, w: 9 });
    if (t >= 57.5) strokeOn(g, [[x1 - 26, y1 + 30], [x1, y1], [x1 + 26, y1 + 30]], 1, { c: C.green, w: 9 });
  }
  pop(g, t, 57.14, 380, 1020, q => { text(q, 'ZAMEEN KI', 0, 0, { size: 66, c: C.green, align: 'center' }); text(q, 'KEEMAT ↑', 0, 76, { size: 66, c: C.green, align: 'center' }); }, { thump: true });
}

setup({ bg: null,
  boards: [
    { t: 0, bg: 'greyblue', label: '100 SIKKE KA HISAAB', dark: false, draw: b1 },
    { t: 7.62, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2, wipe: 'up' },
    { t: 15.72, bg: 'cream', label: '02 · SIKKE KAHAN GAYE', dark: false, draw: b3, wipe: 'up' },
    { t: 37.3, bg: 'blue', label: '03 · PAPA KA SAWAAL', dark: false, draw: b4, wipe: 'up' },
    { t: 42.95, bg: 'charcoal', label: '04 · KANOON', dark: true, draw: b5, wipe: 'up' },
    { t: 53.45, bg: 'mint', label: '05 · ASLI WEALTH', dark: false, draw: b6, wipe: 'up' },
  ],
});
