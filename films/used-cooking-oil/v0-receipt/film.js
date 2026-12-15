// Used cooking oil, version 0 "RECEIPT": the black oil from a samosa kadhai worked out like a bill. Hook (kaala tel ->
// ye bikta hai), the question (it reaches YOUR plate; whose maal is it?), maan lo samosa uncle buys 300 L a month
// (10 code-drawn tins, 1 tin = 30 L), Karnataka's PROPOSAL (10–15% to an authorised agency = 30–45 L), the taped
// KADHAI KA HISAAB bill (Tamil Nadu ₹45–60/L -> ₹1,350–₹2,700 a month -> ₹16,000+ a year), biodiesel at ₹85–100/L
// with the costs in between (not all profit), the "pehle hisaab" check-list, Karnataka's 46 lakh litre (46 of 50
// cans), the turn LEKIN. (60 of 100 drops fly back to the thali), the TPC meter crossing FSSAI's 25% line -> BAND!,
// the verdict (BACHAT? -> MAAL!, and our health pays), the COMMENT card "becho" and the loop back to "phenko mat".
// Arjun male voice (Hinglish, 98.9 s, 2026-12-14): every time below is a word onset from ../audio/words.json
// (whisper timestamps aligned to the script words). The voice says the figures as the boards show them.
// Every board sits on the kit's single grid background (CFG.bg = 'grid'), so boards carry no bg / dark.
// Tins, cans, drops, the kadhai icon, the heart and the TPC meter are drawn in code; every photo is real (CREDITS.txt).
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, canvas, C, HEAD, MONO, HAND, clamp, eo, eio, kk, reg, hash,
  pop, slide, sticker, print, text, measure, counter, hand, strokeOn, line, ring, strike, tick, cross, arrow,
  paper, priceTag, navyTab, stamp, highlight, shadowed, pin } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // cut-outs (isnet): the kadhai of used oil, a jar of collected oil, a jerrycan, pakoras, samosas; from library/:
  // samosa uncle (man with a moustache), the expert (man in a shirt), calculator, lab flask;
  // prints: a street stall's kadhai (no face), a family at home, Vidhana Soudha (library), a thali
  const names = ['blackoil', 'jar', 'jcan', 'pakora', 'samosa', 'uncle', 'expert', 'calc', 'flask',
    'stall_photo', 'thali_photo', 'family_photo', 'soudha_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.kadhai = bakeSticker(darken(I.blackoil), 600);
  ST.jar = bakeSticker(I.jar, 250, { edge: 6 });
  ST.jcan = bakeSticker(I.jcan, 175, { edge: 6 });
  ST.pakora = bakeSticker(I.pakora, 300, { edge: 6 });
  ST.samosa = bakeSticker(I.samosa, 430, { edge: 6 });
  ST.uncle = bakeSticker(I.uncle, 320);
  ST.expert = bakeSticker(I.expert, 290);
  ST.calc = bakeSticker(unbrand(I.calc), 200, { edge: 6 });
  ST.flask = bakeSticker(I.flask, 170, { edge: 6 });
  ST.stall = bakePrint(I.stall_photo, 540, 400, { fx: .6, fy: .55 });
  ST.thali = bakePrint(I.thali_photo, 380, 236, { fx: .5, fy: .45 });
  ST.family = bakePrint(I.family_photo, 500, 370, { fx: .5, fy: .45 });
  ST.soudha = bakePrint(I.soudha_photo, 380, 250, { fx: .5, fy: .5 });
}

