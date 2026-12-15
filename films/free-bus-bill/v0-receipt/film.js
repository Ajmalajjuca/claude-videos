// Free bus bill, version 0 "RECEIPT": the ₹0 ticket vs the bill behind it, worked like a bill. The ticket value is
// summed line by line on a taped receipt (868 crore tickets x ₹26 = ₹22,960 crore), the payment to the bus
// corporations is taken off, and what is still due is the hero number, struck and rewritten (₹22,960 CR -> ₹6,365 CR).
// Arjun male voice (Hinglish, 87.6 s, 2026-12-14): every time below is a word onset from ../audio/words.json
// (whisper timestamps aligned to the script words). The voice rounds some numbers aloud (~23,000 / 16,600 /
// 6,400 crore); the boards show the exact figures, which agree with the rounded ones.
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, C, HEAD, MONO, HAND, clamp, eo, kk, reg,
  pop, sticker, print, text, measure, typed, counter, hand, strokeOn, ring, strike, tick, cross, arrow,
  paper, priceTag, navyTab, stamp, highlight, bubble, shadowed, pin } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // every picture is a real photo (see CREDITS.txt): cut-outs from the library, prints for places
  const names = ['woman', 'bus_photo', 'mummy', 'temple_photo', 'papa', 'cond', 'bus2', 'wallet', 'vidhana_photo', 'calc', 'family_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.woman = bakeSticker(I.woman, 360);
  ST.bus = bakePrint(I.bus_photo, 680, 400, { fx: .45 });
  ST.mummy = bakeSticker(I.mummy, 170, { edge: 6 });
  ST.temple = bakePrint(I.temple_photo, 380, 400, { fy: .45 });
  ST.papa = bakeSticker(I.papa, 210, { edge: 6 });
  ST.cond = bakeSticker(I.cond, 400);
  ST.bus2 = bakeSticker(I.bus2, 420, { edge: 6 });
  ST.wallet = bakeSticker(I.wallet, 430);
  ST.vidhana = bakePrint(I.vidhana_photo, 470, 310, { fy: .6 });
  ST.calc = bakeSticker(I.calc, 170, { edge: 6 });
  ST.family = bakePrint(I.family_photo, 440, 340, { fy: .45 });
}

// a code-drawn bus ticket centred at its origin (w x h), notched at the stub, fare drawn separately
function ticket(q, w, h, { small = false } = {}) {
  const r = h * .08, nx = -w / 2 + w * .27;
  shadowed(q, () => {
    q.fillStyle = '#fbf1d6'; q.beginPath(); q.moveTo(-w / 2, -h / 2);
    q.lineTo(nx - r, -h / 2); q.arc(nx, -h / 2, r, Math.PI, 0, false); q.lineTo(w / 2, -h / 2); q.lineTo(w / 2, h / 2);
    q.lineTo(nx + r, h / 2); q.arc(nx, h / 2, r, 0, Math.PI, true); q.lineTo(-w / 2, h / 2); q.closePath(); q.fill();
  }, { a: .3, blur: small ? 8 : 18, y: small ? 4 : 8 });
  q.save(); q.strokeStyle = 'rgba(30,30,30,.45)'; q.lineWidth = small ? 2 : 3; q.setLineDash(small ? [5, 5] : [9, 8]);
  q.beginPath(); q.moveTo(nx, -h / 2 + r + 4); q.lineTo(nx, h / 2 - r - 4); q.stroke(); q.restore();
  q.fillStyle = C.brick; q.fillRect(nx + 4, -h / 2, w / 2 - nx - 4, small ? 8 : 14);
  if (small) return;
  q.save(); q.translate(-w / 2 + w * .135, 0); q.rotate(-Math.PI / 2);
  text(q, 'NO. 0847261', 0, 8, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }); q.restore();
  const x0 = nx + 30;
  text(q, 'BUS TICKET', x0, -h / 2 + 62, { f: MONO, size: 30, c: C.ink, track: 3 });
  text(q, 'MAHILA · SHAKTI', x0, -h / 2 + 96, { f: MONO, size: 20, c: C.inkSoft, track: 2 });
  q.fillStyle = 'rgba(30,30,30,.25)'; q.fillRect(x0, -h / 2 + 116, w / 2 - x0 - 26, 2);
  text(q, 'FARE', x0, h / 2 - 40, { f: MONO, size: 24, c: C.ink, track: 3 });
}
// a small ₹0 ticket (centred), for re-use as a prop
function miniTicket(q, w = 230, h = 112, fare = '₹0') { ticket(q, w, h, { small: true }); text(q, fare, w * .41, h * .27, { size: h * .36, c: C.green, align: 'right' }); }

