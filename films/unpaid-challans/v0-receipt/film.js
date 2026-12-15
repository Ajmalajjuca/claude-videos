// Unpaid challans, version 0 "RECEIPT": the working is a taped e-challan khaata (issued / total fine / paid / BAKAYA),
// then two ₹100 bars (₹35 and ₹17 filled), the turn as a "where does the paid money go" slip (police ki jeb ✗ ->
// sarkari khazana ✓), the Supreme Court order as a ✗ checklist, the Gurugram bike with its 78-challan tag, a PAID slip
// for the advice line, and the verdict KAATNA ≠ KAMAAI / BHARWANA = KAMAAI looping back into the khaata's BAKAYA line.
// Challan slips, stamps, coins and the safe are drawn in code (money is never a photo). Light boards only.
// Times are word onsets from ../audio/words.json (exact ElevenLabs word timings).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, canvas, C, HEAD, MONO, HAND, clamp, eo, kk, reg,
  pop, slide, sticker, print, text, measure, counter, hand, line, ring, strike, tick, cross, arrow,
  paper, priceTag, navyTab, stamp, bubble, pin, shadowed } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // every picture is a real photo (see CREDITS.txt): cam + bike cut out (isnet), wallet + padlock from library/,
  // prints of a Bangalore traffic-police checking, the Supreme Court of India and a Mizoram police tow truck
  const names = ['cam', 'bike', 'wallet', 'padlock', 'police_photo', 'court_photo', 'tow_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.cam = bakeSticker(I.cam, 200, { edge: 6 });
  ST.bike = bakeSticker(I.bike, 560);
  ST.wallet = bakeSticker(I.wallet, 220, { edge: 6 });
  ST.padlock = bakeSticker(I.padlock, 150, { edge: 6 });
  ST.police = bakePrint(I.police_photo, 600, 440, { fx: .45, fy: .55 });
  ST.court = bakePrint(I.court_photo, 460, 290, { fx: .55, fy: .4 });
  ST.tow = bakePrint(I.tow_photo, 280, 170, { fx: .58, fy: .5 });
  // a code-drawn gold coin
  const r = 30, [cc, q] = canvas(r * 2 + 8, r * 2 + 8); q.translate(r + 4, r + 4);
  q.fillStyle = '#9c6f12'; q.beginPath(); q.arc(0, 2, r, 0, 6.283); q.fill();
  q.fillStyle = '#e2b443'; q.beginPath(); q.arc(0, 0, r, 0, 6.283); q.fill();
  q.strokeStyle = '#b98a22'; q.lineWidth = 3; q.beginPath(); q.arc(0, 0, r * .78, 0, 6.283); q.stroke();
  q.font = `${r * 1.05}px ${HEAD}`; q.fillStyle = '#9c6f12'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('₹', 0, 2);
  ST.coin = { c: cc, w: r * 2 + 8, h: r * 2 + 8 };
}

