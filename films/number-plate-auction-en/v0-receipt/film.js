// Number plate auction (English), version 0 "RECEIPT": made from number-plate-auction/v0-receipt with the same pictures
// and layout; all on-screen text in simple English. The working is shown like an RTO e-auction slip, line by line
// (reserve price -> live bids -> the winning bid -> x108), then the whole auction's total, Bihar's and Ernakulam's
// figures, a "who gets the bid money?" slip (agent struck, transport dept -> government treasury ticked), a
// cancelled-bid slip, the STATUS TAX stamp and the loop back to the plate on the road.
// The number plate is drawn in code (never a photo of a real plate); money is code-drawn coins.
// Arjun male voice (English, 96.3 s, 2026-12-14): every time below is a word onset from ../audio/words.json
// (whisper timestamps aligned to the script words). The voice rounds ₹53.88 lakh to "fifty-four lakh" once and says
// "thirty-three crore" for Ernakulam's ₹33.15 crore; the boards show the exact figures.
// Every board sits on the kit's single grid background (CFG.bg = 'grid'), so boards carry no bg / dark.
import { setup, kitInit, ST, bakeSticker, bakePrint, loadImg, canvas, C, HEAD, MONO, HAND, clamp, eo, kk, reg,
  pop, sticker, print, text, measure, counter, hand, line, ring, strike, tick, cross, arrow,
  paper, priceTag, navyTab, stamp, pin, shadowed, highlight, bubble } from './kit.js';
export { renderFilm, audit, buildEvents, DUR } from './kit.js';

export async function init() {
  await kitInit();
  // every picture is a real photo (see CREDITS.txt): cut-outs from the library, prints for places
  const names = ['suv2', 'uncle', 'gavel', 'bidder', 'calc', 'patna_photo', 'kochi_photo', 'rto_photo', 'sarkar_photo', 'road_photo'];
  const I = Object.fromEntries(await Promise.all(names.map(async n => [n, await loadImg(`img/${n}.png`)])));
  ST.suv = bakeSticker(I.suv2, 720);
  ST.uncle = bakeSticker(I.uncle, 330);
  ST.gavel = bakeSticker(I.gavel, 230, { edge: 6 });
  ST.bidder = bakeSticker(I.bidder, 380);
  ST.calc = bakeSticker(I.calc, 170, { edge: 6 });
  ST.patna = bakePrint(I.patna_photo, 440, 330, { fy: .55 });
  ST.kochi = bakePrint(I.kochi_photo, 660, 380, { fy: .55 });
  ST.rto = bakePrint(I.rto_photo, 360, 230, { fx: .55, fy: .55 });
  ST.sarkar = bakePrint(I.sarkar_photo, 400, 260, { fx: .5, fy: .45 });
  ST.road = bakePrint(I.road_photo, 840, 480, { fx: .5, fy: .6 });
  // a code-drawn gold coin (money is never a photo)
  const r = 30, [cc, q] = canvas(r * 2 + 8, r * 2 + 8); q.translate(r + 4, r + 4);
  q.fillStyle = '#9c6f12'; q.beginPath(); q.arc(0, 2, r, 0, 6.283); q.fill();
  q.fillStyle = '#e2b443'; q.beginPath(); q.arc(0, 0, r, 0, 6.283); q.fill();
  q.strokeStyle = '#b98a22'; q.lineWidth = 3; q.beginPath(); q.arc(0, 0, r * .78, 0, 6.283); q.stroke();
  q.font = `${r * 1.05}px ${HEAD}`; q.fillStyle = '#9c6f12'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('₹', 0, 2);
  ST.coin = { c: cc, w: r * 2 + 8, h: r * 2 + 8 };
}