// ================= BOARD 1 · hook: the ₹0 ticket and the bill =================
function b1(g, t) {
  // the ticket is on the board from frame 0 (thumbnail); the woman lands at 0.1; fare stamps in on "Zero"
  reg(.04, 'pop');
  g.save(); g.translate(690, 575); g.rotate(-.05); ticket(g, 580, 300); g.restore();
  sticker(g, t, .1, 'woman', 215, 600);
  pop(g, t, .4, 640, 385, q => text(q, 'TUMHARA TICKET', 0, 0, { f: MONO, size: 24, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 1.26, 690, 575, q => { text(q, '₹0', 270, 125, { size: 150, c: C.green, align: 'right' }); }, { thump: true, rot: -.05 });
  hand(g, t, 1.58, 'free!', 470, 832, { size: 62, c: C.green, d: .3 });
  arrow(g, t, 2.49, 820, 760, 760, 900, { c: C.red, w: 6, bend: -.3, dash: true });
  // the bill behind it ("पर उसका bill?")
  pop(g, t, 2.82, 540, 1130, q => {
    paper(q, 940, 400, { seed: 4, tapeW: 160 });
    text(q, 'USKA BILL', -430, -118, { size: 56, c: C.ink });
    text(q, 'FREE SAFAR KA · JUNE 2023 → AB TAK', 430, -124, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-430, -96, 860, 3);
  }, { rot: .01 });
  g.save(); g.translate(540, 1130); g.rotate(.01);
  pop(g, t, 3.48, -430, -48, q => text(q, 'LAGBHAG', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 3 }));
  counter(g, t, 3.82, .8, 0, 22960, -430, 70, { size: 136, c: C.red });
  const wN = measure(g, '₹22,960', HEAD, 136);
  pop(g, t, 4.92, -430 + wN + 22, 70, q => text(q, 'CRORE', 0, 0, { size: 70, c: C.red }), { thump: true });
  g.restore();
  ring(g, t, 5.2, 520, 1175, 450, 96, { seed: 3, w: 7 });
}

// ================= BOARD 2 · the scheme =================
function b2(g, t) {
  pop(g, t, 5.85, 40, 300, q => navyTab(q, 'KARNATAKA · SHAKTI SCHEME', { fill: C.yellow, c: C.ink }));
  typed(g, t, 6.66, 'JUNE 2023 SE', 50, 470, { size: 96, c: C.ink }, 18);
  pop(g, t, 7.94, 54, 540, q => text(q, 'LADIES KE LIYE', 0, 0, { f: MONO, size: 30, c: C.inkSoft, track: 3 }));
  print(g, t, 8.64, 'bus', 400, 860, { rot: -.025 });
  pop(g, t, 8.9, 80, 1110, q => navyTab(q, 'GOVERNMENT BUS', { size: 30 }));
  pop(g, t, 9.26, 880, 1060, q => stamp(q, 'FREE', { size: 96, c: C.green, rot: -.12 }), { thump: true });
  pop(g, t, 9.62, 880, 1200, q => {
    text(q, 'KSRTC · BMTC', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 1 });
    text(q, 'NWKRTC · KKRTC', 0, 34, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 1 });
  });
}

