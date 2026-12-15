// SMS alert charge, version 0 "RECEIPT". One account's SMS fee is worked out like a bill (per quarter → per year →
// one bank's whole book), then the RBI notice, then the twist: the SMS was also the alarm. No photos: the phone, the
// SMS bubbles, the receipt and the notice are drawn in code (objects and documents only, no people).
// Every time comes from T in ../captions.js (word onsets), so the English film (../../sms-alert-charge-en) reuses this file.
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, sticker, print, C, HEAD, XB, MONO, HAND, clamp, eo, kk, reg, shadowed,
  pop, text, measure, typed, counter, hand, strokeOn, ring, strike, tick, cross, arrow, paper, priceTag, navyTab, stamp, highlight } from './kit.js';
import { T, LANG } from './captions.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';
const L = (hi, en) => (LANG === 'en' ? en : hi);

export async function init() {
  await kitInit();
  const names = ['chai', 'manphone', 'happyphone', 'teastall_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.chai = bakeSticker(I.chai, 170);
  ST.man = bakeSticker(I.manphone, 470); ST.manS = bakeSticker(I.manphone, 300);
  ST.happy = bakeSticker(I.happyphone, 420, { edge: 0 });
  ST.stall = bakePrint(I.teastall_photo, 440, 560, { fx: .45, fy: .62 });
}

// ---------- drawn objects ----------
function phone(q, w, h, screen) {
  shadowed(q, () => { q.fillStyle = '#1c1d22'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, 52); q.fill(); }, { a: .34, blur: 26, y: 12 });
  q.fillStyle = '#f4f1ea'; q.beginPath(); q.roundRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 36); q.fill();
  q.fillStyle = '#1c1d22'; q.beginPath(); q.roundRect(-54, -h / 2 + 30, 108, 22, 11); q.fill();
  if (screen) { q.save(); q.beginPath(); q.roundRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 36); q.clip(); screen(q); q.restore(); }
}
function smsBubble(q, w, lines, { fill = '#dfe9f3', c = C.ink, size = 22 } = {}) {
  const h = 26 + lines.length * (size + 12);
  q.fillStyle = fill; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, 22); q.fill();
  lines.forEach((s, i) => text(q, s, -w / 2 + 20, -h / 2 + 22 + size * .8 + i * (size + 12), { f: MONO, size, c: i === 0 ? c : C.inkSoft }));
}
function calPage(q, top, big) {
  paper(q, 250, 250, { ruled: false, seed: 4, tapeW: 90 });
  q.fillStyle = C.red; q.fillRect(-125, -125, 250, 62);
  text(q, top, 0, -82, { f: MONO, size: 26, c: '#fff', align: 'center', track: 3 });
  text(q, big, 0, 52, { size: 110, c: C.ink, align: 'center' });
}

// ================= 1 · hook: the SMS everyone thinks is free =================
function b1(g, t) {
  sticker(g, t, T.hook, 'man', 300, 900, { rot: -.02 });
  pop(g, t, T.hook + .5, 760, 520, q => smsBubble(q, 400, ['BANK ALERT', 'Rs 20 debited via UPI', 'Avl bal Rs 4,312']), { rot: .03 });
  arrow(g, t, T.hook + .6, 560, 560, 400, 760, { c: C.ink, w: 4, bend: .25, d: .3 });
  pop(g, t, T.free, 800, 760, q => priceTag(q, 'FREE?', { size: 72, fill: C.green }), { rot: .05 });
  if (t >= T.youPay) strike(g, t, T.youPay, 660, 740, 960, 780, { c: C.red, w: 10 });
  pop(g, t, T.youPay + .3, 810, 960, q => stamp(q, L('NAHI', 'NOT FREE'), { size: 62, c: C.red, rot: -.1 }), { thump: true });
  hand(g, t, T.youPay + .9, L('har saal bharte the', 'you paid every year'), 600, 1150, { size: 44, c: C.ink, d: .6 });
}