// ---------- pieces drawn in code ----------
function coin(q, s = 1) { const K = ST.coin; q.save(); q.scale(s, s); q.drawImage(K.c, -K.w / 2, -K.h / 2); q.restore(); }
function coinStack(q, n, s = 1.2) { for (let i = 0; i < n; i++) { q.save(); q.translate(0, -i * 13 * s); coin(q, s); q.restore(); } }
function coinFly(g, t, a, d, x0, y0, x1, y1, s = 1) {
  reg(a, 'coin', { i: Math.round(a * 10) });
  if (t < a) return; const u = eo(kk(t, a, d)), f = 1 - kk(t, a + d, .25);
  if (f <= 0) return; g.save(); g.globalAlpha *= f; g.translate(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 70);
  coin(g, s * (1 - .4 * (1 - f))); g.restore();
}
// an e-challan slip centred at its origin: red band, grey form lines, a QR-ish box (head = draw the header text)
function slip(q, w, h, { head = true, title = 'E-CHALLAN' } = {}) {
  shadowed(q, () => { q.fillStyle = '#fbf8f0'; q.fillRect(-w / 2, -h / 2, w, h); }, { a: .3, blur: 14, y: 6 });
  const bh = Math.min(56, h * .16); q.fillStyle = C.brick; q.fillRect(-w / 2, -h / 2, w, bh);
  if (head) text(q, title, -w / 2 + 18, -h / 2 + bh * .66, { f: MONO, size: Math.round(bh * .42), c: '#fbf8f0', track: 2 });
  q.fillStyle = 'rgba(40,40,40,.16)';
  const rows = Math.max(2, Math.floor((h - bh - 40) / 44));
  for (let i = 0; i < rows; i++) { const y = -h / 2 + bh + 30 + i * 44; q.fillRect(-w / 2 + 18, y, w * .28, 9); q.fillRect(-w / 2 + 30 + w * .3, y, w * .4 - (i % 3) * 22, 9); }
  q.strokeStyle = 'rgba(40,40,40,.55)'; q.lineWidth = 3; const s = Math.min(70, w * .2);
  q.strokeRect(w / 2 - s - 16, h / 2 - s - 16, s, s);
  q.fillStyle = 'rgba(40,40,40,.55)'; for (let i = 0; i < 9; i++) if ((i * 5) % 3) q.fillRect(w / 2 - s - 10 + (i % 3) * s / 3.2, h / 2 - s - 10 + Math.floor(i / 3) * s / 3.2, s / 4, s / 4);
}
// a code-drawn iron safe (the treasury)
function safe(q, w = 210, h = 170) {
  shadowed(q, () => { q.fillStyle = '#2f5d4a'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, 10); q.fill(); }, { a: .35 });
  q.strokeStyle = '#7fae95'; q.lineWidth = 4; q.beginPath(); q.roundRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 6); q.stroke();
  q.fillStyle = '#c9d6cc'; q.beginPath(); q.arc(-w * .12, 0, h * .2, 0, 6.283); q.fill();
  q.strokeStyle = '#2f5d4a'; q.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = i * .785; q.beginPath(); q.moveTo(-w * .12 + Math.cos(a) * h * .1, Math.sin(a) * h * .1); q.lineTo(-w * .12 + Math.cos(a) * h * .18, Math.sin(a) * h * .18); q.stroke(); }
  q.fillStyle = '#c9d6cc'; q.fillRect(w * .18, -h * .16, 14, h * .32);
  q.fillStyle = '#1d3b2f'; q.fillRect(-w / 2 + 14, h / 2, 26, 10); q.fillRect(w / 2 - 40, h / 2, 26, 10);
}
// a ₹100 bar: outline + 10 ticks, filled green to pct (a .. a+.5), the rest hatched red from b
function bar100(g, t, a0, a, b, x, y, w, h, pct) {
  reg(a0, 'pop'); if (t < a0) return;
  const u0 = eo(kk(t, a0, .25));
  g.save(); g.globalAlpha *= u0;
  g.fillStyle = '#fffdf6'; g.fillRect(x, y, w, h);
  if (t >= b) {
    const v = eo(kk(t, b, .35)), x0 = x + w * pct / 100;
    g.save(); g.beginPath(); g.rect(x0, y, (w - w * pct / 100) * v, h); g.clip();
    g.fillStyle = 'rgba(218,81,72,.22)'; g.fillRect(x0, y, w, h);
    g.strokeStyle = 'rgba(186,54,54,.55)'; g.lineWidth = 4; for (let k = -h; k < w; k += 22) { g.beginPath(); g.moveTo(x0 + k, y + h); g.lineTo(x0 + k + h, y); g.stroke(); }
    g.restore();
  }
  if (t >= a) { g.fillStyle = C.green; g.fillRect(x, y, w * pct / 100 * eo(kk(t, a, .5)), h); }
  g.strokeStyle = C.ink; g.lineWidth = 4; g.strokeRect(x, y, w, h);
  g.lineWidth = 2; for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(x + w * i / 10, y + h - 14); g.lineTo(x + w * i / 10, y + h); g.stroke(); }
  g.restore();
}