// ---------- pieces drawn in code ----------
// an Indian high-security style number plate (white, black border, blue IND strip), centred at the origin
function plate(q, s, w = 560) {
  const h = w * .23, b = w * .016;
  shadowed(q, () => { q.fillStyle = '#fdfdf9'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, h * .14); q.fill(); }, { a: .34, blur: 14, y: 6 });
  q.strokeStyle = '#141414'; q.lineWidth = b; q.beginPath(); q.roundRect(-w / 2 + b * 1.4, -h / 2 + b * 1.4, w - b * 2.8, h - b * 2.8, h * .1); q.stroke();
  const sx = -w / 2 + b * 2.6, sw = w * .075;
  q.fillStyle = '#1f4fa6'; q.fillRect(sx, -h / 2 + b * 2.6, sw, h - b * 5.2);
  q.fillStyle = 'rgba(190,210,240,.9)'; q.beginPath(); q.arc(sx + sw / 2, -h * .17, sw * .26, 0, 6.283); q.fill();
  q.save(); q.font = `${w * .028}px ${MONO}`; q.fillStyle = '#fff'; q.textAlign = 'center'; q.fillText('IND', sx + sw / 2, h * .26); q.restore();
  const room = w - sw - b * 9, size = Math.min(h * .62, room / measure(q, s, HEAD, 100) * 100);
  q.save(); q.font = `${size}px ${HEAD}`; q.fillStyle = '#141414'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(s, sx + sw + room / 2 + b * 2, h * .04); q.restore();
}
const PL = 'CH01 DD 0001';
function coin(q, s = 1) { const K = ST.coin; q.save(); q.scale(s, s); q.drawImage(K.c, -K.w / 2, -K.h / 2); q.restore(); }
function coinAt(g, x, y, s = 1) { g.save(); g.translate(x, y); coin(g, s); g.restore(); }
function coinStack(q, n = 4, s = 1.25) { for (let i = 0; i < n; i++) { q.save(); q.translate(0, 28 - i * 14 * s / 1.25); coin(q, s); q.restore(); } }
// a coin that arcs from (x0,y0) to (x1,y1) over d seconds starting at a, then stays (or vanishes)
function coinFly(g, t, a, d, x0, y0, x1, y1, s = 1, vanish = false) {
  reg(a, 'coin', { i: Math.round(a * 10) });
  if (t < a) return; const u = eo(kk(t, a, d)), f = vanish ? 1 - kk(t, a + d, .25) : 1;
  if (f <= 0) return; g.save(); g.globalAlpha *= f;
  coinAt(g, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 70, s * (1 - .4 * (1 - f))); g.restore();
}
// a white card with a word (the AGENT card)
function card(q, s, w, h, { size = 44, c = C.ink, sub = '' } = {}) {
  shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-w / 2, -h / 2, w, h); }, { a: .35 });
  text(q, s, 0, sub ? -2 : size * .36, { size, c, align: 'center' });
  if (sub) text(q, sub, 0, 34, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 });
}
// two bars (start vs final bid, car vs plate ...): rows [[a, label, fraction, value text, colour]]
function bars(g, t, rows, y0, { x0 = 250, bw = 760, gap = 76, i0 = 0 } = {}) {
  rows.forEach(([a, k, f, s, col], i) => {
    const y = y0 + i * gap, u = eo(kk(t, a, .45)); reg(a, 'bar', { i: i0 + i });
    if (t < a) return;
    text(g, k, 60, y + 12, { f: MONO, size: 28, c: C.ink, track: 2, alpha: clamp(u * 3) });
    g.fillStyle = col; g.fillRect(x0, y - 22, Math.max(6, bw * f * u), 46);
    if (u > .9) { if (f < .25) text(g, s, x0 + Math.max(6, bw * f) + 16, y + 12, { size: 30, c: C.ink }); else text(g, s, x0 + bw * f - 14, y + 12, { size: 30, c: C.white, align: 'right' }); }
  });
}

