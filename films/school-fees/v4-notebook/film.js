// School fees, variant 4 — "PAPA KI COPY": the sum worked by hand in a school notebook, told through a father and son.
// Same voice, captions and chrome as the original (kit.js); a different storyboard, layout and set of photos.
// Every time below is a word onset from ../../audio/words.json.
import {
  setup, kitInit, ST, C, HEAD, MONO, HAND, bakeSticker, bakePrint, loadImg, pop, sticker, print, drawPrint, text, measure,
  hand, ring, strike, arrow, line, tick, cross, tape, paper, navyTab, stamp, highlight, bubble, kk, eo, reg,
} from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

const CHALK = '#eeeae0', CHALK2 = '#c9c4b8', PENCIL = '#55606e';

export async function init() {
  await kitInit();
  const names = ['kids', 'boy', 'owner', 'papa', 'calc', 'van', 'fan', 'chem', 'tools', 'pencil', 'haveli_photo', 'school_photo', 'teacher_photo', 'plot2_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.kids = bakeSticker(I.kids, 360); ST.owner = bakeSticker(I.owner, 270); ST.papa = bakeSticker(I.papa, 360); ST.boy = bakeSticker(I.boy, 250);
  ST.calc = bakeSticker(I.calc, 150, { edge: 6 }); ST.pencil = bakeSticker(I.pencil, 220, { edge: 5 });
  ST.van = bakeSticker(I.van, 150, { edge: 5 }); ST.fan = bakeSticker(I.fan, 78, { edge: 5 }); ST.chem = bakeSticker(I.chem, 100, { edge: 5 }); ST.tools = bakeSticker(I.tools, 130, { edge: 5 });
  ST.haveli = bakePrint(I.haveli_photo, 300, 210, { border: 10 }); ST.school = bakePrint(I.school_photo, 420, 290);
  ST.teacher = bakePrint(I.teacher_photo, 196, 140, { border: 8 }); ST.plot = bakePrint(I.plot2_photo, 600, 380, { fy: .6 });
}

// ================= 1 · hook (blue): the children, the fee card, the owner dreaming of his house =================
function b1(g, t) {
  pop(g, t, .3, 40, 300, q => navyTab(q, 'SCHOOL KI FEES'));
  sticker(g, t, 1.36, 'kids', 250, 600);
  pop(g, t, 2.0, 770, 500, q => {
    paper(q, 420, 290, { fill: '#fff8e6', ruled: false, seed: 3, tapeW: 110 });
    text(q, 'FEE CARD', -180, -88, { f: MONO, size: 26, c: C.ink, track: 3 });
    text(q, '2026-27', 180, -88, { f: MONO, size: 20, c: C.inkSoft, align: 'right' });
    q.fillStyle = C.ink; q.fillRect(-180, -72, 360, 3);
    text(q, 'SAALANA FEES', -180, -34, { f: MONO, size: 20, c: C.inkSoft, track: 1 });
  }, { rot: .03 });
  g.save(); g.translate(770, 500); g.rotate(.03);
  pop(g, t, 2.62, -180, 42, q => text(q, '₹1,00,000', 0, 0, { size: 62, c: C.green }), { thump: true });
  pop(g, t, 3.2, -180, 92, q => text(q, '/ HAR BACCHA / SAAL', 0, 0, { f: MONO, size: 19, c: C.inkSoft, track: 1 }));
  pop(g, t, 3.62, 140, 96, q => stamp(q, 'PAID', { size: 30, c: C.green, rot: -.16 }), { thump: true });
  g.restore();
  sticker(g, t, 4.68, 'owner', 225, 1120);
  pop(g, t, 5.36, 380, 1300, q => navyTab(q, 'MAALIK', { size: 26 }));
  // his thought bubble: a big house, "ghar?"
  pop(g, t, 6.0, 735, 860, q => { bubble(q, 500, 330, -330, 250, { fill: '#fdfcf8' }); }, { from: .8 });
  pop(g, t, 6.38, 735, 815, q => drawPrint(q, 'haveli', { tapeOn: false }), { rot: -.03 });
  hand(g, t, 6.62, 'ghar?', 735, 990, { size: 56, d: .35, align: 'center' });
}

// ================= 2 · maan lo (charcoal): written in chalk on a slate =================
function b2(g, t) {
  hand(g, t, 7.85, 'Maan lo...', 60, 360, { size: 76, c: CHALK, d: .4 });
  hand(g, t, 8.66, 'Tier-2 shehar', 60, 480, { size: 58, c: CHALK2, d: .45 });
  print(g, t, 9.36, 'school', 790, 470, { rot: .035 });
  hand(g, t, 9.9, '₹20 crore', 50, 760, { size: 150, c: CHALK, d: .55, rot: -.02 });
  line(g, t, 10.74, [[60, 795], [330, 788], [600, 798]], { d: .3, c: C.yellow, w: 8 });
  hand(g, t, 11.0, 'lagaaye', 725, 760, { size: 44, c: CHALK2, d: .3 });
  pop(g, t, 13.3, 905, 680, q => stamp(q, 'CBSE', { size: 46, c: '#5fd08f', rot: -.12 }), { thump: true });
  tick(g, t, 14.28, 990, 330, 44, { c: '#5fd08f' });
  // 1,500 seats as chalk tally marks: 30 groups of five, one group = 50 seats
  hand(g, t, 11.52, '1,500 seats', 60, 930, { size: 80, c: C.yellow, d: .4 });
  text(g, t >= 11.9 ? '|||| = 50 SEATS' : '', 1020, 925, { f: MONO, size: 22, c: CHALK2, align: 'right', track: 2, alpha: kk(t, 11.9, .2) });
  const ta = 11.6, tb = 12.9; reg(ta, 'fill', { d: tb - ta });
  const n = Math.floor(kk(t, ta, tb - ta) * 30 + 1e-6);
  for (let i = 0; i < 30; i++) {
    const u = kk(t, ta + i * (tb - ta) / 30, .1); if (u <= 0) continue;
    const x = 70 + (i % 10) * 96, y = 990 + Math.floor(i / 10) * 100, c = CHALK;
    g.save(); g.globalAlpha *= .9; g.strokeStyle = c; g.lineWidth = 5; g.lineCap = 'round';
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 15 + 2, y + 4); g.lineTo(x + k * 15, y + 66); g.stroke(); }
    if (u > .6) { g.beginPath(); g.moveTo(x - 8, y + 54); g.lineTo(x + 58, y + 14); g.stroke(); }
    g.restore();
  }
  if (n >= 30) hand(g, t, 13.0, '= 1,500 seats', 1020, 1335, { align: 'right', size: 46, c: C.yellow, d: .3 });
}