// ================= BOARD 3 · at home: mummy to the temple, papa saves =================
function b3(g, t) {
  pop(g, t, 10.09, 40, 300, q => navyTab(q, 'GHAR MEIN'));
  sticker(g, t, 10.09, 'mummy', 140, 790);
  pop(g, t, 10.2, 140, 1180, q => text(q, 'MUMMY', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 3 }));
  pop(g, t, 10.63, 290, 430, q => navyTab(q, 'HAR HAFTE', { size: 24, fill: C.yellow, c: C.ink }));
  print(g, t, 10.96, 'temple', 470, 700, { rot: .02 });
  pop(g, t, 11.1, 470, 935, q => text(q, 'MANDIR', 0, 0, { f: MONO, size: 24, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 11.28, 470, 1030, q => miniTicket(q), { thump: true, rot: -.06 });
  arrow(g, t, 11.46, 205, 640, 270, 620, { c: C.ink, w: 5, bend: -.3, d: .25 });
  sticker(g, t, 12.26, 'papa', 880, 770);
  pop(g, t, 12.4, 880, 1180, q => text(q, 'PAPA', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'center', track: 3 }));
  hand(g, t, 12.58, 'khush!', 770, 470, { size: 62, c: C.green, d: .3 });
  pop(g, t, 13.6, 880, 1112, q => priceTag(q, 'KHARCHA BACHA', { size: 30, fill: C.green }), { thump: true, rot: -.04 });
  // what everyone thinks
  pop(g, t, 14.48, 540, 1290, q => {
    bubble(q, 900, 150, -380, -95);
    text(q, 'SAB SOCHTE HAIN:', -410, -38, { f: MONO, size: 20, c: C.inkSoft, track: 2 });
  });
  hand(g, t, 15.4, 'free hai, toh', 130, 1325, { size: 48, c: C.ink, d: .4 });
  hand(g, t, 16.22, 'cost kisi ki nahi', 480, 1325, { size: 48, c: C.brick, d: .5 });
}

// ================= BOARD 4 · the question: whose name is on the bill? =================
function b4(g, t) {
  hand(g, t, 17.43, 'aakhir tak ruko...', 80, 420, { size: 64, c: C.ink, d: .5 });
  pop(g, t, 18.84, 540, 820, q => {
    paper(q, 820, 600, { seed: 7, tapeW: 150 });
    text(q, 'BILL', -360, -190, { size: 90, c: C.ink });
    text(q, 'SHAKTI · FREE SAFAR', 360, -200, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 2 });
    q.fillStyle = C.ink; q.fillRect(-360, -165, 720, 3);
  }, { rot: -.015 });
  g.save(); g.translate(540, 820); g.rotate(-.015);
  pop(g, t, 19.04, -360, -80, q => { text(q, 'AMOUNT', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 3 }); text(q, '₹22,960 CR', 720, 6, { size: 58, c: C.red, align: 'right' }); });
  pop(g, t, 19.86, -360, 60, q => text(q, 'KISKE NAAM?', 0, 0, { f: MONO, size: 30, c: C.ink, track: 3 }));
  pop(g, t, 20.26, -360, 110, q => { q.fillStyle = 'rgba(30,30,30,.5)'; q.fillRect(0, 70, 720, 3); });
  pop(g, t, 20.58, 0, 160, q => text(q, '?????', 0, 0, { size: 110, c: C.brick, align: 'center' }), { thump: true });
  g.restore();
  hand(g, t, 20.9, 'aakhir mein batata hoon', 300, 1240, { size: 44, c: C.brick, d: .5 });
}