// ================= 2 · every UPI payment, one SMS; from January many stop =================
function b2(g, t) {
  pop(g, t, T.upi - .4, 40, 330, q => navyTab(q, L('HAR UPI PAYMENT', 'EVERY UPI PAYMENT')));
  print(g, t, T.upi, 'stall', 270, 720, { rot: -.03 });
  sticker(g, t, T.chai, 'chai', 450, 960, { rot: .06 });
  const rows = [[T.chai, ['Rs 20 · CHAI', 'debited via UPI']], [T.smsCome, ['Rs 60 · AUTO', 'debited via UPI']], [T.smsCome + .5, ['Rs 35 · DOODH', 'debited via UPI']]];
  rows.forEach(([a, lines], i) => pop(g, t, a, 790, 470 + i * 130, q => smsBubble(q, 360, lines), { dy: 10 }));
  if (t >= T.stop) cross(g, t, T.stop, 790, 600, 150, { c: C.red, w: 12 });
  pop(g, t, T.jan, 800, 960, q => calPage(q, 'JAN 2027', '1', 230), { rot: .04 });
  hand(g, t, T.stop + .3, L('band?', 'stops?'), 600, 1120, { size: 58, d: .3 });
  pop(g, t, T.gain, 290, 1260, q => priceTag(q, L('FAAYDA?', 'SAVING?'), { size: 52, fill: C.green }), { rot: -.03 });
  pop(g, t, T.risk, 780, 1270, q => priceTag(q, L('KHATRA?', 'RISK?'), { size: 52, fill: C.red }), { rot: .03 });
}