// ================= 3 · the copy (cream): the long subtraction, line by line =================
const X = 600;     // right edge of the number column
const ROWS = [     // y, onset, value, colour, the pencil note on its right (onset)
  { y: 560, a: 17.08, v: '1,00,000', c: C.ink, note: ['fees'], na: 17.66 },
  { y: 670, a: 20.72, v: '− 55,000', c: C.red, note: ['teachers +', 'staff'], na: 18.88 },
  { y: 790, a: 23.0, v: '45,000', c: C.green, note: ['haath mein'], na: 22.48, line: 21.6 },
  { y: 900, a: 27.74, v: '− 25,000', c: C.red, note: ['bus, bijli,', 'labs, repair'], na: 24.76 },
  { y: 1020, a: 30.04, v: '20,000', c: C.green, note: ['haath mein'], na: 29.56, line: 28.9 },
  { y: 1130, a: 33.46, v: '− 12,000', c: C.red, note: ['building', 'loan EMI'], na: 31.92 },
];
function b3(g, t) {
  pop(g, t, 15.95, 550, 830, q => paper(q, 900, 1060, { seed: 5, tapeW: 170, margin: true, fill: '#fbf8f0' }), { rot: -.006 });
  hand(g, t, 16.2, 'Ek bacche ka hisaab', 210, 430, { size: 52, c: C.navy, d: .5, rot: -.01 });
  line(g, t, 16.74, [[210, 452], [520, 448], [700, 454]], { d: .25, c: C.navy, w: 4 });
  sticker(g, t, 16.6 + .0, 'calc', 905, 445, { rot: .08 });
  sticker(g, t, 18.2, 'pencil', 905, 1300, { rot: -.08 });
  for (const r of ROWS) {
    if (r.line) line(g, t, r.line, [[250, r.y - 92], [X + 10, r.y - 96]], { d: .2, c: C.ink, w: 4 });
    hand(g, t, r.a, r.v, X, r.y, { size: 82, c: r.c, d: .4, align: 'right', rot: 0 });
    r.note.forEach((s, k) => hand(g, t, r.na + k * .3, s, 640, r.y - 30 + k * 36, { size: 30, c: PENCIL, d: .3, rot: 0 }));
  }
  // what each line pays for, pasted beside it
  print(g, t, 19.24, 'teacher', 895, 650, { rot: .04, tapeOn: false });
  sticker(g, t, 25.02, 'van', 850, 820);
  sticker(g, t, 25.7, 'fan', 965, 815, { from: .7 });
  sticker(g, t, 26.36, 'chem', 840, 940, { from: .7 });
  sticker(g, t, 26.98, 'tools', 955, 950, { from: .7, rot: -.05 });
  pop(g, t, 32.26, 898, 1100, q => {
    paper(q, 230, 140, { fill: '#e3ecf3', ruled: false, seed: 9, tapeW: 70 });
    text(q, 'BANK PASSBOOK', -98, -28, { f: MONO, size: 17, c: C.navy, track: 1 });
    text(q, 'LOAN EMI', -98, 8, { f: MONO, size: 19, c: C.ink });
    text(q, '−₹12,000', -98, 44, { f: MONO, size: 22, c: C.brick });
  }, { rot: .04 });
  // the answer: 8,000, boxed in red
  line(g, t, 34.6, [[250, 1150], [X + 10, 1146]], { d: .2, c: C.ink, w: 4 });
  hand(g, t, 35.22, 'haath mein', 640, 1222, { size: 30, c: PENCIL, d: .3, rot: 0 });
  highlight(g, 300, 1182, 310, 104, kk(t, 36.6, .22)); reg(36.6, 'pen', { d: .22 });
  hand(g, t, 36.22, '8,000', X, 1270, { size: 110, c: C.red, d: .35, align: 'right', rot: 0 });
  line(g, t, 36.9, [[284, 1168], [624, 1164], [626, 1296], [282, 1300], [286, 1166]], { d: .45, c: C.red, w: 6 });
  hand(g, t, 35.72, 'sirf!', 250, 1250, { size: 44, c: C.red, d: .3, align: 'right', rot: -.06 });
}