// ================= BOARD 5 · the bill, line by line =================
const ROWS = [
  { y: 545, a: 22.48, amt: 22.88, l1: 'FREE TICKETS', l2: 'AB TAK', v: '868 CRORE' },
  { y: 655, a: 25.49, amt: 26.46, l1: '× EK TICKET', l2: 'AVERAGE', v: '₹26' },
  { y: 790, a: 27.2, amt: 27.3, l1: 'TOTAL', l2: 'TICKET VALUE', v: '₹22,960 CR' },
];
function b5(g, t) {
  pop(g, t, 21.4, 40, 300, q => navyTab(q, 'AB HISAAB DEKHO'));
  pop(g, t, 21.84, 370, 680, q => {
    paper(q, 660, 520, { seed: 3, tapeW: 150 });
    text(q, 'SHAKTI · BILL', -300, -195, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, 'JUN 2023 → DEC 2026', 300, -195, { f: MONO, size: 19, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-300, -176, 600, 3);
  }, { rot: -.01 });
  g.save(); g.translate(370, 680); g.rotate(-.01); g.translate(-370, -680);
  for (const r of ROWS) {
    const big = r.l1 === 'TOTAL';
    pop(g, t, r.a, 70, r.y, q => { text(q, r.l1, 0, -6, { f: MONO, size: big ? 26 : 23, c: C.ink, track: 1 }); text(q, r.l2, 0, 24, { f: MONO, size: 21, c: C.inkSoft, track: 1 }); }, { dy: 6 });
    pop(g, t, r.amt, 670, r.y + 16, q => text(q, r.v, 0, 0, { size: big ? 52 : 44, c: big ? C.red : C.ink, align: 'right' }), { thump: big });
  }
  pop(g, t, 27.1, 370, 725, q => { q.strokeStyle = C.ink; q.lineWidth = 3; q.setLineDash([12, 9]); q.beginPath(); q.moveTo(-300, 0); q.lineTo(300, 0); q.stroke(); }, { sfx: null }); reg(27.1, 'pen', { d: .2 });
  g.restore();
  // right column: the tickets, the daily run
  pop(g, t, 24.7, 885, 455, q => { for (let k = 2; k >= 0; k--) { q.save(); q.translate(k * 14 - 14, k * -16 + 16); q.rotate(-.12 + k * .1); if (!k) miniTicket(q); else ticket(q, 230, 112, { small: true }); q.restore(); } });
  pop(g, t, 24.94, 885, 560, q => text(q, 'KAT CHUKE', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 26.96, 885, 625, q => priceTag(q, 'ASLI ₹26', { size: 34, fill: C.red }), { thump: true, rot: -.04 });
  pop(g, t, 27.61, 885, 820, q => {
    paper(q, 300, 220, { fill: '#e6eef3', ruled: false, seed: 9, tapeW: 80 });
    text(q, 'AAJKAL DAILY', -125, -62, { f: MONO, size: 22, c: C.navy, track: 2 });
    q.fillStyle = 'rgba(30,30,30,.25)'; q.fillRect(-125, -44, 250, 2);
  }, { rot: .03 });
  g.save(); g.translate(885, 820); g.rotate(.03);
  pop(g, t, 28.6, -125, 26, q => text(q, '~75 LAKH', 0, 0, { size: 50, c: C.ink }), { thump: true });
  pop(g, t, 29.52, -125, 70, q => text(q, 'FREE RIDES', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 2 }));
  g.restore();
  // the hero: every day
  pop(g, t, 30.65, 60, 1060, q => text(q, 'MATLAB HAR DIN  ↓', 0, 0, { f: MONO, size: 28, c: C.brick, track: 2 }));
  pop(g, t, 31.38, 60, 1105, q => text(q, 'LAGBHAG', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 3 }));
  const wv = measure(g, '₹20 CRORE', HEAD, 130);
  highlight(g, 44, 1150, wv + 26, 118, kk(t, 32.66, .24));
  pop(g, t, 31.78, 54, 1240, q => text(q, '₹20 CRORE', 0, 0, { size: 130, c: C.red }), { thump: true });
  arrow(g, t, 28.0, 885, 930, 790, 1080, { c: C.red, w: 5, bend: -.3, dash: true });
  hand(g, t, 33.46, 'bina kisi ke pay kiye', 70, 1340, { size: 50, c: C.ink, d: .5 });
  pop(g, t, 34.29, 820, 1320, q => stamp(q, 'PAID ₹0', { size: 44, c: C.green, rot: -.1 }), { thump: true });
}

// ================= BOARD 6 · who pays the conductor, the diesel, the bus? =================
function b6(g, t) {
  pop(g, t, 34.94, 40, 300, q => navyTab(q, 'PAR KHARCHA TOH HAI', { fill: C.yellow, c: C.ink }));
  sticker(g, t, 35.36, 'cond', 290, 720);
  pop(g, t, 35.5, 290, 1010, q => text(q, 'CONDUCTOR', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 3 }));
  pop(g, t, 35.86, 790, 500, q => priceTag(q, 'SALARY', { size: 50, fill: C.red }), { thump: true, rot: -.04 });
  pop(g, t, 36.62, 790, 650, q => priceTag(q, 'DIESEL', { size: 50, fill: C.red }), { thump: true, rot: .03 });
  pop(g, t, 37.28, 790, 800, q => priceTag(q, 'BUS', { size: 50, fill: C.red, sub: 'KA KHARCHA' }), { thump: true, rot: -.02 });
  line(g, t, 37.9, [[620, 900], [960, 896]], { c: C.ink, w: 5, d: .25 });
  pop(g, t, 38.26, 54, 1170, q => text(q, 'YE SAB', 0, 0, { size: 100, c: C.ink }), { dy: 10 });
  pop(g, t, 38.54, 54, 1310, q => text(q, 'KAUN DETA HAI?', 0, 0, { size: 104, c: C.brick }), { thump: true });
  strokeOn(g, [[56, 1338], [520, 1332], [930, 1340]], kk(t, 38.9, .3), { c: C.red, w: 7 }); reg(38.9, 'pen', { d: .3 });
}
function line(g, t, a, pts, o) { reg(a, 'pen', { d: o.d || .3 }); strokeOn(g, pts, kk(t, a, o.d || .3), o); }