// ================= 3 · the receipt: one account's SMS fee =================
function b3(g, t) {
  pop(g, t, T.charge, 40, 330, q => navyTab(q, L('PEHLE CHARGE', 'FIRST, THE CHARGE')));
  pop(g, t, T.banks, 540, 830, q => {
    paper(q, 760, 760, { seed: 3, tapeW: 160 });
    text(q, 'SMS ALERT CHARGES', -340, -310, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, L('1 ACCOUNT', '1 ACCOUNT'), 340, -310, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-340, -290, 680, 3);
  }, { rot: -.01 });
  g.save(); g.translate(540, 830); g.rotate(-.01); g.translate(-540, -830);
  pop(g, t, T.quarter, 210, 640, q => text(q, L('HAR QUARTER', 'EVERY QUARTER'), 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.q15, 870, 650, q => text(q, t < T.q18 ? '₹15' : '₹15–18', 0, 0, { size: 58, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, T.oneBank, 210, 770, q => { text(q, L('EK BADA BANK', 'ONE BIG BANK'), 0, -8, { f: MONO, size: 26, c: C.ink, track: 1 }); }, { dy: 6 });
  pop(g, t, T.low, 210, 806, q => text(q, L('AVG BALANCE ≤ ₹25,000', 'AVG BALANCE ≤ ₹25,000'), 0, 0, { f: MONO, size: 20, c: C.inkSoft }), { dy: 6 });
  pop(g, t, T.b15, 870, 780, q => text(q, t < T.gst ? '₹15' : '₹15 + GST', 0, 0, { size: 50, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, T.gst + .5, 870, 830, q => text(q, '= ₹17.70', 0, 0, { f: MONO, size: 24, c: C.inkSoft, align: 'right' }));
  pop(g, t, T.year, 540, 890, q => { q.strokeStyle = C.ink; q.lineWidth = 3; q.setLineDash([12, 9]); q.beginPath(); q.moveTo(-340, 0); q.lineTo(340, 0); q.stroke(); });
  pop(g, t, T.year + .1, 210, 950, q => text(q, L('SAAL KA  ↓', 'PER YEAR  ↓'), 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, T.y60, 210, 1110, q => text(q, t < T.y72 ? '₹60' : '₹60–72', 0, 0, { size: 140, c: C.red }), { thump: true });
  g.restore();
  hand(g, t, T.y60 + .2, '× 4 quarters', 720, 1000, { size: 42, c: C.inkSoft, d: .4 });
  if (t >= T.y72 + .5) { const w = measure(g, '₹60–72', HEAD, 140); ring(g, t, T.y72 + .5, 210 + w / 2, 1065, w / 2 + 50, 95, { seed: 5, w: 7 }); }
}

// ================= 4 · now scale it: one bank, five crore accounts =================
function b4(g, t) {
  hand(g, t, T.small, L('chhota lagta hai?', 'sounds small?'), 60, 380, { size: 58, c: C.ink, d: .5 });
  pop(g, t, T.scale, 40, 470, q => navyTab(q, L('AB BADA KARO', 'NOW SCALE IT')));
  counter(g, t, T.crore5, 1.0, 0, 5, 60, 640, { pre: '', suf: L(' CRORE ACCOUNTS', ' CRORE ACCOUNTS'), size: 66, c: C.ink });
  const n = Math.round(clamp((t - T.crore5) / 1.0) * 500);
  if (t >= T.crore5 - .1) for (let i = 0; i < 500; i++) {
    const x = 66 + (i % 50) * 19.2, y = 690 + Math.floor(i / 50) * 19.2;
    g.fillStyle = i < n ? C.navy : 'rgba(30,30,30,.07)'; g.fillRect(x, y, 15, 15);
  }
  pop(g, t, T.fee, 540, 1000, q => text(q, L('5 CRORE × ₹72 FEE', '5 CRORE × ₹72 FEE'), 0, 0, { f: MONO, size: 34, c: C.inkSoft, align: 'center', track: 2 }));
  highlight(g, 90, 1080, 900, 170, kk(t, T.croreEnd, .3));
  counter(g, t, T.c360, .9, 0, 360, 540, 1210, { suf: ' CRORE', size: 120, c: C.brick, align: 'center' });
  pop(g, t, T.croreEnd + .2, 540, 1320, q => text(q, L('SAAL KI FEE KAMAI · EK BANK', 'FEE INCOME A YEAR · ONE BANK'), 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 2 }));
}

// ================= 5 · the RBI notice =================
function b5(g, t) {
  pop(g, t, T.june, 40, 330, q => navyTab(q, L('NAYA RULE', 'THE NEW RULE'), { fill: C.yellow, c: C.ink }));
  pop(g, t, T.rbi, 540, 780, q => {
    paper(q, 820, 700, { seed: 7, tapeW: 150, fill: '#f6f2e6' });
    text(q, 'RBI DIRECTIONS', -370, -270, { size: 48, c: C.navy });
    text(q, '24 JUNE 2026', 370, -272, { f: MONO, size: 24, c: C.inkSoft, align: 'right', track: 2 });
    q.fillStyle = C.navy; q.fillRect(-370, -250, 740, 4);
  }, { rot: -.015 });
  g.save(); g.translate(540, 780); g.rotate(-.015); g.translate(-540, -780);
  pop(g, t, T.alertSms, 170, 640, q => text(q, L('1. SMS ALERT KA CHARGE', '1. CHARGE FOR SMS ALERTS'), 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.noCharge, 750, 730, q => stamp(q, L('₹0 · BAND', '₹0 · BARRED'), { size: 44, c: C.green, rot: -.08 }), { thump: true });
  pop(g, t, T.jan1, 170, 850, q => text(q, L('2. 1 JAN 2027 SE:', '2. FROM 1 JAN 2027:'), 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, T.r500, 170, 930, q => text(q, L('PAYMENT ≤ ₹500 → SMS', 'PAYMENT ≤ ₹500 → SMS'), 0, 0, { size: 44, c: C.ink }), { dy: 6 });
  pop(g, t, T.notNeeded, 760, 1030, q => stamp(q, L('ZAROORI NAHI', 'NOT REQUIRED'), { size: 40, c: C.red, rot: .06 }), { thump: true });
  g.restore();
  pop(g, t, T.banksStop, 60, 1270, q => navyTab(q, L('KAI BADE BANKS:', 'SEVERAL BIG BANKS:'), { size: 26 }));
  pop(g, t, T.stopSms, 760, 1270, q => stamp(q, 'SMS OFF', { size: 52, c: C.red, rot: -.08 }), { thump: true });
}

// ================= 6 · good news: the fee is gone =================
function b6(g, t) {
  sticker(g, t, T.saved - .3, 'happy', 170, 880);
  pop(g, t, T.saved, 720, 620, q => priceTag(q, '₹60–70', { size: 96, fill: C.green, sub: L('BACHE · HAR SAAL', 'SAVED · EVERY YEAR') }), { thump: true, rot: -.03 });
  tick(g, t, T.good, 560, 960, 60);
  hand(g, t, T.good + .1, L('achhi khabar!', 'good news!'), 630, 985, { size: 64, c: C.green, d: .45 });
}

// ================= 7 · the twist: the SMS was the alarm =================
function b7(g, t) {
  pop(g, t, T.but, 540, 470, q => text(q, L('LEKIN.', 'BUT.'), 0, 0, { size: 160, c: C.brick, align: 'center' }), { thump: true });
  pop(g, t, T.twist, 330, 950, q => phone(q, 340, 620, s => {
    if (t < T.quiet) { s.save(); s.translate(0, -120); smsBubble(s, 270, ['Rs 20 debited', 'via UPI']); s.restore(); }
    else {
      text(s, '−₹499', 0, -90, { size: 76, c: C.red, align: 'center', alpha: kk(t, T.d499, .2) });
      text(s, L('koi SMS nahi', 'no SMS'), 0, 0, { f: MONO, size: 24, c: C.grey, align: 'center', alpha: kk(t, T.phone, .2) });
    }
  }), { rot: -.02 });
  pop(g, t, T.receipt, 790, 760, q => text(q, 'RECEIPT', 0, 0, { f: MONO, size: 40, c: C.inkSoft, align: 'center', track: 4 }));
  if (t >= T.alarm) strike(g, t, T.alarm - .3, 680, 750, 900, 745, { c: C.ink, w: 6 });
  pop(g, t, T.alarm, 790, 870, q => stamp(q, 'ALARM', { size: 64, c: C.red, rot: -.1 }), { thump: true });
  if (t >= T.silent) ring(g, t, T.silent, 330, 950, 230, 360, { seed: 3, w: 8 });
  hand(g, t, T.silent + .2, L('phone chup…', 'silent…'), 640, 1180, { size: 56, c: C.ink, d: .4 });
}

// ================= 8 · what still works, and two jobs =================
function b8(g, t) {
  pop(g, t, T.email, 40, 330, q => navyTab(q, L('AB KYA KARO', 'WHAT TO DO NOW')));
  pop(g, t, T.emailAlert, 290, 520, q => { paper(q, 420, 160, { ruled: false, seed: 2, tapeW: 90, fill: '#e6eef3' }); text(q, 'EMAIL ALERT', 0, 14, { f: MONO, size: 32, c: C.navy, align: 'center', track: 2 }); }, { rot: -.03 });
  tick(g, t, T.emailAlert + .3, 450, 590, 46);
  pop(g, t, T.app, 790, 520, q => { paper(q, 420, 160, { ruled: false, seed: 5, tapeW: 90, fill: '#e6eef3' }); text(q, 'APP ALERT', 0, 14, { f: MONO, size: 32, c: C.navy, align: 'center', track: 2 }); }, { rot: .03 });
  tick(g, t, T.app + .3, 950, 590, 46);
  pop(g, t, T.twoJobs, 540, 1000, q => {
    paper(q, 820, 460, { seed: 8, tapeW: 140 });
    text(q, L('BAS 2 KAAM', 'JUST 2 JOBS'), -360, -150, { size: 46, c: C.ink });
  }, { rot: -.01 });
  pop(g, t, T.job1, 210, 990, q => text(q, L('1. BANK MEIN EMAIL UPDATE', '1. UPDATE EMAIL WITH BANK'), 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  tick(g, t, T.job1 + .5, 920, 975, 40);
  pop(g, t, T.job2, 210, 1110, q => text(q, L('2. HAR HAFTE STATEMENT', '2. STATEMENT EVERY WEEK'), 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  tick(g, t, T.job2 + .5, 920, 1095, 40);
}

// ================= 9 · the one line =================
function b9(g, t) {
  pop(g, t, T.left15, 540, 620, q => text(q, '₹15', 0, 0, { size: 200, c: C.red, align: 'center' }), { thump: true });
  if (t >= T.left15 + .7) strike(g, t, T.left15 + .7, 360, 560, 720, 540, { c: C.ink, w: 12 });
  pop(g, t, T.left15 + .4, 540, 720, q => text(q, L('BANK NE CHHODA', 'THE BANK DROPPED IT'), 0, 0, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 }));
  highlight(g, 120, 930, 840, 150, kk(t, T.guard + .1, .3));
  pop(g, t, T.guard, 540, 1040, q => text(q, L('PEHREDAAR = TUM', 'THE GUARD = YOU'), 0, 0, { size: 92, c: C.ink, align: 'center' }), { thump: true });
}

// ================= 10 · comment card, and the loop back to the hook =================
function b10(g, t) {
  pop(g, t, T.comment, 540, 520, q => {
    paper(q, 620, 320, { fill: '#fff3c4', ruled: false, seed: 6, tapeW: 140 });
    text(q, L('COMMENT MEIN LIKHO', 'COMMENT ONE WORD'), 0, -80, { f: MONO, size: 30, c: C.inkSoft, align: 'center', track: 2 });
  }, { rot: -.02 });
  pop(g, t, T.word, 540, 620, q => text(q, 'ALERT', 0, 0, { size: 130, c: C.brick, align: 'center' }), { thump: true });
  sticker(g, t, T.remember, 'manS', 230, 1050, { rot: -.02 });
  pop(g, t, T.remember + .2, 700, 1000, q => text(q, 'SMS = FREE?', 0, 0, { size: 80, c: C.ink, align: 'center' }));
  if (t >= T.loop + .6) strike(g, t, T.loop + .6, 760, 975, 960, 970, { c: C.red, w: 10 });
  pop(g, t, T.loop + .9, 700, 1170, q => stamp(q, L('KABHI NAHI THA', 'IT NEVER WAS'), { size: 48, c: C.red, rot: -.06 }), { thump: true });
}

setup({
  boards: [
    { t: 0, label: 'SMS ALERTS', draw: b1 },
    { t: T.s2, label: 'EVERY PAYMENT', draw: b2 },
    { t: T.s3, label: L('HISAAB', 'THE MATHS'), draw: b3, wipe: 'up' },
    { t: T.s4, label: L('SCALE', 'SCALE'), draw: b4 },
    { t: T.s5, label: 'RBI', draw: b5, wipe: 'up' },
    { t: T.s6, label: L('FAAYDA', 'SAVING'), draw: b6 },
    { t: T.s7, label: L('TWIST', 'TWIST'), draw: b7 },
    { t: T.s8, label: L('SURAKSHA', 'SAFETY'), draw: b8, wipe: 'up' },
    { t: T.s9, label: L('SEEDHI BAAT', 'BOTTOM LINE'), draw: b9 },
    { t: T.s10, label: 'COMMENT', draw: b10, wipe: 'up' },
  ],
  tally: {
    rows: [
      { k: 'SMS FEE:', v: [[0, '₹?', C.ink], [T.y72, '₹60–72', C.red], [T.noCharge, '₹0', C.green]] },
      { k: '≤₹500 SMS:', v: [[0, 'ON', C.green], [T.notNeeded, 'OFF?', C.red]] },
    ],
    ring: { t: T.notNeeded + .3, row: 1 },
  },
  source: 'RBI DIRECTIONS 24 JUN 2026 · NEWS REPORTS DEC 2026 · BANK EXAMPLE',
});