// ================= 4 · Papa's question (mint): father and son =================
function b4(g, t) {
  sticker(g, t, 37.6, 'papa', 255, 770);
  pop(g, t, 37.98, 255, 1120, q => text(q, 'PAPA', 0, 0, { size: 44, align: 'center' }));
  sticker(g, t, 38.42, 'boy', 860, 940);
  pop(g, t, 38.68, 730, 430, q => bubble(q, 540, 270, -330, 200), { from: .8 });
  hand(g, t, 39.38, 'Matlab', 500, 380, { size: 56, c: C.ink, d: .3, rot: 0 });
  hand(g, t, 39.68, '₹8,000', 700, 380, { size: 64, c: C.brick, d: .45, rot: 0 });
  hand(g, t, 40.72, 'hi bache?', 500, 480, { size: 60, c: C.ink, d: .35, rot: 0 });
  pop(g, t, 41.3, 590, 700, q => bubble(q, 240, 110, 150, 120), { from: .8 });
  hand(g, t, 41.54, 'Haan...', 590, 718, { size: 46, c: C.ink, d: .3, align: 'center', rot: 0 });
  pop(g, t, 42.18, 540, 1300, q => text(q, 'ULTA HAI.', 0, 0, { size: 140, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 42.62, [[170, 1330], [540, 1322], [910, 1332]], { d: .25, c: C.ink, w: 7 });
}

// ================= 5 · the law (greyblue): the rule book, then five years of filling seats =================
function b5(g, t) {
  pop(g, t, 43.2, 540, 600, q => {
    paper(q, 840, 540, { fill: '#f7f3e6', ruled: false, seed: 7, tapeW: 150 });
    text(q, 'SCHOOL KE NIYAM', -380, -190, { size: 40, c: C.ink });
    text(q, 'KANOON KE HISAAB SE', 380, -190, { f: MONO, size: 18, c: C.inkSoft, align: 'right', track: 2 });
    q.fillStyle = C.ink; q.fillRect(-380, -172, 760, 3);
    text(q, '§ 1', -380, -100, { f: MONO, size: 24, c: C.inkSoft }); text(q, '§ 2', -380, 30, { f: MONO, size: 24, c: C.inkSoft });
  }, { rot: -.012 });
  g.save(); g.translate(540, 600); g.rotate(-.012);
  highlight(g, -318, -142, 600, 60, kk(t, 45.04, .4)); reg(45.04, 'pen', { d: .4 });
  pop(g, t, 44.56, -310, -98, q => text(q, 'School = NON-PROFIT TRUST', 0, 0, { size: 40, c: C.ink }), { dy: 6 });
  pop(g, t, 46.86, -310, 32, q => text(q, 'Profit → maalik ki jeb', 0, 0, { size: 40, c: C.ink }), { dy: 6 });
  cross(g, t, 47.62, 320, 18, 34);
  hand(g, t, 47.92, 'seedha nahi nikaal sakte', -310, 110, { size: 38, c: C.red, d: .45, rot: 0 });
  pop(g, t, 45.7, 255, 205, q => stamp(q, 'NON-PROFIT', { size: 38, c: C.green, rot: -.08 }), { thump: true });
  g.restore();
  // enrolment
  pop(g, t, 49.32, 60, 1010, q => text(q, '800', 0, 0, { size: 78, c: C.navy }));
  pop(g, t, 50.16, 60 + measure(g, '800', HEAD, 78) + 14, 1010, q => text(q, '– 1,000 BACCHE', 0, 0, { size: 78, c: C.navy }));
  pop(g, t, 51.16, 62, 1058, q => text(q, 'JUTAANE MEIN', 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 3 }));
  [200, 400, 600, 800, 1000].forEach((v, i) => {
    const a = 50.56 + i * .34, x = 140 + i * 200, y = 1200;
    reg(a, 'bar', { i });
    pop(g, t, a, x, y, q => {
      shadowed2(q, () => { q.fillStyle = i === 4 ? C.yellow : '#fff3c4'; q.fillRect(-85, -85, 170, 170); });
      tape(q, 0, -84, 70, (i - 2) * .05, 20 + i);
      text(q, `SAAL ${i + 1}`, 0, -40, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 1 });
      text(q, v.toLocaleString('en-IN'), 0, 30, { size: 46, c: i === 4 ? C.brick : C.ink, align: 'center' });
      const fill = v / 1500; q.fillStyle = 'rgba(30,30,30,.12)'; q.fillRect(-65, 52, 130, 14); q.fillStyle = i === 4 ? C.red : C.mustard; q.fillRect(-65, 52, 130 * fill, 14);
    }, { rot: (i % 2 ? .03 : -.03), sfx: null });
  });
  ring(g, t, 52.24, 940, 1200, 120, 118, { seed: 8, w: 6 });
  hand(g, t, 52.3, '~5 saal!', 790, 1352, { size: 56, c: C.red, d: .35, align: 'right' });
}
function shadowed2(q, fn) { q.save(); q.shadowColor = 'rgba(20,14,8,.28)'; q.shadowBlur = 14; q.shadowOffsetY = 6; fn(); q.restore(); }