// ================= BOARD 7 · every ticket is counted and paid back; what is still due =================
const LEFT = [{ v: '₹22,960 CR', a: 40.18, end: 45.58 }, { v: '₹6,365 CR', a: 46.64, end: 1e9 }];
function b7(g, t) {
  pop(g, t, 39.41, 40, 300, q => navyTab(q, 'HAR FREE TICKET GINA JAATA HAI'));
  pop(g, t, 39.86, 160, 470, q => miniTicket(q, 200, 98), { rot: -.08 });
  pop(g, t, 40.18, 290, 470, q => text(q, '× 868 CR', 0, 18, { size: 50, c: C.ink }));
  pop(g, t, 41.18, 160, 640, q => navyTab(q, 'SARKAR', { size: 34 }));
  arrow(g, t, 41.86, 330, 640, 560, 600, { c: C.green, w: 6, bend: -.25, d: .35 });
  pop(g, t, 42.0, 400, 560, q => text(q, 'PAISA WAPAS', 0, 0, { f: MONO, size: 20, c: C.green, align: 'center', track: 2 }));
  sticker(g, t, 42.18, 'bus2', 790, 560);
  pop(g, t, 42.5, 790, 700, q => text(q, 'BUS CORPORATION', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  // the ledger
  pop(g, t, 43.16, 540, 950, q => {
    paper(q, 940, 220, { seed: 12, tapeW: 140, ruled: false });
    text(q, 'MIL CHUKE', -430, -40, { f: MONO, size: 26, c: C.ink, track: 2 });
    text(q, 'PENDING', -430, 60, { f: MONO, size: 26, c: C.ink, track: 2 });
    q.fillStyle = 'rgba(30,30,30,.25)'; q.fillRect(-430, 6, 860, 2);
  }, { rot: -.01 });
  g.save(); g.translate(540, 950); g.rotate(-.01);
  pop(g, t, 44.19, 430, -30, q => text(q, '₹16,595 CR', 0, 0, { size: 60, c: C.green, align: 'right' }), { thump: true });
  tick(g, t, 45.82, 60, -46, 36);
  pop(g, t, 46.4, 430, 72, q => text(q, '₹6,365 CR', 0, 0, { size: 60, c: C.red, align: 'right' }), { thump: true });
  g.restore();
  // the hero: the bill still to pay, struck and rewritten when the payment lands
  pop(g, t, 40.0, 60, 1140, q => text(q, 'BHARNA HAI  ↓', 0, 0, { f: MONO, size: 28, c: C.brick, track: 2 }));
  const labW = measure(g, 'BHARNA HAI  ↓', MONO, 28, 2);
  LEFT.forEach((L, i) => {
    const last = i === LEFT.length - 1;
    const gone = L.end < 1e9 ? eo(kk(t, L.end + .2, .26)) : 0;
    const size = 130 - 88 * gone, x = 60 + (labW + 40) * gone, y = 1290 - 150 * gone;
    if (last) highlight(g, 48, 1180, measure(g, L.v, HEAD, 130) + 26, 132, kk(t, 47.96, .24));
    pop(g, t, L.a, x, y, q => text(q, L.v, 0, 0, { size, c: gone > 0 ? '#8a8378' : last ? C.red : C.ink }), { thump: true });
    if (L.end < 1e9 && t >= L.end) { const wv = measure(g, L.v, HEAD, size); strike(g, t, L.end, x - 6, y - size * .33, x + wv + 8, y - size * .36, { c: C.red, w: 9 - 5 * gone }); }
    else if (L.end < 1e9) reg(L.end, 'strike');
  });
  if (t >= 48.28) { const wv = measure(g, '₹6,365 CR', HEAD, 130); ring(g, t, 48.28, 60 + wv / 2, 1246, wv / 2 + 50, 96, { seed: 5, w: 7 }); }
  hand(g, t, 48.4, 'pending!', 790, 1300, { size: 58, d: .35 });
}

// ================= BOARD 8 · the twist: no pocket of its own =================
function b8(g, t) {
  pop(g, t, 49.22, 540, 450, q => text(q, 'RUKO.', 0, 0, { size: 90, c: C.ink, align: 'center' }), { thump: true });
  pop(g, t, 49.87, 540, 580, q => text(q, 'ASLI TWIST', 0, 0, { size: 128, c: C.brick, align: 'center' }), { thump: true });
  strokeOn(g, [[110, 620], [540, 612], [970, 622]], kk(t, 50.58, .25), { c: C.ink, w: 7 }); reg(50.58, 'pen', { d: .25 });
  pop(g, t, 51.68, 540, 740, q => text(q, 'GOVERNMENT KI APNI JEB?', 0, 0, { f: MONO, size: 34, c: C.ink, align: 'center', track: 3 }));
  sticker(g, t, 52.72, 'wallet', 540, 990, { rot: -.04 });
  pop(g, t, 53.1, 300, 1250, q => stamp(q, 'KHAALI', { size: 70, c: C.red, rot: -.1 }), { thump: true });
  hand(g, t, 53.28, 'koi jeb nahi', 600, 1280, { size: 58, c: C.ink, d: .35 });
}

// ================= BOARD 9 · where the money comes from =================
function box2(q, w, h, fill, title, sub, c = '#fff') {
  shadowed(q, () => { q.fillStyle = fill; q.fillRect(-w / 2, -h / 2, w, h); }, { a: .4 });
  text(q, title, 0, 4, { size: 64, c, align: 'center' });
  text(q, sub, 0, 46, { f: MONO, size: 20, c, align: 'center', track: 2, alpha: .9 });
}
function b9(g, t) {
  pop(g, t, 53.92, 40, 300, q => navyTab(q, 'PAISA KAHAN SE AATA HAI', { fill: C.yellow, c: C.ink }));
  print(g, t, 54.4, 'vidhana', 290, 545, { rot: -.02 });
  pop(g, t, 54.82, 80, 745, q => navyTab(q, 'STATE BUDGET', { size: 30 }));
  // this year's share for this scheme
  pop(g, t, 56.06, 800, 560, q => {
    paper(q, 400, 330, { seed: 6, tapeW: 110, ruled: false });
    text(q, 'IS SAAL KE', 0, -102, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 });
    text(q, 'BUDGET MEIN', 0, -72, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: .025 });
  g.save(); g.translate(800, 560); g.rotate(.025);
  pop(g, t, 57.64, 0, -14, q => text(q, 'SIRF SHAKTI KE LIYE', 0, 0, { f: MONO, size: 20, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 58.36, 0, 76, q => text(q, '₹5,300 CR', 0, 0, { size: 62, c: C.red, align: 'center' }), { thump: true });
  pop(g, t, 59.46, 0, 130, q => text(q, '2026-27', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }));
  g.restore();
  arrow(g, t, 60.14, 600, 640, 530, 560, { c: C.ink, w: 5, bend: .3, d: .3 });
  pop(g, t, 61.1, 190, 870, q => text(q, 'BUDGET BHARTA HAI ↑', 0, 0, { f: MONO, size: 28, c: C.inkSoft, track: 3 }));
  pop(g, t, 62.48, 270, 1030, q => box2(q, 360, 140, C.green, 'TAX', 'HAMARA TAX'), { thump: true });
  arrow(g, t, 62.74, 140, 955, 140, 785, { c: C.ink, w: 6, bend: .1, d: .3 });
  hand(g, t, 63.14, 'kam pade toh...', 100, 1165, { size: 44, c: C.brick, d: .5, rot: -.04 });
  pop(g, t, 63.88, 800, 1120, q => box2(q, 340, 140, C.mustard, 'LOAN', 'UDHAAR'), { thump: true });
  arrow(g, t, 64.16, 700, 1045, 565, 665, { c: C.brick, w: 6, bend: -.2, d: .35, dash: true });
  pop(g, t, 64.98, 330, 1260, q => priceTag(q, '+ INTEREST', { size: 44, fill: C.red, sub: 'WOH BHI BUDGET SE' }), { thump: true, rot: -.03 });
  arrow(g, t, 65.6, 560, 1260, 640, 1190, { c: C.brick, w: 5, bend: -.4, d: .3 });
  pop(g, t, 66.12, 540, 1360, q => text(q, '* SIMPLIFIED: CENTRE KA HISSA, NON-TAX AAMDANI BHI', 0, 0, { f: MONO, size: 17, c: C.inkSoft, align: 'center', track: 1 }));
}

// ================= BOARD 10 · split equally =================
function b10(g, t) {
  pop(g, t, 66.59, 40, 300, q => navyTab(q, 'BARABAR BAANTO TOH'));
  pop(g, t, 66.76, 300, 690, q => {
    paper(q, 520, 470, { seed: 11, tapeW: 130 });
    text(q, 'POORA BILL', -230, -170, { f: MONO, size: 26, c: C.ink, track: 3 });
    q.fillStyle = C.ink; q.fillRect(-230, -152, 460, 3);
  }, { rot: -.015 });
  g.save(); g.translate(300, 690); g.rotate(-.015);
  pop(g, t, 67.08, -230, -90, q => text(q, '₹22,960 CR', 0, 0, { size: 52, c: C.ink }));
  const row = (q, big, small, size, c) => { text(q, big, 0, 0, { size, c }); text(q, small, measure(q, big, HEAD, size) + 16, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }); };
  pop(g, t, 67.26, -230, -10, q => row(q, '÷ 6.9 CR', 'LOG', 46, C.ink));
  pop(g, t, 67.68, -230, 60, q => row(q, '= ₹3,339', 'EK INSAAN', 42, C.inkSoft));
  pop(g, t, 68.92, -230, 140, q => row(q, '× 4', 'LOG', 50, C.ink), { thump: true });
  pop(g, t, 69.28, 0, 175, q => { q.fillStyle = C.ink; q.fillRect(-230, 0, 460, 3); }, { sfx: null }); reg(69.28, 'pen', { d: .2 });
  g.restore();
  sticker(g, t, 67.26, 'calc', 880, 450, { rot: .08 });
  print(g, t, 70.0, 'family', 800, 800, { rot: .025 });
  pop(g, t, 70.38, 600, 1010, q => navyTab(q, '4 LOGON KI FAMILY', { size: 24 }));
  pop(g, t, 70.77, 60, 1110, q => text(q, 'HAR FAMILY PAR LAGBHAG', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 71.1, 54, 1290, q => text(q, '₹13,000', 0, 0, { size: 170, c: C.red }), { thump: true });
  const wv = measure(g, '₹13,000', HEAD, 170);
  pop(g, t, 71.82, 54 + wv + 30, 1225, q => { text(q, 'JUNE 2023', 0, 0, { f: MONO, size: 22, c: C.ink, track: 1 }); text(q, 'SE AB TAK', 0, 32, { f: MONO, size: 22, c: C.ink, track: 1 }); });
  pop(g, t, 72.1, 60, 1350, q => text(q, 'BARABAR BAANTO TOH · SIRF ILLUSTRATION, ASLI TAX ALAG', 0, 0, { f: MONO, size: 18, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 11 · the answer =================
function b11(g, t) {
  pop(g, t, 72.81, 250, 420, q => priceTag(q, 'FREE', { size: 64 }), { rot: -.04 });
  pop(g, t, 74.38, 440, 432, q => text(q, '= KOI PAY NAHI KARTA', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }));
  strike(g, t, 75.04, 430, 422, 1000, 418, { c: C.red, w: 6 });
  hand(g, t, 75.3, 'nahi!', 820, 520, { size: 58, d: .3 });
  pop(g, t, 76.01, 540, 820, q => {
    paper(q, 940, 380, { seed: 13, tapeW: 160, ruled: false });
    text(q, 'MATLAB BAS:', -430, -125, { f: MONO, size: 26, c: C.inkSoft, track: 3 });
    q.fillStyle = 'rgba(30,30,30,.3)'; q.fillRect(-430, 30, 860, 3);
  }, { rot: -.01 });
  g.save(); g.translate(540, 820); g.rotate(-.01);
  pop(g, t, 77.49, -430, -10, q => text(q, 'COUNTER PAR', 0, 0, { size: 56, c: C.ink }), { dy: 8 });
  pop(g, t, 78.18, 430, -4, q => text(q, '₹0', 0, 0, { size: 110, c: C.green, align: 'right' }), { thump: true });
  pop(g, t, 78.52, -430, 128, q => text(q, 'BILL', 0, 0, { size: 56, c: C.ink }), { dy: 8 });
  pop(g, t, 78.7, 430, 136, q => text(q, '₹22,960 CR', 0, 0, { size: 92, c: C.red, align: 'right' }), { thump: true });
  g.restore();
  hand(g, t, 78.9, 'bill kisi ka toh hai', 300, 1160, { size: 54, c: C.brick, d: .5 });
}

// ================= BOARD 12 · comment CTA =================
function b12(g, t) {
  pop(g, t, 79.37, 540, 760, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-380, -150, 760, 300); }, { a: .32 });
    text(q, 'COMMENT MEIN', -340, -78, { f: MONO, size: 30, c: C.inkSoft, track: 3 });
    text(q, 'ek word likho', 340, -78, { f: HAND, size: 36, c: C.inkSoft, align: 'right' });
  }, { rot: .015 });
  if (t >= 79.47) pin(g, 540, 615);
  pop(g, t, 80.83, 540, 840, q => text(q, '"budget"', 0, 0, { size: 120, c: C.ink, align: 'center' }), { thump: true });
  ring(g, t, 81.1, 540, 800, 280, 86, { seed: 9, w: 7 });
}

// ================= BOARD 13 · the loop back: next time the conductor hands you a ticket =================
function b13(g, t) {
  pop(g, t, 81.6, 40, 300, q => navyTab(q, 'NEXT TIME'));
  hand(g, t, 82.28, 'conductor ticket de...', 80, 450, { size: 54, c: C.ink, d: .5 });
  pop(g, t, 83.33, 690, 640, q => ticket(q, 580, 300), { rot: -.05 });
  hand(g, t, 83.92, 'toh yaad rakhna', 100, 960, { size: 64, c: C.brick, d: .45 });
  pop(g, t, 85.68, 690, 640, q => text(q, '₹0', 270, 125, { size: 150, c: C.green, align: 'right' }), { thump: true, rot: -.05 });
  pop(g, t, 86.9, 60, 1200, q => text(q, 'PAR BILL…', 0, 0, { size: 120, c: C.ink }), { dy: 10 });
  pop(g, t, 87.1, 60, 1320, q => text(q, '₹22,960 CR', 0, 0, { size: 100, c: C.red }), { thump: true });
}

// one background for every board (kit CFG.bg = 'grid'); boards carry only their start, label and drawing
setup({
  boards: [
    { t: 0, label: 'FREE BUS KA HISAAB', draw: b1 },
    { t: 5.85, label: '01 · FREE SAFAR', draw: b2 },
    { t: 10.09, label: '02 · GHAR KA HAAL', draw: b3, wipe: 'up' },
    { t: 17.43, label: '03 · SAWAAL', draw: b4 },
    { t: 21.4, label: '04 · TICKET KA BILL', draw: b5 },
    { t: 34.94, label: '05 · KHARCHA KAUN DE?', draw: b6, wipe: 'up' },
    { t: 39.41, label: '06 · PAISA WAPAS', draw: b7 },
    { t: 49.22, label: '07 · TWIST', draw: b8 },
    { t: 53.92, label: '08 · PAISA KAHAN SE', draw: b9, wipe: 'up' },
    { t: 66.59, label: '09 · BARABAR BAANTO', draw: b10 },
    { t: 72.66, label: '10 · ASLI MATLAB', draw: b11 },
    { t: 79.37, label: '11 · COMMENT', draw: b12, wipe: 'up' },
    { t: 81.6, label: '12 · NEXT TIME', draw: b13 },
  ],
  tally: {
    rows: [
      { k: 'BILL:', v: [[0, '₹???', C.inkSoft], [3.82, '₹22,960 CR', C.red]] },
      { k: 'BAAKI:', v: [[0, '₹???', C.inkSoft], [46.64, '₹6,365 CR', C.red]] },
    ],
    ring: { t: 78.7, row: 0 },
  },
  source: 'SOURCE: KARNATAKA TRANSPORT MINISTER IN LEGISLATURE · DEC 2026',
});