// ================= BOARD 1 · hook: ₹50,000 crore of challans never paid (mint) =================
function b1(g, t) {
  pop(g, t, 0, 420, 600, q => {
    [[-.16, -150, 30], [.13, 130, 10]].forEach(([r, dx, dy]) => { q.save(); q.translate(dx, dy); q.rotate(r); slip(q, 280, 400, { head: false }); q.restore(); });
    q.save(); q.rotate(-.02); slip(q, 300, 420); q.restore();
  });
  pop(g, t, .25, 540, 1030, q => text(q, '₹50,000', 0, 0, { size: 168, c: C.red, align: 'center' }), { thump: true });
  sticker(g, t, .96, 'cam', 900, 590, { rot: .03 });
  pop(g, t, .96, 540, 1150, q => text(q, 'CRORE', 0, 0, { size: 76, c: C.ink, align: 'center' }));
  pop(g, t, 1.84, 540, 1215, q => text(q, 'KE E-CHALLAN', 0, 0, { f: MONO, size: 32, c: C.inkSoft, align: 'center', track: 4 }));
  hand(g, t, 2.72, 'aaj tak…', 120, 1315, { size: 58, c: C.ink, d: .4 });
  pop(g, t, 3.56, 420, 640, q => stamp(q, 'UNPAID', { size: 96, c: C.red, rot: -.14 }), { thump: true });
  ring(g, t, 3.9, 540, 972, 410, 84, { seed: 2, w: 7 });
}

// ================= BOARD 2 · the belief: challan = police ki moti kamaai (blue) =================
function b2(g, t) {
  pop(g, t, 4.56, 40, 300, q => navyTab(q, 'SAB SOCHTE HAIN', { fill: C.yellow, c: C.ink }));
  print(g, t, 5.2, 'police', 360, 620, { rot: -.03 });
  pop(g, t, 5.72, 640, 1010, q => bubble(q, 760, 300, -220, -210), { rot: .01 });
  hand(g, t, 6.16, 'challan =', 300, 960, { size: 54, c: C.ink, d: .35, rot: -.01 });
  hand(g, t, 6.64, 'police ki', 610, 960, { size: 54, c: C.ink, d: .35, rot: -.01 });
  pop(g, t, 7.2, 640, 1080, q => text(q, 'MOTI KAMAAI', 0, 0, { size: 78, c: C.red, align: 'center' }), { thump: true });
  [7.52, 7.72, 7.92, 8.1].forEach((a, i) => pop(g, t, a, 870, 760 - i * 16, q => coin(q, 1.3), { sfx: i % 2 ? 'pop' : 'coin', dy: 30 }));
  pop(g, t, 7.6, 870, 830, q => text(q, 'KAMAAI?', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 2 }));
  pop(g, t, 8.32, 60, 1300, q => text(q, 'RUKO.', 0, 0, { size: 104, c: C.brick }), { thump: true });
  pop(g, t, 8.92, 440, 1285, q => text(q, 'HISAAB DEKHO', 0, 0, { f: MONO, size: 34, c: C.ink, track: 3 }));
  arrow(g, t, 9.3, 810, 1270, 990, 1290, { c: C.navy, w: 6, bend: -.25, d: .3 });
}