// ================= 6 · the answer (yellow): back in the copy =================
function b6(g, t) {
  pop(g, t, 53.6, 540, 820, q => paper(q, 900, 960, { seed: 11, tapeW: 170, margin: true, fill: '#fbf8f0' }), { rot: .006 });
  hand(g, t, 53.8, 'Answer:', 210, 440, { size: 62, c: C.navy, d: .35, rot: 0 });
  hand(g, t, 54.04, 'asli wealth', 470, 440, { size: 46, c: PENCIL, d: .35, rot: 0 });
  hand(g, t, 54.34, '₹1,00,000 fees', 210, 550, { size: 56, c: C.ink, d: .4, rot: 0 });
  strike(g, t, 55.02, 200, 532, 590, 538, { c: C.red, w: 8 });
  hand(g, t, 55.1, 'nahi!', 620, 552, { size: 52, c: C.red, d: .3, rot: -.04 });
  print(g, t, 55.6, 'plot', 560, 820, { rot: -.02 });
  pop(g, t, 56.14, 310, 1040, q => navyTab(q, 'CAMPUS KI ZAMEEN', { size: 24 }), { rot: -.02 });
  pop(g, t, 56.78, 205, 1180, q => text(q, 'ZAMEEN KI KEEMAT', 0, 0, { size: 62, c: C.green }), { thump: true });
  line(g, t, 57.2, [[205, 1204], [500, 1199], [790, 1206]], { d: .2, c: C.green, w: 6 });
  line(g, t, 57.4, [[215, 1222], [500, 1218], [780, 1225]], { d: .2, c: C.green, w: 5 });
  arrow(g, t, 57.14, 830, 1210, 960, 1070, { c: C.green, w: 9, bend: .15, d: .35 });
}

setup({ bg: null,
  boards: [
    { t: 0, bg: 'blue', label: 'PAPA KI COPY', dark: false, draw: b1 },
    { t: 7.62, bg: 'charcoal', label: '01 · MAAN LO', dark: true, draw: b2, wipe: 'up' },
    { t: 15.72, bg: 'cream', label: '02 · HISAAB', dark: false, draw: b3 },
    { t: 37.3, bg: 'mint', label: '03 · PAPA KA SAWAAL', dark: false, draw: b4, wipe: 'up' },
    { t: 42.95, bg: 'greyblue', label: '04 · KANOON', dark: false, draw: b5 },
    { t: 53.45, bg: 'yellow', label: '05 · JAWAB', dark: false, draw: b6, wipe: 'up' },
  ],
});