// ================= BOARD 1 · hook: the plate costs more than the car =================
function b1(g, t) {
  sticker(g, t, .1, 'suv', 450, 520);
  pop(g, t, 0.15, 540, 820, q => plate(q, PL, 600), { rot: -.02 });
  pop(g, t, 0.42, 540, 938, q => text(q, 'JUST THE NUMBER PLATE', 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 2.52, 560, 1045, q => priceTag(q, '₹53.88 LAKH', { size: 72, fill: C.red }), { thump: true, rot: -.03 });
  pop(g, t, 4.02, 540, 1145, q => text(q, 'E-AUCTION · MARCH 2026', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 5.06, 40, 300, q => navyTab(q, 'CHANDIGARH'));
  ring(g, t, 5.58, 722, 820, 100, 60, { seed: 3, w: 6 });
  pop(g, t, 7.22, 40, 356, q => text(q, "SERIES CH01-DD · NO. '0001'", 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
  pop(g, t, 8.96, 700, 318, q => priceTag(q, '₹50 LAKH', { size: 40, fill: C.navy, sub: 'SUV · ABOUT' }), { rot: .03 });
  arrow(g, t, 9.34, 690, 372, 640, 420, { c: C.navy, w: 4, bend: .3, d: .25 });
  // the two prices as bars: plate vs car
  bars(g, t, [[10.28, 'PLATE', 1, '₹53.88 L', C.red], [11.48, 'CAR', 50 / 53.88, '₹50 L', C.navy]], 1232);
  hand(g, t, 10.84, 'costlier!', 800, 1185, { size: 44, d: .3 });
}

// ================= BOARD 2 · the uncle's belief (imagined) =================
function b2(g, t) {
  pop(g, t, 12.6, 40, 300, q => navyTab(q, 'IMAGINE'));
  hand(g, t, 12.92, 'the uncle next door', 230, 312, { size: 40, c: C.ink, d: .5 });
  sticker(g, t, 13.12, 'uncle', 230, 690);
  pop(g, t, 13.56, 720, 560, q => bubble(q, 560, 300, -330, 120), { rot: -.02 });
  g.save(); g.translate(720, 560); g.rotate(-.02);
  hand(g, t, 14.24, '"Rich people', -240, -50, { size: 54, c: C.ink, d: .4, rot: 0 });
  hand(g, t, 14.78, 'wasting money…', -240, 30, { size: 54, c: C.red, d: .45, rot: 0 });
  hand(g, t, 15.82, 'some agent made a killing"', -240, 105, { size: 34, c: C.ink, d: .6, rot: 0 });
  g.restore();
  // the "agent" he imagines, coins flying into his pocket
  pop(g, t, 16.02, 800, 940, q => card(q, 'AGENT', 300, 130, { size: 52, sub: 'MADE A KILLING?' }), { rot: .03 });
  coinFly(g, t, 16.26, .45, 420, 1040, 720, 1035);
  coinFly(g, t, 16.46, .45, 420, 1040, 790, 1050);
  coinFly(g, t, 16.66, .45, 420, 1040, 860, 1036);
  pop(g, t, 16.6, 60, 1200, q => text(q, "THE UNCLE'S IDEA", 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 3 }));
}

// ================= BOARD 3 · the question: whose pocket? =================
function b3(g, t) {
  pop(g, t, 17.8, 40, 300, q => navyTab(q, 'STAY TILL THE END', { fill: C.yellow, c: C.ink }));
  pop(g, t, 20.12, 540, 520, q => priceTag(q, '₹53.88 LAKH', { size: 84, fill: C.red, sub: "'0001' WINNING BID" }), { thump: true, rot: -.02 });
  pop(g, t, 20.6, 540, 760, q => { q.save(); q.translate(-120, 0); coinStack(q, 5); q.restore(); coinStack(q, 7); q.save(); q.translate(120, 0); coinStack(q, 4); q.restore(); });
  pop(g, t, 20.8, 540, 900, q => text(q, 'REALLY WENT INTO…', 0, 0, { f: MONO, size: 28, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 19.24, 540, 1060, q => text(q, 'WHOSE', 0, 0, { size: 120, c: C.ink, align: 'center' }), { dy: 10 });
  pop(g, t, 19.5, 540, 1200, q => text(q, 'POCKET?', 0, 0, { size: 120, c: C.brick, align: 'center' }), { thump: true });
  hand(g, t, 21.52, '?', 940, 1100, { size: 130, c: C.brick, d: .2 });
}

// ================= BOARD 4 · how the auction works: reserve price, then the slip =================
const SX0 = 120, SX1 = 960;   // the slip's text columns
function b4(g, t) {
  pop(g, t, 22.33, 40, 300, q => navyTab(q, 'HOW DOES THE AUCTION WORK?'));
  sticker(g, t, 23.38, 'gavel', 905, 455, { thump: true });
  // "every fancy number": three plates
  pop(g, t, 24.25, 170, 430, q => plate(q, '0786', 230), { rot: -.03 });
  pop(g, t, 24.48, 420, 450, q => plate(q, '9999', 230), { rot: .02 });
  pop(g, t, 24.78, 670, 430, q => plate(q, '0001', 230), { rot: -.01 });
  pop(g, t, 25.42, 60, 615, q => text(q, 'RESERVE PRICE', 0, 0, { size: 70, c: C.ink }));
  pop(g, t, 26.37, 60, 672, q => text(q, '= WHERE BIDDING STARTS', 0, 0, { f: MONO, size: 30, c: C.inkSoft, track: 2 }));
  if (t >= 26.84) highlight(g, 52, 646, measure(g, '= WHERE BIDDING STARTS', MONO, 30, 2) + 16, 38, kk(t, 26.84, .3));
  if (t >= 26.84) text(g, '= WHERE BIDDING STARTS', 60, 672, { f: MONO, size: 30, c: C.ink, track: 2 });
  // the e-auction slip for '0001'
  pop(g, t, 27.77, 540, 985, q => {
    paper(q, 920, 500, { seed: 5, tapeW: 150, ruled: false });
    text(q, 'E-AUCTION SLIP', -420, -175, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, 'RLA CHANDIGARH', 420, -175, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-420, -157, 840, 3);
    q.save(); q.translate(-240, -85); plate(q, PL, 340); q.restore();
    text(q, 'FANCY NO. 0001', 420, -95, { f: MONO, size: 22, c: C.ink, align: 'right', track: 1 });
    text(q, 'PRIVATE VEHICLE', 420, -63, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 1 });
    q.strokeStyle = 'rgba(40,40,40,.35)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    q.beginPath(); q.moveTo(-420, -22); q.lineTo(420, -22); q.stroke(); q.setLineDash([]);
  }, { rot: -.006 });
  pop(g, t, 27.84, SX0, 1060, q => text(q, 'RESERVE PRICE', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 28.24, SX0, 1098, q => text(q, '(BIDDING STARTS HERE)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  hand(g, t, 29.12, 'just', 560, 1078, { size: 50, d: .25 });
  pop(g, t, 29.26, SX1, 1082, q => text(q, '₹50,000', 0, 0, { size: 70, c: C.ink, align: 'right' }), { thump: true });
  pop(g, t, 29.9, SX0, 1180, q => text(q, 'OFFICIAL RATE · CHD TRANSPORT DEPT', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 5 · online bidding: the bids climb, then stop =================
const BIDS = [[31.36, '₹50,000'], [31.98, '₹1,20,000'], [32.16, '₹4,50,000'], [32.46, '₹11,00,000'], [32.74, '₹22,50,000'], [33.32, '₹38,00,000'], [33.48, '₹50,10,000']];
function b5(g, t) {
  pop(g, t, 30.6, 40, 300, q => navyTab(q, 'ONLINE BIDDING'));
  sticker(g, t, 30.9, 'bidder', 245, 790);
  // the bid board (a phone screen-like card)
  pop(g, t, 31.12, 775, 770, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.beginPath(); q.roundRect(-250, -350, 500, 700, 26); q.fill(); }, { a: .32 });
    q.fillStyle = C.navy; q.beginPath(); q.roundRect(-250, -350, 500, 80, [26, 26, 0, 0]); q.fill();
    text(q, "LIVE BIDS · '0001'", 0, -298, { f: MONO, size: 26, c: '#fff', align: 'center', track: 2 });
  }, { rot: .01 });
  arrow(g, t, 31.12, 330, 760, 510, 700, { c: C.navy, w: 4, bend: -.25, d: .25, dash: true });
  BIDS.forEach(([a, s], i) => {
    const y = 560 + i * 57, top = i === BIDS.length - 1 && t < 33.98;
    pop(g, t, a, 560, y, q => {
      text(q, `BIDDER ${i + 1}`, 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 });
      text(q, s, 430, 0, { size: 38, c: top ? C.ink : C.inkSoft, align: 'right' });
    }, { dy: 8, sfx: 'tick' });
  });
  // the bid stops: the winning bid counts up from the last one
  if (t >= 34.76) { g.fillStyle = 'rgba(218,81,72,.12)'; g.fillRect(540, 938, 470, 140); }
  pop(g, t, 34.76, 560, 978, q => text(q, 'BID STOPPED', 0, 0, { f: MONO, size: 26, c: C.red, track: 2 }));
  counter(g, t, 35.42, 1.3, 5010000, 5388000, 990, 1050, { size: 50, c: C.red, align: 'right', step: 1000 });
  ring(g, t, 36.68, 850, 1034, 160, 46, { seed: 7, w: 5 });
  pop(g, t, 36.82, 775, 1215, q => stamp(q, 'SOLD · ₹53.88 LAKH', { size: 46, c: C.red, rot: -.04 }), { thump: true });
  pop(g, t, 34.1, 60, 1340, q => text(q, 'IN-BETWEEN BIDS: EXAMPLE ONLY', 0, 0, { f: MONO, size: 18, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 6 · how many times the start? =================
function b6(g, t) {
  pop(g, t, 37.54, 40, 300, q => navyTab(q, 'VS THE STARTING PRICE'));
  sticker(g, t, 37.54, 'calc', 900, 520, { rot: .08 });
  pop(g, t, 37.54, 80, 520, q => { text(q, '₹53,88,000', 0, 0, { size: 76, c: C.red }); text(q, 'WINNING BID', 0, 40, { f: MONO, size: 22, c: C.inkSoft, track: 2 }); }, { dy: 8 });
  pop(g, t, 37.72, 80, 660, q => { text(q, '÷ ₹50,000', 0, 0, { size: 76, c: C.ink }); text(q, 'STARTING PRICE', 0, 40, { f: MONO, size: 22, c: C.inkSoft, track: 2 }); }, { dy: 8 });
  if (t >= 37.92) { g.fillStyle = C.ink; g.fillRect(80, 725, 620, 5); }
  pop(g, t, 37.92, 80, 790, q => text(q, '= ABOUT', 0, 0, { f: MONO, size: 28, c: C.inkSoft, track: 2 }));
  pop(g, t, 37.88, 540, 1010, q => text(q, '×108', 0, 0, { size: 230, c: C.red, align: 'center' }), { thump: true });
  hand(g, t, 38.96, 'times!', 830, 1060, { size: 56, d: .3 });
  // the 108x as two bars: the start is a sliver next to the final bid
  bars(g, t, [[39.54, 'START', 50000 / 5388000, '₹50,000', C.navy], [39.82, 'BID', 1, '₹53.88 L', C.red]], 1200, { i0: 2 });
}

// ================= BOARD 7 · not the only plate: the auction's total =================
function b7(g, t) {
  pop(g, t, 40.53, 40, 300, q => navyTab(q, 'NOT THE ONLY PLATE'));
  // other numbers from the same auction (symbolic: one plate = one number sold)
  const N = ['0001', '0002', '0005', '0007', '0009', '0010', '0011', '0099', '0100', '0123', '0777', '0786', '0999', '1000', '1111', '1234', '2222', '3333', '4444', '5555', '7777', '8888', '9000', '9999'];
  const ta = 41.06, tb = 42.38, n = Math.round(clamp((t - ta) / (tb - ta)) * N.length); if (t >= ta - .05) reg(ta, 'fill', { d: tb - ta });
  for (let i = 0; i < Math.min(n, N.length); i++) {
    const cx = 160 + (i % 4) * 250, cy = 410 + Math.floor(i / 4) * 78;
    g.save(); g.translate(cx, cy); g.rotate((i % 3 - 1) * .015); plate(g, N[i], 210); g.restore();
  }
  if (t >= ta) ring(g, t, 41.18, 160, 410, 122, 44, { seed: 5, w: 5 });
  pop(g, t, 42.01, 60, 905, q => text(q, 'FROM THAT ONE AUCTION', 0, 0, { f: MONO, size: 30, c: C.ink, track: 2 }));
  pop(g, t, 42.94, 1020, 960, q => text(q, 'CHANDIGARH · MAR 2026', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 }));
  pop(g, t, 43.54, 60, 1090, q => text(q, '₹4.48 CRORE', 0, 0, { size: 120, c: C.green }), { thump: true });
  pop(g, t, 45, 60, 975, q => text(q, 'IN TOTAL', 0, 0, { f: MONO, size: 28, c: C.inkSoft, track: 3 }));
  // 0001's share of the total as a bar
  const u = eo(kk(t, 44.52, .5)); reg(44.52, 'bar', { i: 9 });
  if (t >= 44.52) {
    g.fillStyle = C.green; g.fillRect(60, 1160, 960 * u, 50);
    g.fillStyle = C.red; g.fillRect(60, 1160, 960 * .12 * clamp(u * 3), 50);
    if (u > .9) text(g, '₹4.48 CR', 1000, 1196, { size: 30, c: C.white, align: 'right' });
  }
  pop(g, t, 45.14, 60, 1270, q => text(q, "'0001' ALONE: ~12% OF IT", 0, 0, { f: MONO, size: 26, c: C.red, track: 1 }));
}

// ================= BOARD 8 · not one city: Bihar =================
function b8(g, t) {
  hand(g, t, 45.75, 'Wait!', 60, 380, { size: 66, c: C.brick, d: .25 });
  pop(g, t, 46.4, 280, 372, q => text(q, "THIS CRAZE ISN'T JUST ONE CITY", 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  print(g, t, 48.1, 'patna', 295, 680, { rot: -.025 });
  pop(g, t, 48.7, 95, 880, q => navyTab(q, 'BIHAR'));
  pop(g, t, 48.88, 1010, 560, q => text(q, 'IN 5 YEARS', 0, 0, { f: MONO, size: 28, c: C.inkSoft, align: 'right', track: 2 }));
  counter(g, t, 50.12, .7, 0, 37000, 1010, 670, { pre: '', suf: '+', size: 96, c: C.ink, align: 'right', step: 100 });
  pop(g, t, 51.38, 1010, 722, q => text(q, 'FANCY NUMBERS SOLD', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'right', track: 2 }));
  pop(g, t, 53.18, 60, 1080, q => text(q, '₹50 CRORE+', 0, 0, { size: 120, c: C.green }), { thump: true });
  ring(g, t, 53.56, 420, 1040, 400, 86, { seed: 6, w: 6, c: C.green });
  hand(g, t, 54.02, 'earned in 5 years!', 300, 1215, { size: 54, c: C.green, d: .45 });
  pop(g, t, 54.32, 60, 1310, q => text(q, 'FROM BIHAR TRANSPORT DEPT DATA', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 9 · Kerala: one RTO alone =================
function b9(g, t) {
  pop(g, t, 54.65, 40, 300, q => navyTab(q, 'KERALA'));
  print(g, t, 55.08, 'kochi', 540, 610, { rot: .015 });
  pop(g, t, 55.7, 540, 852, q => navyTab(q, 'ERNAKULAM RTO', { size: 30 }), { dy: 8 });
  hand(g, t, 56.06, 'one RTO alone…', 230, 312, { size: 44, c: C.ink, d: .45 });
  pop(g, t, 56.86, 540, 1130, q => text(q, '₹33.15 CRORE', 0, 0, { size: 124, c: C.green, align: 'center' }), { thump: true });
  ring(g, t, 57.56, 540, 1090, 485, 96, { seed: 2, w: 6, c: C.green });
  pop(g, t, 58.1, 540, 960, q => text(q, '5 YEARS · APR 2021 – MAR 2026', 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 58.46, 540, 1270, q => text(q, 'FROM FANCY NUMBERS ALONE', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 2 }));
}

// ================= BOARD 10 · the twist: not the agent =================
function b10(g, t) {
  pop(g, t, 59.46, 540, 380, q => text(q, "NOW HERE'S THE", 0, 0, { f: MONO, size: 40, c: C.inkSoft, align: 'center', track: 6 }));
  pop(g, t, 60.26, 540, 540, q => text(q, 'TWIST!', 0, 0, { size: 170, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 60.56, [[250, 580], [540, 572], [830, 584]], { d: .25, c: C.ink, w: 7 });
  pop(g, t, 61.12, 540, 900, q => {
    paper(q, 960, 480, { seed: 11, tapeW: 150, ruled: false });
    text(q, 'WHO GETS THE BID MONEY?', -450, -180, { f: MONO, size: 30, c: C.ink, track: 2 });
    q.fillStyle = C.ink; q.fillRect(-450, -160, 900, 3);
  }, { rot: .005 });
  pop(g, t, 61.42, 200, 930, q => coinStack(q, 5));
  pop(g, t, 61.42, 200, 1030, q => text(q, 'BID MONEY', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  arrow(g, t, 61.7, 290, 905, 470, 905, { c: C.ink, w: 6, bend: -.15, d: .25 });
  pop(g, t, 62.12, 700, 905, q => card(q, 'AGENT', 330, 130, { size: 58 }), { rot: -.02 });
  cross(g, t, 62.42, 700, 905, 70, { c: C.red, w: 11 });
  hand(g, t, 62.76, 'nope!', 600, 1080, { size: 64, d: .25 });
}

// ================= BOARD 11 · where it goes: transport dept -> treasury -> the state's work =================
function b11(g, t) {
  pop(g, t, 63.43, 40, 300, q => navyTab(q, 'ALL OF IT', { fill: C.green }));
  pop(g, t, 63.58, 170, 540, q => coinStack(q, 5));
  pop(g, t, 63.58, 170, 640, q => text(q, 'BID MONEY', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  arrow(g, t, 64.02, 255, 520, 430, 520, { c: C.green, w: 6, bend: -.15, d: .25 });
  print(g, t, 64.02, 'rto', 650, 520, { rot: -.02 });
  coinFly(g, t, 64.12, .45, 170, 500, 640, 520, .8, true);
  pop(g, t, 64.48, 650, 690, q => text(q, 'TRANSPORT DEPARTMENT', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 64.9, 945, 395, q => stamp(q, 'PAID', { size: 40, c: C.green, rot: .1 }), { thump: true });
  // straight on to the treasury
  arrow(g, t, 66.5, 650, 720, 650, 790, { c: C.green, w: 6, bend: 0, d: .2 });
  hand(g, t, 66.5, 'straight', 690, 770, { size: 44, c: C.green, d: .3 });
  print(g, t, 67.2, 'sarkar', 650, 935, { rot: .02 });
  coinFly(g, t, 67.3, .45, 650, 560, 650, 930, .8, true);
  pop(g, t, 67.44, 650, 1110, q => text(q, 'GOVERNMENT TREASURY', 0, 0, { f: MONO, size: 28, c: C.green, align: 'center', track: 2 }));
  tick(g, t, 67.84, 935, 1100, 40);
  // the same treasury runs the state's work (examples)
  pop(g, t, 68.23, 60, 815, q => text(q, 'IT PAYS FOR THE STATE:', 0, 0, { f: MONO, size: 20, c: C.ink, track: 1 }));
  arrow(g, t, 68.23, 440, 935, 380, 935, { c: C.green, w: 5, bend: 0, d: .2 });
  [[69, 'ROADS'], [69.32, 'SCHOOLS'], [69.72, 'HOSPITALS'], [70.04, 'SALARIES']].forEach(([a, s], i) =>
    pop(g, t, a, 200, 885 + i * 78, q => priceTag(q, s, { size: 30, fill: C.navy }), { rot: (i % 2 ? .02 : -.02) }));
  pop(g, t, 70.44, 60, 1240, q => text(q, 'ALL FROM THE SAME TREASURY', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 12 · bid but didn't pay? a cancelled slip =================
function b12(g, t) {
  pop(g, t, 70.78, 40, 300, q => navyTab(q, 'BID, THEN BACK OUT?', { fill: C.yellow, c: C.ink }));
  hand(g, t, 72.28, '?', 990, 330, { size: 90, c: C.brick, d: .2 });
  pop(g, t, 71.08, 540, 780, q => {
    paper(q, 960, 680, { fill: '#f4ead7', seed: 13, tapeW: 150, ruled: false });
    q.fillStyle = C.ink; q.fillRect(-450, -252, 900, 3);
    q.strokeStyle = 'rgba(40,40,40,.35)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    for (const y of [-80, 60]) { q.beginPath(); q.moveTo(-450, y); q.lineTo(450, y); q.stroke(); }
    q.setLineDash([]);
  }, { rot: -.006 });
  pop(g, t, 73.24, 90, 512, q => text(q, 'HARYANA · ONLINE AUCTION', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 73.92, 830, 600, q => plate(q, 'HR88 B 8888', 300));
  pop(g, t, 73.92, 90, 600, q => text(q, 'HIGHEST BID', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  pop(g, t, 74.26, 90, 680, q => text(q, '₹1.17 CRORE', 0, 0, { size: 60, c: C.ink }), { thump: true });
  pop(g, t, 75.24, 830, 668, q => text(q, 'NOV 2025', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 76.54, 90, 770, q => text(q, 'MONEY IN ON TIME?', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  hand(g, t, 76.74, 'never', 500, 780, { size: 58, d: .25 });
  cross(g, t, 76.74, 830, 760, 30, { c: C.red, w: 9 });
  pop(g, t, 78.1, 990, 916, q => text(q, '₹10,000', 0, 0, { size: 60, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, 78.76, 90, 910, q => text(q, 'SECURITY DEPOSIT', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  pop(g, t, 79.48, 540, 1030, q => stamp(q, 'FORFEITED · BID CANCELLED', { size: 40, c: C.red, rot: -.05 }), { thump: true });
  // the number goes back on sale
  arrow(g, t, 80.4, 980, 640, 760, 1200, { c: C.ink, w: 5, bend: -.35, d: .35, dash: true });
  pop(g, t, 80.66, 540, 1225, q => plate(q, 'HR88 B 8888', 400), { rot: .02 });
  pop(g, t, 80.92, 540, 1340, q => text(q, 'BACK TO AUCTION', 0, 0, { f: MONO, size: 28, c: C.brick, align: 'center', track: 2 }));
}

// ================= BOARD 13 · verdict: not a plate, a status tax =================
function b13(g, t) {
  pop(g, t, 82.12, 540, 450, q => plate(q, PL, 620), { rot: -.02 });
  pop(g, t, 82.12, 540, 350, q => text(q, 'A NUMBER PLATE?', 0, 0, { f: MONO, size: 28, c: C.ink, align: 'center', track: 3 }));
  strike(g, t, 82.46, 220, 465, 860, 440, { c: C.red, w: 10 });
  pop(g, t, 83.78, 540, 680, q => stamp(q, 'STATUS TAX', { size: 112, c: C.red, rot: -.07 }), { thump: true });
  pop(g, t, 84.88, 90, 870, q => text(q, 'THAT THE RICH PAY', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  hand(g, t, 85.34, 'by choice', 90, 965, { size: 66, c: C.green, d: .5 });
  tick(g, t, 85.5, 430, 945, 46);
  pop(g, t, 86.27, 90, 1080, q => text(q, 'AND THE MONEY GOES →', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 86.7, 160, 1215, q => coinStack(q, 4));
  pop(g, t, 87.46, 600, 1215, q => priceTag(q, "THE STATE'S TREASURY", { size: 40, fill: C.green }), { thump: true });
  coinFly(g, t, 87.88, .45, 160, 1185, 330, 1210, .7, true);
}

// ================= BOARD 14 · comment CTA =================
function b14(g, t) {
  pop(g, t, 88.58, 540, 760, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-380, -150, 760, 300); }, { a: .32 });
    text(q, 'COMMENT', -340, -78, { f: MONO, size: 30, c: C.inkSoft, track: 3 });
    text(q, 'one word', 340, -78, { f: HAND, size: 36, c: C.inkSoft, align: 'right' });
  }, { rot: .015 });
  if (t >= 88.68) pin(g, 540, 615);
  pop(g, t, 89.78, 540, 850, q => text(q, '"tax"', 0, 0, { size: 130, c: C.ink, align: 'center' }), { thump: true });
  ring(g, t, 90.03, 540, 805, 210, 90, { seed: 9, w: 7 });
}

// ================= BOARD 15 · the loop back: next time you see '0001' on the road =================
function b15(g, t) {
  pop(g, t, 90.55, 40, 300, q => navyTab(q, 'NEXT TIME'));
  print(g, t, 90.94, 'road', 540, 620, { rot: -.012 });
  pop(g, t, 91.26, 540, 880, q => plate(q, PL, 640), { thump: true, rot: -.02 });
  ring(g, t, 91.76, 785, 880, 130, 80, { seed: 4, w: 7 });
  pop(g, t, 92.6, 150, 430, q => navyTab(q, 'ON THE ROAD', { size: 24 }));
  hand(g, t, 93.17, 'remember:', 60, 1055, { size: 58, d: .4 });
  pop(g, t, 94, 740, 1180, q => priceTag(q, '₹53.88 LAKH', { size: 64, fill: C.red, sub: 'PLATE' }), { thump: true, rot: -.02 });
  pop(g, t, 95.16, 290, 1190, q => priceTag(q, '₹50 LAKH', { size: 46, fill: C.navy, sub: 'CAR' }), { rot: .03 });
  hand(g, t, 95.66, 'costs more than the car!', 540, 1345, { size: 48, align: 'center', d: .45 });
}

// the source line changes with the board (the kit draws the chrome after the boards, so set it per frame)
const BOARDS = [
  { t: 0, label: "THE '0001' MATHS", draw: b1, src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026 · SUV PRICE APPROX.' },
  { t: 12.6, label: '01 · IMAGINE', draw: b2, src: "EXAMPLE · ASSUME · THE UNCLE'S VIEW (IMAGINED)" },
  { t: 17.8, label: '02 · THE QUESTION', draw: b3, wipe: 'up', src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026' },
  { t: 22.33, label: '03 · HOW IT WORKS', draw: b4, src: 'SOURCE: CHD TRANSPORT DEPT · E-AUCTION OF FANCY NUMBERS' },
  { t: 30.6, label: '04 · ONLINE BIDDING', draw: b5, src: 'SOURCE: RLA RECORDS VIA HT · IN-BETWEEN BIDS: EXAMPLE · ASSUME' },
  { t: 37.54, label: '05 · HOW MANY TIMES?', draw: b6, wipe: 'up', src: 'CALCULATED: ₹53,88,000 ÷ ₹50,000 = 107.8 ≈ 108' },
  { t: 40.53, label: '06 · THE WHOLE AUCTION', draw: b7, src: 'SOURCE: HT · 6 MAR 2026 · PLATES = EXAMPLE · 12% CALCULATED' },
  { t: 45.75, label: '07 · BIHAR', draw: b8, src: 'SOURCE: BIHAR TRANSPORT DEPT DATA VIA TOI · 23 JUL 2026' },
  { t: 54.65, label: '08 · KERALA', draw: b9, wipe: 'up', src: 'SOURCE: ERNAKULAM RTO DATA VIA NEW INDIAN EXPRESS · 11 JUL 2026' },
  { t: 59.46, label: '09 · THE TWIST', draw: b10, src: 'SOURCE: CHD TRANSPORT DEPT E-AUCTION RULES · NIE · TOI · 2026' },
  { t: 63.43, label: '10 · WHERE IT GOES', draw: b11, src: 'SOURCE: CHD TRANSPORT DEPT · NIE · TOI · USES = EXAMPLES' },
  { t: 70.78, label: '11 · BACKED OUT?', draw: b12, wipe: 'up', src: 'SOURCE: THE HINDU · NEW INDIAN EXPRESS · NOV-DEC 2025' },
  { t: 82.12, label: '12 · THE REAL ANSWER', draw: b13, src: "'STATUS TAX' = OUR FRAMING · LEGALLY A FANCY-NUMBER FEE" },
  { t: 88.58, label: '13 · COMMENT', draw: b14, wipe: 'up', src: "'STATUS TAX' = OUR FRAMING · LEGALLY A FANCY-NUMBER FEE" },
  { t: 90.55, label: '14 · NEXT TIME', draw: b15, src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · SUV PRICE APPROX.' },
];
function srcAt(t) {
  let i = 0; while (i < BOARDS.length - 1 && BOARDS[i + 1].t <= t) i++;
  return (i > 0 && (t - BOARDS[i].t) / .34 < .5 ? BOARDS[i - 1] : BOARDS[i]).src;
}
setup({
  boards: BOARDS.map(b => ({ ...b, draw: (g, t) => { setup({ source: srcAt(t) }); b.draw(g, t); } })),
  tally: {
    rows: [
      { k: 'BID:', v: [[0, '₹???', C.inkSoft], [2.52, '₹53.88 LAKH', C.red]] },
      { k: 'WENT TO:', v: [[0, '???', C.inkSoft], [16.02, 'AGENT?', C.red], [67.44, 'TREASURY', C.green]] },
    ],
    ring: { t: 67.84, row: 1 },
  },
  source: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026',
});