// ================= BOARD 3 · the e-challan khaata, line by line (cream) =================
const LX = 90, RX = 990;
function b3(g, t) {
  pop(g, t, 9.98, 40, 300, q => navyTab(q, 'BHARAT KA E-CHALLAN KHAATA'));
  pop(g, t, 10.05, 540, 850, q => {
    paper(q, 960, 1000, { seed: 5, tapeW: 160, ruled: false });
    q.fillStyle = C.ink; q.fillRect(-450, -410, 900, 3);
    q.strokeStyle = 'rgba(40,40,40,.35)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    for (const y of [-170, 15]) { q.beginPath(); q.moveTo(-450, y); q.lineTo(450, y); q.stroke(); }
    q.setLineDash([]); q.fillStyle = C.ink; q.fillRect(-450, 168, 900, 3); q.fillRect(-450, 175, 900, 3);
  }, { rot: -.004 });
  pop(g, t, 10.48, LX, 425, q => text(q, 'STATEMENT · 2015 → 12 OCT 2026', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  // row 1: challans issued + 52 mini slips (1 slip = 1 crore challans)
  pop(g, t, 11.28, LX, 515, q => text(q, 'CHALLAN KATE', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 11.5, LX, 550, q => text(q, '(ISSUED)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  counter(g, t, 11.88, .7, 0, 52, RX, 535, { pre: '', suf: ' CRORE+', size: 58, c: C.ink, align: 'right' });
  const ta = 13.2, n = Math.round(clamp((t - ta) / 1.0) * 52); reg(ta, 'fill', { d: 1.0 });
  if (t >= ta - .05) {
    for (let i = 0; i < 52; i++) {
      const x = LX + (i % 26) * 34, y = 585 + Math.floor(i / 26) * 32;
      if (i < n) { g.fillStyle = '#fbf8f0'; g.fillRect(x, y, 28, 24); g.fillStyle = C.brick; g.fillRect(x, y, 28, 7); g.strokeStyle = 'rgba(40,40,40,.45)'; g.lineWidth = 1.5; g.strokeRect(x, y, 28, 24); }
      else { g.strokeStyle = 'rgba(40,40,40,.15)'; g.lineWidth = 1.5; g.strokeRect(x, y, 28, 24); }
    }
    text(g, '1 PARCHI = 1 CRORE CHALLAN', RX, 668, { f: MONO, size: 16, c: C.inkSoft, align: 'right', track: 1 });
  }
  // row 2: total fine
  pop(g, t, 14.28, LX, 752, q => text(q, 'KUL FINE', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 14.56, LX, 787, q => text(q, '(TOTAL)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  ring(g, t, 16.6, 800, 762, 215, 52, { seed: 4, w: 5, c: C.navy });
  hand(g, t, 15.2, 'lagbhag', 360, 775, { size: 42, c: C.inkSoft, d: .3 });
  counter(g, t, 15.68, .55, 0, 77000, RX, 775, { pre: '₹', suf: ' CR', size: 58, c: C.ink, align: 'right', step: 100 });
  // row 3: paid (a "?" while the voice asks you to guess)
  pop(g, t, 18.8, LX, 938, q => text(q, 'BHARA GAYA', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 19.0, LX, 973, q => text(q, '(PAID)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  if (t < 20.4) pop(g, t, 17.8, RX, 965, q => text(q, '?', 0, 0, { size: 96, c: C.mustard, align: 'right' }), { thump: true });
  else reg(17.8, 'stamp');
  hand(g, t, 19.08, 'kitna?', 360, 960, { size: 46, d: .3 });
  pop(g, t, 20.4, RX, 960, q => text(q, '₹27,330 CR', 0, 0, { size: 58, c: C.green, align: 'right' }), { thump: true });
  // row 4: the hero, BAKAYA
  pop(g, t, 21.04, LX, 1080, q => text(q, 'BAKAYA', 0, 0, { f: MONO, size: 36, c: C.red, track: 2 }), { dy: 6 });
  pop(g, t, 21.2, LX, 1115, q => text(q, '(UNPAID · AAJ TAK)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  pop(g, t, 21.5, 540, 1262, q => text(q, '₹50,000 CR', 0, 0, { size: 118, c: C.red, align: 'center' }), { thump: true });
  pop(g, t, 22.1, 800, 1085, q => stamp(q, 'UNPAID', { size: 46, c: C.red, rot: -.08 }), { thump: true });
  pop(g, t, 22.6, 540, 1322, q => text(q, '₹77,373 − ₹27,330 = ₹50,043 CR', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 1 }));
}

// ================= BOARD 4 · out of every ₹100: ₹35, and this year ₹17 (greyblue) =================
function b4(g, t) {
  pop(g, t, 23.26, 40, 300, q => navyTab(q, 'HAR ₹100 KE CHALLAN PAR'));
  // card 1: all challans since 2015
  pop(g, t, 23.3, 540, 600, q => paper(q, 960, 420, { seed: 7, tapeW: 140, ruled: false }), { rot: .004 });
  pop(g, t, 23.6, LX, 455, q => text(q, 'SAB CHALLAN · 2015 → OCT 2026', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  bar100(g, t, 23.92, 24.96, 25.6, LX, 485, 900, 80, 35);
  pop(g, t, 24.24, LX, 610, q => text(q, 'KATA: ₹100', 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 25.24, LX, 730, q => text(q, '₹35', 0, 0, { size: 104, c: C.green }), { thump: true });
  pop(g, t, 25.4, 300, 718, q => text(q, 'BHARA', 0, 0, { f: MONO, size: 28, c: C.green, track: 2 }));
  pop(g, t, 25.7, RX, 718, q => text(q, '₹65 BAKAYA', 0, 0, { size: 50, c: C.red, align: 'right' }));
  pop(g, t, 26.0, RX, 772, q => text(q, '27,330 ÷ 77,373 = 35.3%', 0, 0, { f: MONO, size: 18, c: C.inkSoft, align: 'right', track: 1 }));
  // card 2: this year, Jan to Oct 2026
  pop(g, t, 26.32, 540, 1110, q => paper(q, 960, 420, { seed: 9, tapeW: 140, ruled: false }), { rot: -.005 });
  pop(g, t, 26.5, LX, 965, q => text(q, 'IS SAAL · JAN →', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  pop(g, t, 27.08, 410, 965, q => text(q, 'OCTOBER 2026', 0, 0, { f: MONO, size: 24, c: C.red, track: 2 }));
  bar100(g, t, 26.68, 28.0, 28.8, LX, 995, 900, 80, 17);
  pop(g, t, 27.3, LX, 1120, q => text(q, 'KATA: ₹100', 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 28.4, LX, 1240, q => text(q, '₹17', 0, 0, { size: 104, c: C.green }), { thump: true });
  hand(g, t, 28.6, 'sirf!', 290, 1232, { size: 54, d: .3 });
  pop(g, t, 28.8, RX, 1228, q => text(q, '₹83 ABHI BAAKI', 0, 0, { size: 50, c: C.red, align: 'right' }));
  pop(g, t, 29.15, RX, 1282, q => text(q, '2,824 ÷ 16,904 = 16.7%', 0, 0, { f: MONO, size: 18, c: C.inkSoft, align: 'right', track: 1 }));
}

// ================= BOARD 5 · the turn: the paid money goes to the treasury, not a pocket (yellow) =================
function b5(g, t) {
  hand(g, t, 29.6, 'toh moti kamaai?', 540, 380, { size: 60, c: C.ink, align: 'center', d: .6 });
  pop(g, t, 31.2, 540, 560, q => text(q, 'ULTA HAI.', 0, 0, { size: 150, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 31.6, [[170, 595], [540, 588], [910, 598]], { d: .25, c: C.ink, w: 7 });
  pop(g, t, 32.12, 540, 970, q => {
    paper(q, 960, 580, { seed: 11, tapeW: 150, ruled: false });
    text(q, 'JO PAISA BHARA GAYA, WOH GAYA KAHAN?', -450, -235, { f: MONO, size: 24, c: C.ink, track: 1 });
    q.fillStyle = C.ink; q.fillRect(-450, -218, 900, 3);
  }, { rot: .004 });
  pop(g, t, 32.28, 180, 990, q => coinStack(q, 4, 1.25));
  pop(g, t, 32.76, 180, 1060, q => text(q, 'BHARA FINE', 0, 0, { f: MONO, size: 20, c: C.ink, align: 'center', track: 1 }));
  // the pocket: no
  arrow(g, t, 33.48, 250, 950, 410, 860, { c: C.red, w: 5, bend: -.15, d: .3, dash: true });
  sticker(g, t, 33.96, 'wallet', 520, 850, { rot: -.04 });
  pop(g, t, 33.6, 680, 850, q => text(q, 'POLICE KI JEB', 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }));
  cross(g, t, 34.29, 520, 850, 70, { c: C.red, w: 11 });
  hand(g, t, 34.4, 'nahi!', 690, 915, { size: 50, d: .25 });
  // the treasury: yes
  arrow(g, t, 34.84, 250, 1040, 405, 1120, { c: C.green, w: 6, bend: .15, d: .3 });
  pop(g, t, 35.36, 520, 1130, q => safe(q), { thump: true });
  pop(g, t, 35.5, 680, 1120, q => text(q, 'SARKARI KHAZANA', 0, 0, { f: MONO, size: 28, c: C.green, track: 1 }));
  pop(g, t, 36.0, 680, 1160, q => text(q, 'STATE KA CONSOLIDATED FUND', 0, 0, { f: MONO, size: 16, c: C.inkSoft, track: 1 }));
  tick(g, t, 35.8, 1000, 1110, 40);
  coinFly(g, t, 35.0, .5, 180, 960, 520, 1100, .8);
  coinFly(g, t, 35.3, .5, 180, 960, 520, 1100, .8);
  // and most of it never comes in
  pop(g, t, 36.96, 540, 1318, q => stamp(q, 'ZYADATAR AATA HI NAHI', { size: 40, c: C.red, rot: -.03 }), { thump: true });
}

// ================= BOARD 6 · the Supreme Court order as a ✗ checklist (cream) =================
const ROWS = [[43.96, 44.4, 'GAADI IMPOUND', 865], [45.44, 45.6, 'RC (RENEWAL, TRANSFER)', 955], [46.24, 46.4, 'FITNESS CERTIFICATE', 1035],
  [47.04, 47.2, 'PUC', 1115], [49.04, 49.68, 'PARIVAHAN BLACKLIST', 1200]];
function b6(g, t) {
  pop(g, t, 38.8, 40, 300, q => navyTab(q, 'SUPREME COURT · 28 SEP 2026'));
  print(g, t, 39.32, 'court', 290, 535, { rot: -.02 });
  pop(g, t, 40.0, 580, 440, q => text(q, 'STATES / UTs KO', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  pop(g, t, 40.32, 800, 545, q => stamp(q, 'SAKHTI!', { size: 70, c: C.red, rot: -.08 }), { thump: true });
  hand(g, t, 40.9, 'ka aadesh', 620, 665, { size: 48, c: C.ink, d: .35 });
  pop(g, t, 42.08, 540, 1030, q => {
    paper(q, 960, 620, { seed: 13, tapeW: 150, ruled: false });
    q.fillStyle = C.ink; q.fillRect(-450, -240, 900, 3);
  }, { rot: -.003 });
  pop(g, t, 42.48, LX, 775, q => text(q, 'CHECKING MEIN BAKAYA CHALLAN MILA, TOH:', 0, 0, { f: MONO, size: 22, c: C.ink, track: 1 }));
  for (const [a, b, s, y] of ROWS) {
    pop(g, t, a, LX, y, q => {
      q.strokeStyle = C.ink; q.lineWidth = 3; q.strokeRect(0, -34, 40, 40);
      text(q, s, 62, 0, { size: 38, c: C.ink });
    }, { dy: 6 });
    cross(g, t, b, LX + 20, y - 14, 17, { c: C.red, w: 7 });
  }
  print(g, t, 44.4, 'tow', 850, 880, { rot: .03 });
  sticker(g, t, 48.36, 'padlock', 870, 1090, { rot: -.05, thump: true });
  hand(g, t, 48.5, 'sab par rok', 745, 1205, { size: 40, d: .35 });
  pop(g, t, 50.64, LX, 1290, q => text(q, 'GAADI BECHNA', 0, 0, { f: MONO, size: 30, c: C.ink, track: 2 }), { dy: 6 });
  hand(g, t, 51.44, 'mushkil!', 400, 1292, { size: 52, d: .35 });
}

// ================= BOARD 7 · Gurugram's 78-challan bike, then the advice: pay on time (blue) =================
function b7(g, t) {
  pop(g, t, 52.34, 40, 300, q => navyTab(q, 'GURUGRAM · SECTOR 5 CHOWK'));
  sticker(g, t, 52.7, 'bike', 360, 640, { rot: -.01 });
  pop(g, t, 53.12, 850, 500, q => priceTag(q, '78 CHALLAN', { size: 46, fill: C.red, sub: 'PENDING' }), { thump: true, rot: .05 });
  pop(g, t, 53.96, 850, 610, q => text(q, '₹3.31 LAKH BAKAYA', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 54.56, 860, 745, q => stamp(q, 'ZABT', { size: 80, c: C.red, rot: -.12 }), { thump: true });
  // the advice slip, pinned
  pop(g, t, 55.48, 540, 1150, q => slip(q, 820, 300, { title: 'E-CHALLAN · TIME PAR' }), { rot: -.01 });
  if (t >= 55.6) pin(g, 540, 1012);
  pop(g, t, 55.92, 180, 1135, q => text(q, 'STATUS:', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 56.36, 470, 1125, q => stamp(q, 'PAID', { size: 64, c: C.green, rot: -.08 }), { thump: true });
  tick(g, t, 56.6, 640, 1125, 44);
  hand(g, t, 56.96, 'gaadi bachi rahegi', 180, 1235, { size: 48, c: C.green, d: .6 });
}

// ================= BOARD 8 · verdict: kaatna ≠ kamaai, bharwana = kamaai, and the khaata loops (mint) =================
function b8(g, t) {
  pop(g, t, 58.36, 540, 395, q => text(q, 'SARKAR KI KAMAAI', 0, 0, { f: MONO, size: 30, c: C.ink, align: 'center', track: 3 }));
  pop(g, t, 59.76, LX, 470, q => text(q, 'CHALLAN:', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 3 }));
  pop(g, t, 60.16, LX, 570, q => text(q, 'KAATNA', 0, 0, { size: 68, c: C.ink }));
  pop(g, t, 60.76, 590, 570, q => text(q, '≠', 0, 0, { size: 80, c: C.red, align: 'center' }), { thump: true });
  pop(g, t, 60.9, RX, 570, q => text(q, 'KAMAAI', 0, 0, { size: 68, c: C.red, align: 'right' }));
  pop(g, t, 61.32, LX, 710, q => text(q, 'BHARWANA', 0, 0, { size: 68, c: C.green }));
  pop(g, t, 61.84, 590, 710, q => text(q, '=', 0, 0, { size: 80, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, 61.95, RX, 710, q => text(q, 'KAMAAI', 0, 0, { size: 68, c: C.green, align: 'right' }));
  ring(g, t, 62.28, 540, 688, 508, 74, { seed: 9, w: 7, c: C.green });
  // the khaata comes back: BAKAYA
  pop(g, t, 62.76, 540, 1060, q => {
    paper(q, 840, 420, { seed: 15, tapeW: 140, ruled: false });
    q.fillStyle = C.ink; q.fillRect(-380, -120, 760, 3);
  }, { rot: .006 });
  pop(g, t, 63.16, 160, 925, q => text(q, 'KHAATA · E-CHALLAN', 0, 0, { f: MONO, size: 26, c: C.ink, track: 2 }));
  pop(g, t, 63.84, 160, 1015, q => text(q, 'BAKAYA:', 0, 0, { f: MONO, size: 32, c: C.red, track: 2 }));
  pop(g, t, 64.12, 540, 1165, q => text(q, '₹50,000 CR', 0, 0, { size: 112, c: C.red, align: 'center' }), { thump: true });
  pop(g, t, 64.72, 770, 1000, q => stamp(q, 'UNPAID', { size: 50, c: C.red, rot: -.1 }), { thump: true });
  hand(g, t, 65.2, 'abhi bhi…', 600, 1250, { size: 46, c: C.ink, d: .4 });
}

// the source line changes with the board (set per frame; the kit draws the chrome after the boards)
const BOARDS = [
  { t: 0, bg: 'mint', label: 'CHALLAN KA HISAAB', dark: false, draw: b1, src: 'SOURCE: MORTH E-CHALLAN DATA VIA ET / ETINFRA · OCT 2026' },
  { t: 4.52, bg: 'blue', label: '01 · SAB SOCHTE HAIN', dark: false, draw: b2, wipe: 'up', src: 'A COMMON BELIEF · NOT A STATISTIC' },
  { t: 9.96, bg: 'cream', label: '02 · E-CHALLAN KHAATA', dark: false, draw: b3, wipe: 'up', src: 'SOURCE: MORTH DATA AS OF 12 OCT 2026 VIA ETINFRA · SINCE 2015' },
  { t: 23.24, bg: 'greyblue', label: '03 · HAR ₹100 PAR', dark: false, draw: b4, wipe: 'up', src: 'SOURCE: MORTH VIA ETINFRA (OCT 2026) & ET (NOV 2026) · % CALCULATED' },
  { t: 29.56, bg: 'yellow', label: '04 · ULTA HAI', dark: false, draw: b5, wipe: 'up', src: 'SOURCE: CONSTITUTION ART. 266 · MORTH VIA ETINFRA · OCT 2026' },
  { t: 38.76, bg: 'cream', label: '05 · SUPREME COURT', dark: false, draw: b6, wipe: 'up', src: 'SOURCE: SUPREME COURT ORDER 28 SEP 2026 VIA LIVELAW' },
  { t: 52.32, bg: 'blue', label: '06 · GURUGRAM', dark: false, draw: b7, wipe: 'up', src: 'SOURCE: GURUGRAM TRAFFIC POLICE VIA ET · DEC 2026' },
  { t: 58.34, bg: 'mint', label: '07 · ASLI KAMAAI', dark: false, draw: b8, wipe: 'up', src: 'SOURCE: MORTH E-CHALLAN DATA VIA ET / ETINFRA · OCT 2026' },
];
function srcAt(t) {
  let i = 0; while (i < BOARDS.length - 1 && BOARDS[i + 1].t <= t) i++;
  return (i > 0 && (t - BOARDS[i].t) / .34 < .5 ? BOARDS[i - 1] : BOARDS[i]).src;
}
setup({
  boards: BOARDS.map(b => ({ ...b, draw: (g, t) => { setup({ source: srcAt(t) }); b.draw(g, t); } })),
  tally: {
    rows: [
      { k: 'KATA:', v: [[0, '₹???', C.inkSoft], [15.68, '₹77,000 CR', C.ink]] },
      { k: 'BHARA:', v: [[0, '₹???', C.inkSoft], [20.4, '₹27,330 CR', C.green]] },
    ],
    ring: { t: 61.5, row: 1 },
  },
  source: 'SOURCE: MORTH E-CHALLAN DATA VIA ET / ETINFRA · OCT 2026',
});