// the library calculator carries a maker's name: paint it over with the body colour (no brands on screen)
function unbrand(im) {
  const [c, q] = canvas(im.width, im.height); q.drawImage(im, 0, 0);
  const p = q.getImageData(im.width * .5 | 0, im.height * .135 | 0, 1, 1).data;
  q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgb(${p[0]},${p[1]},${p[2]})`;
  q.fillRect(im.width * .04, im.height * .015, im.width * .5, im.height * .105); return c;
}
// the used oil reads a little darker (it is the "kaala tel")
function darken(im) { const [c, q] = canvas(im.width, im.height); q.filter = 'brightness(.78) contrast(1.12) saturate(.9)'; q.drawImage(im, 0, 0); return c; }

// ---------- code-drawn props ----------
const OIL = '#d39a2c', OIL_DK = '#8a5a12';
// an oil tin (centred), f = how full (0..1)
function tin(q, w, h, f = 1, { ghost = false } = {}) {
  if (ghost) {
    q.save(); q.strokeStyle = 'rgba(30,30,30,.35)'; q.lineWidth = 3; q.setLineDash([8, 7]);
    q.beginPath(); q.roundRect(-w / 2, -h / 2 + 12, w, h - 12, 8); q.stroke(); q.restore(); return;
  }
  shadowed(q, () => { q.fillStyle = '#d9dcdc'; q.beginPath(); q.roundRect(-w / 2, -h / 2 + 12, w, h - 12, 8); q.fill(); }, { a: .25, blur: 8, y: 4 });
  const ih = h - 26;
  if (f > 0) { q.fillStyle = OIL; q.fillRect(-w / 2 + 6, h / 2 - 6 - ih * f, w - 12, ih * f); q.fillStyle = 'rgba(255,255,255,.25)'; q.fillRect(-w / 2 + 6, h / 2 - 6 - ih * f, w - 12, 5); }
  q.strokeStyle = C.ink; q.lineWidth = 3; q.beginPath(); q.roundRect(-w / 2, -h / 2 + 12, w, h - 12, 8); q.stroke();
  q.fillStyle = C.ink; q.fillRect(w / 2 - 22, -h / 2 + 2, 14, 12);   // cap
  q.beginPath(); q.lineWidth = 4; q.moveTo(-w / 2 + 12, -h / 2 + 12); q.lineTo(-w / 2 + 18, -h / 2); q.lineTo(w / 2 - 34, -h / 2); q.lineTo(w / 2 - 30, -h / 2 + 12); q.stroke();
}
// a small jerrycan icon (centred): full (amber) or an empty dashed outline
function can(q, w, h, full) {
  const body = () => { q.beginPath(); q.moveTo(-w / 2, -h / 2 + 14); q.lineTo(-w / 2 + 14, -h / 2); q.lineTo(w / 2, -h / 2); q.lineTo(w / 2, h / 2); q.lineTo(-w / 2, h / 2); q.closePath(); };
  if (!full) { q.save(); q.strokeStyle = 'rgba(30,30,30,.4)'; q.lineWidth = 3; q.setLineDash([7, 6]); body(); q.stroke(); q.restore(); return; }
  q.fillStyle = OIL; body(); q.fill(); q.strokeStyle = OIL_DK; q.lineWidth = 3; body(); q.stroke();
  q.beginPath(); q.roundRect(-w / 2 + 12, -h / 2 + 24, w - 24, h - 36, 6); q.stroke();       // embossed panel
  q.fillStyle = OIL_DK; q.fillRect(-w / 2 + 18, -h / 2 + 5, w - 34, 7);                       // handle
  q.fillStyle = 'rgba(255,255,255,.3)'; q.fillRect(-w / 2 + 6, -h / 2 + 18, 6, h - 26);
}
// an oil drop (centred on its round part)
function drop(q, r, fill) {
  q.fillStyle = fill; q.beginPath(); q.moveTo(0, -1.45 * r);
  q.bezierCurveTo(.55 * r, -.75 * r, r, -.25 * r, r, .15 * r); q.arc(0, .15 * r, r, 0, Math.PI); q.bezierCurveTo(-r, -.25 * r, -.55 * r, -.75 * r, 0, -1.45 * r); q.fill();
}
function hollowDrop(q, r) {
  q.save(); q.strokeStyle = 'rgba(30,30,30,.3)'; q.lineWidth = 2.5; q.setLineDash([5, 4]); q.beginPath(); q.moveTo(0, -1.45 * r);
  q.bezierCurveTo(.55 * r, -.75 * r, r, -.25 * r, r, .15 * r); q.arc(0, .15 * r, r, 0, Math.PI); q.bezierCurveTo(-r, -.25 * r, -.55 * r, -.75 * r, 0, -1.45 * r); q.stroke(); q.restore();
}
// a dustbin (centred)
function bin(q, w, h) {
  shadowed(q, () => { q.fillStyle = '#7d8f86'; q.beginPath(); q.moveTo(-w / 2, -h / 2 + 22); q.lineTo(w / 2, -h / 2 + 22); q.lineTo(w / 2 - 14, h / 2); q.lineTo(-w / 2 + 14, h / 2); q.closePath(); q.fill(); }, { a: .25, blur: 10, y: 5 });
  q.fillStyle = '#5c6d65'; q.fillRect(-w / 2 - 10, -h / 2 + 8, w + 20, 16); q.fillRect(-18, -h / 2, 36, 10);
  q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 4; for (const x of [-w / 4, 0, w / 4]) { q.beginPath(); q.moveTo(x, -h / 2 + 40); q.lineTo(x * .85, h / 2 - 14); q.stroke(); }
}
// a black kadhai icon (centred on its rim)
function kadhaiIcon(q, w) {
  const rx = w / 2, ry = w * .16;
  q.strokeStyle = '#2b2b2e'; q.lineWidth = 9;
  for (const s of [-1, 1]) { q.beginPath(); q.ellipse(s * (rx + 12), 4, 22, 14, 0, 0, 6.283); q.stroke(); }
  shadowed(q, () => { q.fillStyle = '#2f3033'; q.beginPath(); q.ellipse(0, 0, rx, w * .42, 0, 0, Math.PI); q.fill(); }, { a: .3, blur: 14, y: 8 });
  q.fillStyle = '#3c3d41'; q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 6.283); q.fill();
  q.fillStyle = '#1a1208'; q.beginPath(); q.ellipse(0, 2, rx - 12, ry - 7, 0, 0, 6.283); q.fill();
  q.fillStyle = 'rgba(255,214,140,.35)'; q.beginPath(); q.ellipse(-rx * .3, -2, rx * .25, ry * .22, -.1, 0, 6.283); q.fill();
}
const dash = (q, x0, y, x1, c = C.ink, w = 3) => { q.save(); q.strokeStyle = c; q.lineWidth = w; q.setLineDash([12, 9]); q.beginPath(); q.moveTo(x0, y); q.lineTo(x1, y); q.stroke(); q.restore(); };

// a red heart (centred), for "hamari sehat"
function heart(q, s, fill = C.red) {
  shadowed(q, () => {
    q.fillStyle = fill; q.beginPath(); q.moveTo(0, s * .35);
    q.bezierCurveTo(-s * .9, -s * .2, -s * .45, -s * .85, 0, -s * .38);
    q.bezierCurveTo(s * .45, -s * .85, s * .9, -s * .2, 0, s * .35); q.fill();
  }, { a: .25, blur: 10, y: 5 });
  q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.ellipse(-s * .3, -s * .38, s * .1, s * .06, -.6, 0, 6.283); q.fill();
}
// translate helper for one-off drawing
function gT(g, x, y) { g.save(); g.translate(x, y); return g; }

// ================= BOARD 1 · hook: the black oil sells =================
function b1(g, t) {
  // the kadhai is on the board from frame 0 (thumbnail)
  reg(.04, 'pop');
  g.save(); g.translate(420, 640); g.rotate(-.02); g.drawImage(ST.kadhai.c, -ST.kadhai.w / 2, -ST.kadhai.h / 2); g.restore();
  hand(g, t, .1, 'kadhai ka ye…', 64, 960, { size: 46, c: C.ink, d: .3 });
  pop(g, t, .68, 60, 1090, q => text(q, 'KAALA TEL', 0, 0, { size: 130, c: C.ink }), { thump: true });
  pop(g, t, 1.24, 60, 1210, q => text(q, 'PHENKO MAT.', 0, 0, { size: 96, c: C.brick }));
  pop(g, t, 1.24, 920, 1150, q => bin(q, 120, 150), { sfx: null });
  cross(g, t, 1.7, 920, 1155, 62, { c: C.red, w: 10 });
  pop(g, t, 2.62, 60, 1335, q => text(q, 'YE BIKTA HAI!', 0, 0, { size: 92, c: C.green }), { thump: true });
  pop(g, t, 3.06, 880, 760, q => priceTag(q, '₹ / LITRE', { size: 46, fill: C.green, sub: 'MAAL' }), { thump: true, rot: -.08 });
}

// ================= BOARD 2 · not just the samosa man: it reaches YOUR plate; whose maal is it? =================
function b2(g, t) {
  sticker(g, t, 3.8, 'samosa', 290, 450, { rot: -.03 });
  pop(g, t, 4.38, 560, 410, q => text(q, 'SIRF SAMOSA', 0, 0, { size: 54, c: C.ink }));
  pop(g, t, 4.88, 560, 478, q => text(q, 'WAALON KI?', 0, 0, { size: 54, c: C.ink }));
  pop(g, t, 5.24, 820, 575, q => stamp(q, 'NAHI!', { size: 60, c: C.red, rot: -.1 }), { thump: true });
  arrow(g, t, 5.88, 260, 600, 330, 700, { c: C.brick, w: 6, bend: -.3 });
  print(g, t, 6.28, 'family', 330, 900, { rot: -.015 });
  pop(g, t, 6.28, 630, 830, q => text(q, 'TUMHARI', 0, 0, { size: 66, c: C.ink }));
  pop(g, t, 6.68, 630, 910, q => text(q, 'THAALI', 0, 0, { size: 66, c: C.red }));
  pop(g, t, 7.3, 630, 990, q => text(q, 'TAK!', 0, 0, { size: 66, c: C.ink }));
  pop(g, t, 8.19, 40, 1150, q => navyTab(q, 'AAKHIR TAK DEKHO', { fill: C.yellow, c: C.ink }));
  hand(g, t, 9.13, 'batata hoon…', 470, 1165, { size: 46, c: C.brick, d: .35 });
  pop(g, t, 9.8, 180, 1262, q => kadhaiIcon(q, 210));
  pop(g, t, 11.04, 360, 1330, q => text(q, 'KISKA', 0, 0, { size: 96, c: C.ink }));
  const wK = measure(g, 'KISKA ', HEAD, 96);
  pop(g, t, 11.4, 360 + wK, 1330, q => text(q, 'MAAL?', 0, 0, { size: 96, c: C.green }), { thump: true });
}

// ================= BOARD 3 · maan lo: samosa uncle buys 300 L a month = 10 tins =================
const TW = 82, TH = 104, TX = i => 100 + i * 98;
function tinsRow(g, t, a, ty, gone = () => 1) {
  for (let i = 0; i < 10; i++) {
    const ai = a + i * .05; if (i % 3 === 0) reg(ai, 'pop');
    if (t < ai) continue;
    const e = eo(kk(t, ai, .2)), f = gone(i);
    g.save(); g.globalAlpha = e; g.translate(TX(i), ty + (1 - e) * 14);
    if (f <= 0) tin(g, TW, TH, 0, { ghost: true }); else tin(g, TW, TH, f);
    g.restore();
  }
}
function b3(g, t) {
  pop(g, t, 12.14, 40, 300, q => navyTab(q, 'MAAN LO'));
  print(g, t, 12.86, 'stall', 330, 580, { rot: -.02 });
  sticker(g, t, 13.7, 'uncle', 860, 600, { rot: .02 });
  pop(g, t, 13.32, 60, 870, q => text(q, 'SAMOSA', 0, 0, { size: 76, c: C.ink }));
  const wS = measure(g, 'SAMOSA ', HEAD, 76);
  pop(g, t, 13.7, 60 + wS, 870, q => text(q, 'UNCLE', 0, 0, { size: 76, c: C.brick }));
  pop(g, t, 14.11, 62, 930, q => text(q, 'HAR MONTH KHARIDTE HAIN:', 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 1 }));
  counter(g, t, 14.62, .5, 0, 300, 56, 1065, { pre: '', suf: ' LITRE', size: 116, c: C.ink });
  tinsRow(g, t, 15.54, 1200);
  pop(g, t, 15.72, 60, 1305, q => text(q, '10 DABBE × 30 L = 300 L OIL', 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }));
}

// ================= BOARD 4 · Karnataka's plan (a PROPOSAL): 10–15% to an authorised agency = 30–45 L =================
function b4(g, t) {
  pop(g, t, 16.5, 40, 300, q => navyTab(q, 'KARNATAKA KA NAYA PLAN'));
  print(g, t, 17.64, 'soudha', 830, 505, { rot: .02 });
  pop(g, t, 18.58, 62, 440, q => text(q, 'JITNA OIL KHAREEDA:', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 1 }));
  pop(g, t, 19.12, 60, 545, q => text(q, '300 L', 0, 0, { size: 92, c: C.ink }));
  pop(g, t, 19.75, 62, 620, q => text(q, 'USKA', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 2 }));
  pop(g, t, 20.18, 56, 770, q => text(q, t < 20.6 ? '10%' : '10–15%', 0, 0, { size: 150, c: C.red }), { thump: true });
  reg(20.6, 'pop');
  pop(g, t, 21.4, 62, 830, q => text(q, 'USED OIL →', 0, 0, { f: MONO, size: 26, c: C.ink, track: 2 }));
  // the ten tins of the month; the last one and a half leave for the agency
  tinsRow(g, t, 19.12, 960, i => (i === 9 && t >= 24.68) ? 0 : (i === 8 && t >= 25.0) ? .5 : 1);
  pop(g, t, 22.1, 640, 1095, q => navyTab(q, 'AUTHORISED AGENCY', { size: 22 }));
  pop(g, t, 22.54, 850, 1240, q => { q.save(); q.strokeStyle = C.navy; q.lineWidth = 4; q.setLineDash([12, 9]); q.beginPath(); q.roundRect(-150, -90, 300, 180, 16); q.stroke(); q.restore(); }, { sfx: null });
  arrow(g, t, 23.06, 980, 1025, 960, 1140, { c: C.navy, w: 5, bend: -.3 });
  pop(g, t, 23.84, 62, 1120, q => text(q, 'UNCLE KE LIYE:', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 1 }));
  if (t >= 24.68) slide(g, t, 24.68, .5, TX(9), 960, 800, 1250, q => tin(q, TW, TH, 1), { sfx: 'slide' }); else reg(24.68, 'slide', { d: .5 });
  if (t >= 25.0) slide(g, t, 25.0, .5, TX(8), 960, 905, 1275, q => tin(q, TW * .8, TH * .55, 1), { sfx: 'slide' }); else reg(25.0, 'slide', { d: .5 });
  pop(g, t, 24.68, 56, 1250, q => text(q, t < 25.0 ? '30 L' : '30–45 L', 0, 0, { size: 110, c: C.ink }));
  reg(25.0, 'pop');
  hand(g, t, 25.98, 'har month', 62, 1330, { size: 44, c: C.brick, d: .3 });
  pop(g, t, 27.18, 845, 745, q => stamp(q, 'PROPOSAL', { size: 50, c: C.navy, rot: -.08 }), { thump: true });
  pop(g, t, 28.2, 845, 835, q => text(q, 'ABHI KAANOON NAHI', 0, 0, { f: MONO, size: 22, c: C.red, align: 'center', track: 1 }));
}

// ================= BOARD 5 · the bill: Tamil Nadu rate -> ₹1,350–2,700 a month -> ₹16,000+ a year =================
function b5(g, t) {
  const PY = 690;
  pop(g, t, 29.03, 540, PY, q => {
    paper(q, 960, 720, { seed: 9, tapeW: 170, ruled: false });
    text(q, 'KADHAI KA HISAAB', -440, -280, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, 'SAMOSA UNCLE · 1 MONTH', 440, -280, { f: MONO, size: 19, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-440, -261, 880, 3);
  }, { rot: -.006 });
  g.save(); g.translate(540, PY); g.rotate(-.006); g.translate(-540, -PY);
  const row = (a, y, k, sub, aSub) => {
    pop(g, t, a, 100, y, q => text(q, k, 0, 0, { f: MONO, size: 28, c: C.ink, track: 1 }), { dy: 6 });
    if (sub) pop(g, t, aSub ?? a, 100, y + 30, q => text(q, sub, 0, 0, { f: MONO, size: 19, c: C.inkSoft, track: 1 }), { dy: 6, sfx: aSub ? 'pop' : null });
  };
  row(29.18, 505, 'OIL KHAREEDA', 'EXAMPLE · MAAN LO');
  pop(g, t, 29.18, 980, 510, q => text(q, '300 L', 0, 0, { size: 54, c: C.ink, align: 'right' }), { sfx: null });
  row(29.4, 590, 'AGENCY KO JAAYE', '10–15% · KARNATAKA PROPOSAL');
  pop(g, t, 29.4, 980, 595, q => text(q, '30–45 L', 0, 0, { size: 54, c: C.ink, align: 'right' }), { sfx: null });
  row(30.02, 680, 'BHAAV · TAMIL NADU', 'AGENCIES NE KHAREEDA', 30.72);
  pop(g, t, 32.32, 980, 685, q => text(q, t < 32.82 ? '₹45 /L' : '₹45–60 /L', 0, 0, { size: 54, c: C.ink, align: 'right' }));
  reg(32.82, 'pop');
  if (t >= 34.89) { g.save(); g.globalAlpha = kk(t, 34.89, .2); dash(g, 100, 735, 100 + 880 * eo(kk(t, 34.89, .3)), C.ink, 3); g.restore(); }
  reg(34.89, 'pen', { d: .3 });
  pop(g, t, 35.62, 100, 800, q => text(q, 'KADHAI SE KAMAAI', 0, 0, { f: MONO, size: 30, c: C.green, track: 2 }));
  pop(g, t, 36.22, 980, 800, q => text(q, 'HAR MONTH', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 2 }));
  highlight(g, 92, 855, 896, 112, kk(t, 38.8, .3));
  pop(g, t, 37.1, 290, 940, q => text(q, '₹1,350', 0, 0, { size: 108, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, 37.56, 540, 925, q => text(q, '–', 0, 0, { size: 90, c: C.green, align: 'center' }));
  pop(g, t, 37.82, 790, 940, q => text(q, '₹2,700', 0, 0, { size: 108, c: C.green, align: 'center' }), { thump: true });
  pop(g, t, 38.8, 540, 1005, q => text(q, '30 L × ₹45   ·   45 L × ₹60', 0, 0, { f: MONO, size: 21, c: C.inkSoft, align: 'center', track: 1 }));
  g.restore();
  // a year of it, under the bill
  hand(g, t, 39.4, 'saal bhar ka jodo…', 60, 1145, { size: 48, c: C.ink, d: .4 });
  pop(g, t, 40.06, 560, 1140, q => text(q, '× 12', 0, 0, { f: MONO, size: 34, c: C.ink, track: 2 }));
  sticker(g, t, 40.06, 'calc', 900, 1215, { rot: .05 });
  pop(g, t, 40.68, 56, 1300, q => text(q, '₹16,000+', 0, 0, { size: 120, c: C.green }), { thump: true });
  const w16 = measure(g, '₹16,000+', HEAD, 120);
  pop(g, t, 41.76, 56 + w16 + 22, 1290, q => text(q, 'SAAL MEIN', 0, 0, { f: MONO, size: 26, c: C.ink, track: 2 }));
}

// ================= BOARD 6 · biodiesel at ₹85–100/L, but costs sit in between =================
function b6(g, t) {
  hand(g, t, 42.52, 'phir wahi oil…', 60, 380, { size: 50, c: C.ink, d: .35 });
  pop(g, t, 42.9, 250, 545, q => priceTag(q, '₹45–60/L', { size: 44, fill: C.green, sub: 'USED OIL' }), { rot: -.03 });
  arrow(g, t, 43.2, 470, 545, 690, 545, { c: C.ink, w: 6, bend: .15 });
  sticker(g, t, 43.2, 'jcan', 850, 530, { rot: -.04 });
  pop(g, t, 44.16, 560, 705, q => navyTab(q, 'BIODIESEL BANKAR BIKA', { size: 24 }));
  pop(g, t, 44.68, 56, 880, q => text(q, t < 45.19 ? '₹85' : '₹85–100', 0, 0, { size: 124, c: C.navy }), { thump: true });
  reg(45.19, 'pop');
  const wp = measure(g, '₹85–100', HEAD, 124);
  pop(g, t, 45.74, 76 + wp, 876, q => text(q, '/ LITRE', 0, 0, { f: MONO, size: 28, c: C.navy, track: 2 }));
  pop(g, t, 46.5, 60, 1010, q => text(q, 'POORA PROFIT?', 0, 0, { size: 70, c: C.ink }));
  const wPP = measure(g, 'POORA PROFIT?', HEAD, 70);
  if (t >= 47.2) strike(g, t, 47.2, 52, 985, 60 + wPP + 8, 980, { c: C.red, w: 9 }); else reg(47.2, 'strike');
  pop(g, t, 47.2, 180 + wPP, 1000, q => stamp(q, 'NAHI', { size: 46, c: C.red, rot: -.08 }), { sfx: null });
  pop(g, t, 47.84, 62, 1085, q => text(q, 'BEECH MEIN KHARCHA:', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 1 }));
  [['COLLECTION', 48.2, 60], ['TRANSPORT', 48.92, 380], ['PROCESSING', 49.64, 680]].forEach(([s, a, x]) => {
    pop(g, t, a, x, 1160, q => navyTab(q, s, { size: 24, fill: C.red }));
    pop(g, t, a + .12, x + 20, 1252, q => text(q, '− ₹', 0, 0, { size: 56, c: C.red }), { sfx: null });
  });
  hand(g, t, 50.28, 'sab beech mein katta hai', 60, 1335, { size: 46, c: C.brick, d: .45 });
}

// ================= BOARD 7 · before any money: the check-list =================
function b7(g, t) {
  pop(g, t, 51.05, 60, 470, q => text(q, 'KOI BHI PAISA', 0, 0, { size: 78, c: C.ink }));
  pop(g, t, 51.64, 60, 565, q => text(q, 'LAGAANE SE PEHLE:', 0, 0, { size: 78, c: C.ink }));
  pop(g, t, 52.12, 62, 640, q => text(q, 'YEH SALAAH NAHI, HISAAB HAI', 0, 0, { f: MONO, size: 24, c: C.brick, track: 2 }));
  pop(g, t, 52.44, 335, 900, q => {
    paper(q, 560, 300, { seed: 4, tapeW: 120, ruled: true });
    for (const y of [-55, 55]) { q.strokeStyle = C.ink; q.lineWidth = 4; q.strokeRect(-245, y - 26, 40, 40); }
    text(q, 'KHUD HISAAB LAGAO', -185, -40, { size: 38, c: C.ink });
  }, { rot: -.01 });
  g.save(); g.translate(335, 900); g.rotate(-.01);
  tick(g, t, 53.04, -225, -62, 44);
  pop(g, t, 53.72, -185, 70, q => text(q, 'EXPERT SE BAAT KARO', 0, 0, { size: 38, c: C.ink }), { dy: 6 });
  tick(g, t, 54.3, -225, 48, 44);
  g.restore();
  sticker(g, t, 53.72, 'expert', 860, 905, { rot: .03 });
  pop(g, t, 54.3, 800, 1175, q => navyTab(q, 'EXPERT', { size: 22 }), { sfx: null });
}

// ================= BOARD 8 · Karnataka: about 46 lakh litre in 2 years =================
function b8(g, t) {
  pop(g, t, 54.97, 40, 300, q => navyTab(q, 'KARNATAKA · 2024 → 2026', { size: 24 }));
  hand(g, t, 55.6, '2 years mein', 540, 315, { size: 46, c: C.brick, d: .3 });
  sticker(g, t, 55.86, 'jar', 870, 580, { rot: .03 });
  pop(g, t, 56.4, 62, 450, q => text(q, 'LAGBHAG', 0, 0, { f: MONO, size: 30, c: C.ink, track: 3 }));
  counter(g, t, 56.72, .5, 0, 46, 56, 680, { pre: '', size: 230, c: C.navy });
  const w46 = measure(g, '46', HEAD, 230);
  pop(g, t, 57.52, 56 + w46 + 24, 585, q => text(q, 'LAKH', 0, 0, { size: 90, c: C.ink }));
  pop(g, t, 57.9, 56 + w46 + 24, 678, q => text(q, 'LITRE', 0, 0, { size: 90, c: C.ink }));
  // 50 cans, 1 can = 1 lakh litre; 46 fill
  const CW = 70, CH = 78, cx = i => 105 + (i % 10) * 97, cy = i => 880 + Math.floor(i / 10) * 92;
  if (t >= 58.28) {
    const n = Math.floor(46 * eio(kk(t, 58.54, 1.1)));
    g.save(); g.globalAlpha = kk(t, 58.28, .2);
    for (let i = 0; i < 50; i++) { g.save(); g.translate(cx(i), cy(i)); can(g, CW, CH, i < n); g.restore(); }
    g.restore();
  }
  reg(58.28, 'pop'); reg(58.54, 'fill', { d: 1.1 });
  pop(g, t, 58.72, 60, 790, q => text(q, '1 DABBA = 1 LAKH LITRE', 0, 0, { f: MONO, size: 24, c: C.ink, track: 1 }));
  pop(g, t, 59.02, 870, 1345, q => stamp(q, 'COLLECT', { size: 50, c: C.green, rot: -.06 }), { thump: true });
  hand(g, t, 60.12, 'bahut lagta hai na?', 60, 1345, { size: 48, c: C.ink, d: .4 });
}

// ================= BOARD 9 · the turn: LEKIN. most is re-fried; 60 of 100 drops go back to the plate =================
function b9(g, t) {
  pop(g, t, 61.25, 60, 440, q => text(q, 'LEKIN.', 0, 0, { size: 150, c: C.brick }), { thump: true });
  hand(g, t, 62.24, 'yahin se kahani palat-ti hai', 60, 520, { size: 42, c: C.ink, d: .5 });
  pop(g, t, 64.18, 60, 610, q => text(q, 'ZYADATAR USED OIL', 0, 0, { size: 58, c: C.ink }));
  pop(g, t, 65.2, 60, 685, q => text(q, 'BIKTA HI NAHI,', 0, 0, { size: 58, c: C.red }));
  hand(g, t, 66.24, 'baar-baar tala jaata hai…', 60, 762, { size: 44, c: C.ink, d: .5 });
  sticker(g, t, 66.97, 'pakora', 870, 560, { rot: .04 });
  pop(g, t, 67.83, 40, 830, q => navyTab(q, 'INDUSTRY ESTIMATE · ANDAAZA', { size: 22, fill: C.yellow, c: C.ink }));
  pop(g, t, 69.12, 62, 893, q => text(q, 'DESH KA HAR 100 LITRE USED OIL', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 1 }));
  // 100 drops, 1 drop = 1 %; 60 turn red, then fly to the thali
  const DX = i => 82 + (i % 10) * 44, DY = i => 945 + Math.floor(i / 10) * 43, r = 13;
  const TXc = 800, TYc = 1250;
  if (t >= 69.12) {
    const nRed = Math.floor(60 * kk(t, 70.18, .8));
    g.save(); g.globalAlpha = kk(t, 69.12, .25);
    for (let i = 0; i < 100; i++) {
      const fly = i < 60 ? kk(t, 71.0 + i * .012, .5) : 0;
      if (fly > 0) hollowDrop(gT(g, DX(i), DY(i)), r), g.restore();
      if (fly >= 1) continue;
      const e = eio(fly), x = DX(i) + (TXc + (hash(i) - .5) * 160 - DX(i)) * e, y = DY(i) + (TYc + (hash(i + 7) - .5) * 60 - DY(i)) * e - Math.sin(e * Math.PI) * 120;
      g.save(); g.translate(x, y); g.globalAlpha *= 1 - fly * .6; drop(g, r, i < nRed ? C.red : OIL); g.restore();
    }
    g.restore();
  }
  reg(69.12, 'pop'); reg(70.18, 'fill', { d: .8 }); reg(71.0, 'slide', { d: .9 });
  pop(g, t, 69.78, 575, 1050, q => text(q, '60%', 0, 0, { size: 150, c: C.red }), { thump: true });
  pop(g, t, 70.6, 580, 1095, q => text(q, 'WAPAS THAALI MEIN', 0, 0, { f: MONO, size: 24, c: C.ink, track: 2 }));
  print(g, t, 71.0, 'thali', TXc, TYc, { rot: .02 });
}

// ================= BOARD 10 · the rule: TPC rises with each reheat, above 25 % = band =================
function b10(g, t) {
  hand(g, t, 72.23, 'baar-baar garam…', 60, 372, { size: 54, c: C.brick, d: .4 });
  ['1× GARAM', '2× GARAM', '3× GARAM'].forEach((s, i) => pop(g, t, [72.4, 72.66, 72.92][i], 60 + i * 215, 455, q => navyTab(q, s, { size: 22, fill: C.red })));
  sticker(g, t, 73.74, 'flask', 900, 440, { rot: .06 });
  pop(g, t, 74.31, 60, 700, q => text(q, 'TPC', 0, 0, { size: 160, c: C.ink }), { thump: true });
  pop(g, t, 74.97, 64, 748, q => text(q, 'TOTAL POLAR COMPOUNDS', 0, 0, { f: MONO, size: 22, c: C.inkSoft, track: 1 }));
  const wT = measure(g, 'TPC', HEAD, 160);
  hand(g, t, 75.24, '= kharaab compounds', 60 + wT + 30, 690, { size: 44, c: C.brick, d: .5 });
  // the meter 0..40 %
  const MX = 60, MY = 820, MW = 960, MH = 80, u = MW / 40;
  pop(g, t, 72.4, MX + MW / 2, MY + MH / 2, q => {
    shadowed(q, () => { q.fillStyle = '#fbf8f1'; q.fillRect(-MW / 2, -MH / 2, MW, MH); }, { a: .22, blur: 10, y: 4 });
    q.strokeStyle = C.ink; q.lineWidth = 3; q.strokeRect(-MW / 2, -MH / 2, MW, MH);
  }, { sfx: null });
  const steps = [[72.4, 6], [72.66, 11], [72.92, 16], [76.06, 22], [79.86, 31]];
  if (t >= 72.4) {
    let v = 0; for (const [a, val] of steps) if (t >= a) { const prev = v; v = prev + (val - prev) * eo(kk(t, a, .35)); }
    if (t >= 78.96) { g.save(); g.globalAlpha = .22 * kk(t, 78.96, .3); g.fillStyle = C.red; g.fillRect(MX + 25 * u, MY + 2, 15 * u - 2, MH - 4); g.restore(); }
    g.fillStyle = '#e7bd6a'; g.fillRect(MX + 2, MY + 2, Math.min(v, 25) * u - 2, MH - 4);
    if (v > 25) { g.fillStyle = C.red; g.fillRect(MX + 25 * u, MY + 2, (v - 25) * u, MH - 4); }
    g.save(); g.globalAlpha = kk(t, 72.4, .22);
    for (const k of [0, 10, 20, 30, 40]) text(g, k + '%', MX + k * u, MY + MH + 32, { f: MONO, size: 20, c: C.inkSoft, align: k ? (k === 40 ? 'right' : 'center') : 'left' });
    g.restore();
  }
  for (const [a] of steps) reg(a, 'fill', { d: .35 });
  hand(g, t, 76.06, 'badhte jaate hain ↑', 640, 795, { size: 40, c: C.brick, d: .4 });
  pop(g, t, 77.2, 40, 1010, q => navyTab(q, 'FSSAI KA RULE'));
  if (t >= 78.96) { g.fillStyle = C.red; g.fillRect(MX + 25 * u - 3, MY - 20, 6, (MH + 40) * eo(kk(t, 78.96, .25))); }
  reg(78.96, 'pen', { d: .25 });
  pop(g, t, 78.96, 60, 1160, q => text(q, '25% PAAR,', 0, 0, { size: 100, c: C.ink }), { thump: true });
  pop(g, t, 80.34, 60, 1292, q => text(q, 'TOH OIL', 0, 0, { size: 100, c: C.ink }));
  pop(g, t, 81.12, 770, 1240, q => stamp(q, 'BAND!', { size: 84, c: C.red, rot: -.1 }), { thump: true });
  pop(g, t, 81.12, 770, 1345, q => text(q, 'ISTEMAAL NAHI HO SAKTA', 0, 0, { f: MONO, size: 20, c: C.red, align: 'center', track: 1 }), { sfx: null });
}

// ================= BOARD 11 · verdict: bachat? nahi, maal! and our health pays =================
function b11(g, t) {
  hand(g, t, 82.54, 'jise uncle bachat samajhte hain…', 60, 372, { size: 44, c: C.ink, d: .5 });
  pop(g, t, 83.16, 60, 530, q => text(q, 'BACHAT?', 0, 0, { size: 120, c: C.ink }));
  const wB = measure(g, 'BACHAT?', HEAD, 120);
  if (t >= 84.76) strike(g, t, 84.76, 52, 490, 60 + wB + 10, 486, { c: C.red, w: 11 }); else reg(84.76, 'strike');
  pop(g, t, 84.76, 62, 612, q => text(q, 'ASAL MEIN', 0, 0, { f: MONO, size: 30, c: C.ink, track: 3 }));
  const wA = measure(g, 'ASAL MEIN ', MONO, 30, 3);
  pop(g, t, 85.34, 62 + wA, 612, q => text(q, 'BIKNE WAALA', 0, 0, { f: MONO, size: 30, c: C.green, track: 3 }));
  pop(g, t, 85.34, 850, 500, q => priceTag(q, '₹45–60/L', { size: 44, fill: C.green, sub: 'BIKTA HAI' }), { thump: true, rot: -.07 });
  pop(g, t, 86.05, 56, 800, q => text(q, 'MAAL!', 0, 0, { size: 190, c: C.green }), { thump: true });
  const wM = measure(g, 'MAAL!', HEAD, 190);
  if (t >= 86.3) ring(g, t, 86.3, 56 + wM / 2, 738, wM / 2 + 48, 98, { seed: 5, w: 7, c: C.red }); else reg(86.3, 'pen', { d: .4 });
  pop(g, t, 86.88, 62, 945, q => text(q, 'AUR JO BACHAT LAGTI HAI,', 0, 0, { f: MONO, size: 26, c: C.inkSoft, track: 1 }));
  pop(g, t, 88.24, 60, 1045, q => text(q, 'USKI KEEMAT', 0, 0, { size: 72, c: C.ink }));
  const wU = measure(g, 'USKI KEEMAT', HEAD, 72);
  hand(g, t, 88.86, 'shayad', 60 + wU + 24, 1040, { size: 46, c: C.brick, d: .25 });
  pop(g, t, 89.6, 60, 1180, q => text(q, 'HAMARI SEHAT', 0, 0, { size: 92, c: C.red }), { thump: true });
  pop(g, t, 89.6, 920, 1150, q => heart(q, 150), { sfx: null });
  pop(g, t, 90.02, 60, 1290, q => text(q, 'BHARTI HAI.', 0, 0, { size: 72, c: C.ink }));
}

// ================= BOARD 12 · comment CTA =================
function b12(g, t) {
  pop(g, t, 90.88, 540, 760, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-380, -150, 760, 300); }, { a: .32 });
    text(q, 'COMMENT MEIN', -340, -78, { f: MONO, size: 30, c: C.inkSoft, track: 3 });
    text(q, 'ek word likho', 340, -78, { f: HAND, size: 36, c: C.inkSoft, align: 'right' });
  }, { rot: .015 });
  if (t >= 90.98) pin(g, 540, 615);
  pop(g, t, 92.36, 540, 850, q => text(q, '"becho"', 0, 0, { size: 130, c: C.ink, align: 'center' }), { thump: true });
  ring(g, t, 92.62, 540, 805, 270, 90, { seed: 9, w: 7 });
}

// ================= BOARD 13 · the loop back: next time the kadhai looks black =================
function b13(g, t) {
  pop(g, t, 93.13, 40, 300, q => navyTab(q, 'AGLI BAAR'));
  pop(g, t, 93.7, 300, 560, q => kadhaiIcon(q, 360));
  pop(g, t, 94.02, 580, 590, q => text(q, 'KAALI DIKHE,', 0, 0, { size: 64, c: C.ink }));
  hand(g, t, 94.97, 'toh uncle se kehna…', 60, 820, { size: 54, c: C.brick, d: .45 });
  pop(g, t, 96.02, 60, 960, q => text(q, '“YE KAALA TEL', 0, 0, { size: 84, c: C.ink }));
  pop(g, t, 96.7, 60, 1085, q => text(q, 'PHENKO MAT,', 0, 0, { size: 100, c: C.brick }), { thump: true });
  pop(g, t, 97.92, 60, 1225, q => text(q, 'YE BIKTA HAI.”', 0, 0, { size: 100, c: C.green }), { thump: true });
  pop(g, t, 98.34, 880, 1150, q => priceTag(q, '₹ / LITRE', { size: 40, fill: C.green, sub: 'MAAL' }), { rot: -.08 });
}

// the source line changes with the board (set per frame; the kit draws the chrome after the boards)
const BOARDS = [
  { t: 0, label: 'KADHAI KA HISAAB', draw: b1, src: 'SOURCE: KARNATAKA FDA VIA TOI · RANIPET RATES VIA BIOENERGY TIMES · 2026' },
  { t: 3.8, label: '01 · THAALI TAK', draw: b2, wipe: 'up', src: 'ESTIMATE: SAF ASSOCIATION OF INDIA VIA BIOENERGY TIMES · NOV 2026' },
  { t: 12.14, label: '02 · MAAN LO', draw: b3, src: "EXAMPLE · MAAN LO · 300 L = KARNATAKA MINISTER'S EXAMPLE (TOI)" },
  { t: 16.5, label: '03 · KARNATAKA PLAN', draw: b4, wipe: 'up', src: 'PROPOSAL, NOT LAW · KARNATAKA HEALTH MINISTER VIA TOI · NOV 2026' },
  { t: 29.03, label: '04 · KADHAI KA BILL', draw: b5, src: 'EXAMPLE · MAAN LO · RATES: RANIPET, TN · BIOENERGY TIMES · NOV 2026' },
  { t: 42.52, label: '05 · BIODIESEL', draw: b6, wipe: 'up', src: 'RATES: RANIPET, TN · BIOENERGY TIMES / DECCAN CHRONICLE · NOV 2026' },
  { t: 51.05, label: '06 · PEHLE HISAAB', draw: b7, src: 'YEH SALAAH NAHI, HISAAB HAI · NOT INVESTMENT ADVICE' },
  { t: 54.97, label: '07 · 46 LAKH LITRE', draw: b8, wipe: 'up', src: 'SOURCE: KARNATAKA FDA VIA TOI / DECCAN HERALD · JUL 2026 · 45.87 LAKH' },
  { t: 61.25, label: '08 · LEKIN', draw: b9, src: 'ESTIMATE: SAF ASSOCIATION OF INDIA VIA BIOENERGY TIMES · NOV 2026' },
  { t: 72.23, label: '09 · FSSAI KA RULE', draw: b10, wipe: 'up', src: 'SOURCE: FSSAI · RUCO · TPC LIMIT 25% (SINCE 1 JUL 2018)' },
  { t: 82.47, label: '10 · BACHAT YA MAAL', draw: b11, src: 'EXAMPLE · MAAN LO · RATES: RANIPET, TN · NOV 2026' },
  { t: 90.88, label: '11 · COMMENT', draw: b12, wipe: 'up', src: 'EXAMPLE · MAAN LO · RATES: RANIPET, TN · NOV 2026' },
  { t: 93.13, label: '12 · AGLI BAAR', draw: b13, src: 'EXAMPLE · MAAN LO · RATES: RANIPET, TN · NOV 2026' },
];
function srcAt(t) {
  let i = 0; while (i < BOARDS.length - 1 && BOARDS[i + 1].t <= t) i++;
  return (i > 0 && (t - BOARDS[i].t) / .34 < .5 ? BOARDS[i - 1] : BOARDS[i]).src;
}
setup({
  boards: BOARDS.map(b => ({ ...b, draw: (g, t) => { setup({ source: srcAt(t) }); b.draw(g, t); } })),
  tally: {
    rows: [
      { k: 'KAMAAI:', v: [[0, '₹???', C.inkSoft], [37.82, '₹1,350–2,700', C.green]] },
      { k: 'THAALI MEIN:', v: [[0, '??%', C.inkSoft], [69.78, '60%', C.red]] },
    ],
    ring: { t: 86.05, row: 0 },
  },
  source: BOARDS[0].src,
});
