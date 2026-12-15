// Number plate auction, version 0 "RECEIPT": the working is shown like an RTO e-auction slip, line by line
// (reserve price -> live bids -> the winning bid -> x108), then the whole auction's total, Bihar's and Ernakulam's
// ledgers, a "PAISA KAHAN GAYA?" slip (agent struck, transport dept -> sarkari khazana ticked), a cancelled-bid slip,
// the STATUS TAX stamp and the loop back to the plate on the road.
// The number plate is drawn in code (never a photo of a real plate); money is code-drawn coins.
// Arjun male voice (Hinglish, 99.1 s, 2026-12-14): every time below is a word onset from ../audio/words.json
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
  pop(g, t, 1.02, 540, 820, q => plate(q, PL, 600), { rot: -.02 });
  pop(g, t, 1.34, 540, 938, q => text(q, 'SIRF NUMBER PLATE', 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 2.06, 560, 1045, q => priceTag(q, '₹53.88 LAKH', { size: 72, fill: C.red }), { thump: true, rot: -.03 });
  pop(g, t, 3.92, 540, 1145, q => text(q, 'E-AUCTION · MARCH 2026', 0, 0, { f: MONO, size: 22, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 4.8, 40, 300, q => navyTab(q, 'CHANDIGARH'));
  ring(g, t, 5.48, 722, 820, 100, 60, { seed: 3, w: 6 });
  pop(g, t, 6.72, 40, 356, q => text(q, "SERIES CH01-DD · NO. '0001'", 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
  pop(g, t, 9.78, 700, 318, q => priceTag(q, '₹50 LAKH', { size: 40, fill: C.navy, sub: 'SUV · KAREEB' }), { rot: .03 });
  arrow(g, t, 10.26, 690, 372, 640, 420, { c: C.navy, w: 4, bend: .3, d: .25 });
  // the two prices as bars: plate vs car
  bars(g, t, [[11.5, 'PLATE', 1, '₹53.88 L', C.red], [11.86, 'GAADI', 50 / 53.88, '₹50 L', C.navy]], 1232);
  hand(g, t, 12.6, 'mehngi!', 830, 1185, { size: 44, d: .3 });
}

// ================= BOARD 2 · the uncle's belief (imagined) =================
function b2(g, t) {
  pop(g, t, 13.24, 40, 300, q => navyTab(q, 'MAAN LO'));
  hand(g, t, 14.08, 'shehar wale uncle', 250, 312, { size: 40, c: C.ink, d: .5 });
  sticker(g, t, 14.6, 'uncle', 230, 690);
  pop(g, t, 15.2, 720, 560, q => bubble(q, 560, 300, -330, 120), { rot: -.02 });
  g.save(); g.translate(720, 560); g.rotate(-.02);
  hand(g, t, 15.93, '"Ameeron ka', -240, -50, { size: 54, c: C.ink, d: .4, rot: 0 });
  hand(g, t, 16.56, 'paisa waste…', -240, 30, { size: 54, c: C.red, d: .45, rot: 0 });
  hand(g, t, 18.08, 'koi agent kama gaya"', -240, 105, { size: 40, c: C.ink, d: .6, rot: 0 });
  g.restore();
  // the "agent" he imagines, coins flying into his pocket
  pop(g, t, 18.22, 800, 940, q => card(q, 'AGENT', 300, 130, { size: 52, sub: 'KAMA GAYA?' }), { rot: .03 });
  coinFly(g, t, 18.54, .45, 420, 1040, 720, 1035);
  coinFly(g, t, 18.74, .45, 420, 1040, 790, 1050);
  coinFly(g, t, 18.94, .45, 420, 1040, 860, 1036);
  pop(g, t, 18.74, 60, 1200, q => text(q, 'UNCLE KI SOCH', 0, 0, { f: MONO, size: 24, c: C.inkSoft, track: 3 }));
}

// ================= BOARD 3 · the question: whose pocket? =================
function b3(g, t) {
  pop(g, t, 19.34, 40, 300, q => navyTab(q, 'AAKHIR MEIN BATATA HOON', { fill: C.yellow, c: C.ink }));
  pop(g, t, 20.6, 540, 520, q => priceTag(q, '₹53.88 LAKH', { size: 84, fill: C.red, sub: "'0001' KI BOLI" }), { thump: true, rot: -.02 });
  pop(g, t, 21.38, 540, 760, q => { q.save(); q.translate(-120, 0); coinStack(q, 5); q.restore(); coinStack(q, 7); q.save(); q.translate(120, 0); coinStack(q, 4); q.restore(); });
  pop(g, t, 21.7, 540, 900, q => text(q, 'ASAL MEIN GAYE…', 0, 0, { f: MONO, size: 28, c: C.inkSoft, align: 'center', track: 3 }));
  pop(g, t, 22.22, 540, 1060, q => text(q, 'KISKI', 0, 0, { size: 120, c: C.ink, align: 'center' }), { dy: 10 });
  pop(g, t, 22.54, 540, 1200, q => text(q, 'JEB MEIN?', 0, 0, { size: 120, c: C.brick, align: 'center' }), { thump: true });
  hand(g, t, 22.88, '?', 940, 1100, { size: 130, c: C.brick, d: .2 });
}

// ================= BOARD 4 · how the auction works: reserve price, then the slip =================
const SX0 = 120, SX1 = 960;   // the slip's text columns
function b4(g, t) {
  pop(g, t, 23.38, 40, 300, q => navyTab(q, 'AUCTION KAISE CHALTA HAI?'));
  sticker(g, t, 24.14, 'gavel', 905, 455, { thump: true });
  // "har fancy number": three plates
  pop(g, t, 25.78, 170, 430, q => plate(q, '0786', 230), { rot: -.03 });
  pop(g, t, 25.95, 420, 450, q => plate(q, '9999', 230), { rot: .02 });
  pop(g, t, 26.12, 670, 430, q => plate(q, '0001', 230), { rot: -.01 });
  pop(g, t, 26.82, 60, 615, q => text(q, 'RESERVE PRICE', 0, 0, { size: 70, c: C.ink }));
  pop(g, t, 27.86, 60, 672, q => text(q, '= BIDDING KI STARTING', 0, 0, { f: MONO, size: 30, c: C.inkSoft, track: 2 }));
  if (t >= 28.42) highlight(g, 52, 646, measure(g, '= BIDDING KI STARTING', MONO, 30, 2) + 16, 38, kk(t, 28.42, .3));
  if (t >= 28.42) text(g, '= BIDDING KI STARTING', 60, 672, { f: MONO, size: 30, c: C.ink, track: 2 });
  // the e-auction slip for '0001'
  pop(g, t, 29.57, 540, 985, q => {
    paper(q, 920, 500, { seed: 5, tapeW: 150, ruled: false });
    text(q, 'E-AUCTION SLIP', -420, -175, { f: MONO, size: 30, c: C.ink, track: 3 });
    text(q, 'RLA CHANDIGARH', 420, -175, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 });
    q.fillStyle = C.ink; q.fillRect(-420, -157, 840, 3);
    q.save(); q.translate(-240, -85); plate(q, PL, 340); q.restore();
    text(q, 'FANCY NO. 0001', 420, -95, { f: MONO, size: 22, c: C.ink, align: 'right', track: 1 });
    text(q, 'NON-TRANSPORT', 420, -63, { f: MONO, size: 22, c: C.inkSoft, align: 'right', track: 1 });
    q.strokeStyle = 'rgba(40,40,40,.35)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    q.beginPath(); q.moveTo(-420, -22); q.lineTo(420, -22); q.stroke(); q.setLineDash([]);
  }, { rot: -.006 });
  pop(g, t, 30.28, SX0, 1060, q => text(q, 'RESERVE PRICE', 0, 0, { f: MONO, size: 30, c: C.ink, track: 1 }), { dy: 6 });
  pop(g, t, 30.82, SX0, 1098, q => text(q, '(BOLI YAHAN SE SHURU)', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }), { dy: 6 });
  hand(g, t, 30.96, 'sirf', 560, 1078, { size: 50, d: .25 });
  pop(g, t, 31.44, SX1, 1082, q => text(q, '₹50,000', 0, 0, { size: 70, c: C.ink, align: 'right' }), { thump: true });
  pop(g, t, 32.12, SX0, 1180, q => text(q, 'OFFICIAL RATE · CHD TRANSPORT DEPT', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 5 · online bidding: the bids climb, then stop =================
const BIDS = [[33.94, '₹50,000'], [34.34, '₹1,20,000'], [34.6, '₹4,50,000'], [35.14, '₹11,00,000'], [35.3, '₹22,50,000'], [35.6, '₹38,00,000'], [35.96, '₹50,10,000']];
function b5(g, t) {
  pop(g, t, 32.82, 40, 300, q => navyTab(q, 'ONLINE BIDDING'));
  sticker(g, t, 33.38, 'bidder', 245, 790);
  // the bid board (a phone screen-like card)
  pop(g, t, 33.7, 775, 770, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.beginPath(); q.roundRect(-250, -350, 500, 700, 26); q.fill(); }, { a: .32 });
    q.fillStyle = C.navy; q.beginPath(); q.roundRect(-250, -350, 500, 80, [26, 26, 0, 0]); q.fill();
    text(q, "LIVE BOLI · '0001'", 0, -298, { f: MONO, size: 26, c: '#fff', align: 'center', track: 2 });
  }, { rot: .01 });
  arrow(g, t, 33.7, 330, 760, 510, 700, { c: C.navy, w: 4, bend: -.25, d: .25, dash: true });
  BIDS.forEach(([a, s], i) => {
    const y = 560 + i * 57, top = i === BIDS.length - 1 && t < 36.35;
    pop(g, t, a, 560, y, q => {
      text(q, `BIDDER ${i + 1}`, 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 });
      text(q, s, 430, 0, { size: 38, c: top ? C.ink : C.inkSoft, align: 'right' });
    }, { dy: 8, sfx: 'tick' });
  });
  // the bid stops: the winning bid counts up from the last one
  if (t >= 36.56) { g.fillStyle = 'rgba(218,81,72,.12)'; g.fillRect(540, 938, 470, 140); }
  pop(g, t, 36.56, 560, 978, q => text(q, 'BID RUKI', 0, 0, { f: MONO, size: 26, c: C.red, track: 2 }));
  counter(g, t, 37.0, 1.3, 5010000, 5388000, 990, 1050, { size: 50, c: C.red, align: 'right', step: 1000 });
  ring(g, t, 38.4, 850, 1034, 160, 46, { seed: 7, w: 5 });
  pop(g, t, 38.9, 775, 1215, q => stamp(q, 'SOLD · ₹53.88 LAKH', { size: 46, c: C.red, rot: -.04 }), { thump: true });
  pop(g, t, 37.52, 60, 1340, q => text(q, 'BEECH KI BOLIYAN SIRF MISAAL', 0, 0, { f: MONO, size: 18, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 6 · how many times the start? =================
function b6(g, t) {
  pop(g, t, 39.37, 40, 300, q => navyTab(q, 'STARTING PRICE SE'));
  sticker(g, t, 39.88, 'calc', 900, 520, { rot: .08 });
  pop(g, t, 39.37, 80, 520, q => { text(q, '₹53,88,000', 0, 0, { size: 76, c: C.red }); text(q, 'BOLI', 0, 40, { f: MONO, size: 22, c: C.inkSoft, track: 2 }); }, { dy: 8 });
  pop(g, t, 39.88, 80, 660, q => { text(q, '÷ ₹50,000', 0, 0, { size: 76, c: C.ink }); text(q, 'STARTING PRICE', 0, 40, { f: MONO, size: 22, c: C.inkSoft, track: 2 }); }, { dy: 8 });
  if (t >= 40.12) { g.fillStyle = C.ink; g.fillRect(80, 725, 620, 5); }
  pop(g, t, 40.28, 80, 790, q => text(q, '= LAGBHAG', 0, 0, { f: MONO, size: 28, c: C.inkSoft, track: 2 }));
  pop(g, t, 40.68, 540, 1010, q => text(q, '×108', 0, 0, { size: 230, c: C.red, align: 'center' }), { thump: true });
  hand(g, t, 41.48, 'times!', 830, 1060, { size: 56, d: .3 });
  // the 108x as two bars: the start is a sliver next to the final bid
  bars(g, t, [[41.48, 'SHURU', 50000 / 5388000, '₹50,000', C.navy], [41.8, 'BOLI', 1, '₹53.88 L', C.red]], 1200, { i0: 2 });
}

// ================= BOARD 7 · not the only plate: the auction's total =================
function b7(g, t) {
  pop(g, t, 42.55, 40, 300, q => navyTab(q, 'AKELI PLATE NAHI THI'));
  // other numbers from the same auction (symbolic: one plate = one number sold)
  const N = ['0001', '0002', '0005', '0007', '0009', '0010', '0011', '0099', '0100', '0123', '0777', '0786', '0999', '1000', '1111', '1234', '2222', '3333', '4444', '5555', '7777', '8888', '9000', '9999'];
  const ta = 43.2, tb = 44.6, n = Math.round(clamp((t - ta) / (tb - ta)) * N.length); if (t >= ta - .05) reg(ta, 'fill', { d: tb - ta });
  for (let i = 0; i < Math.min(n, N.length); i++) {
    const cx = 160 + (i % 4) * 250, cy = 410 + Math.floor(i / 4) * 78;
    g.save(); g.translate(cx, cy); g.rotate((i % 3 - 1) * .015); plate(g, N[i], 210); g.restore();
  }
  if (t >= ta) ring(g, t, 43.42, 160, 410, 122, 44, { seed: 5, w: 5 });
  pop(g, t, 44.06, 60, 905, q => text(q, 'USI EK AUCTION SE', 0, 0, { f: MONO, size: 30, c: C.ink, track: 2 }));
  pop(g, t, 45.14, 1020, 905, q => text(q, 'CHANDIGARH · MAR 2026', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'right', track: 1 }));
  pop(g, t, 45.88, 60, 975, q => text(q, 'TOTAL', 0, 0, { f: MONO, size: 28, c: C.inkSoft, track: 3 }));
  pop(g, t, 46.22, 60, 1090, q => text(q, '₹4.48 CRORE', 0, 0, { size: 120, c: C.green }), { thump: true });
  // 0001's share of the total as a bar
  const u = eo(kk(t, 47.42, .5)); reg(47.42, 'bar', { i: 9 });
  if (t >= 47.42) {
    g.fillStyle = C.green; g.fillRect(60, 1160, 960 * u, 50);
    g.fillStyle = C.red; g.fillRect(60, 1160, 960 * .12 * clamp(u * 3), 50);
    if (u > .9) text(g, '₹4.48 CR', 1000, 1196, { size: 30, c: C.white, align: 'right' });
  }
  pop(g, t, 48.02, 60, 1270, q => text(q, "'0001' AKELE KA HISSA: ~12%", 0, 0, { f: MONO, size: 26, c: C.red, track: 1 }));
}

// ================= BOARD 8 · not one city: Bihar =================
function b8(g, t) {
  hand(g, t, 48.54, 'Ruko!', 60, 380, { size: 66, c: C.brick, d: .25 });
  pop(g, t, 49.18, 290, 372, q => text(q, 'YE CRAZE SIRF EK SHEHAR KA NAHI', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  print(g, t, 50.9, 'patna', 295, 680, { rot: -.025 });
  pop(g, t, 51.32, 95, 880, q => navyTab(q, 'BIHAR'));
  pop(g, t, 51.56, 1010, 560, q => text(q, '5 SAAL MEIN', 0, 0, { f: MONO, size: 28, c: C.inkSoft, align: 'right', track: 2 }));
  counter(g, t, 52.44, .7, 0, 37000, 1010, 670, { pre: '', suf: '+', size: 96, c: C.ink, align: 'right', step: 100 });
  pop(g, t, 54.18, 1010, 722, q => text(q, 'FANCY NUMBERS BIKE', 0, 0, { f: MONO, size: 26, c: C.ink, align: 'right', track: 2 }));
  pop(g, t, 55.14, 60, 1080, q => text(q, '₹50 CRORE+', 0, 0, { size: 120, c: C.green }), { thump: true });
  ring(g, t, 55.64, 420, 1040, 400, 86, { seed: 6, w: 6, c: C.green });
  hand(g, t, 56.24, 'se zyada ki kamaai!', 300, 1215, { size: 54, c: C.green, d: .45 });
  pop(g, t, 56.62, 60, 1310, q => text(q, 'BIHAR TRANSPORT DEPT KE DATA SE', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 9 · Kerala: one RTO alone =================
function b9(g, t) {
  pop(g, t, 57.18, 40, 300, q => navyTab(q, 'KERALA'));
  hand(g, t, 57.74, 'akela ek RTO…', 260, 312, { size: 44, c: C.ink, d: .45 });
  print(g, t, 58.52, 'kochi', 540, 610, { rot: .015 });
  pop(g, t, 58.76, 540, 852, q => navyTab(q, 'ERNAKULAM RTO', { size: 30 }), { dy: 8 });
  pop(g, t, 59.24, 540, 960, q => text(q, '5 SAAL · APR 2021 – MAR 2026', 0, 0, { f: MONO, size: 26, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 60.28, 540, 1130, q => text(q, '₹33.15 CRORE', 0, 0, { size: 124, c: C.green, align: 'center' }), { thump: true });
  ring(g, t, 60.9, 540, 1090, 485, 96, { seed: 2, w: 6, c: C.green });
  pop(g, t, 60.9, 540, 1270, q => text(q, 'SIRF FANCY NUMBERS SE', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 2 }));
}

// ================= BOARD 10 · the twist: not the agent =================
function b10(g, t) {
  pop(g, t, 61.75, 540, 380, q => text(q, 'AB', 0, 0, { f: MONO, size: 40, c: C.inkSoft, align: 'center', track: 6 }));
  pop(g, t, 62.18, 540, 540, q => text(q, 'TWIST!', 0, 0, { size: 170, c: C.brick, align: 'center' }), { thump: true });
  line(g, t, 62.46, [[250, 580], [540, 572], [830, 584]], { d: .25, c: C.ink, w: 7 });
  pop(g, t, 63.05, 540, 900, q => {
    paper(q, 960, 480, { seed: 11, tapeW: 150, ruled: false });
    text(q, 'BID KA PAISA KISKO?', -450, -180, { f: MONO, size: 30, c: C.ink, track: 2 });
    q.fillStyle = C.ink; q.fillRect(-450, -160, 900, 3);
  }, { rot: .005 });
  pop(g, t, 63.48, 200, 930, q => coinStack(q, 5));
  pop(g, t, 63.48, 200, 1030, q => text(q, 'BOLI KA PAISA', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  arrow(g, t, 63.8, 290, 905, 470, 905, { c: C.ink, w: 6, bend: -.15, d: .25 });
  pop(g, t, 64.2, 700, 905, q => card(q, 'AGENT', 330, 130, { size: 58 }), { rot: -.02 });
  cross(g, t, 64.68, 700, 905, 70, { c: C.red, w: 11 });
  hand(g, t, 64.84, 'nahi jaata!', 540, 1080, { size: 60, d: .35 });
}

// ================= BOARD 11 · where it goes: transport dept -> treasury -> the state's work =================
function b11(g, t) {
  pop(g, t, 65.42, 40, 300, q => navyTab(q, 'POORA PAISA', { fill: C.green }));
  pop(g, t, 65.68, 170, 540, q => coinStack(q, 5));
  pop(g, t, 65.68, 170, 640, q => text(q, 'BOLI KA PAISA', 0, 0, { f: MONO, size: 22, c: C.ink, align: 'center', track: 1 }));
  arrow(g, t, 66.02, 255, 520, 430, 520, { c: C.green, w: 6, bend: -.15, d: .25 });
  print(g, t, 66.02, 'rto', 650, 520, { rot: -.02 });
  coinFly(g, t, 66.1, .45, 170, 500, 640, 520, .8, true);
  pop(g, t, 66.54, 650, 690, q => text(q, 'TRANSPORT DEPARTMENT', 0, 0, { f: MONO, size: 24, c: C.ink, align: 'center', track: 1 }));
  pop(g, t, 67.12, 945, 395, q => stamp(q, 'JAMA', { size: 40, c: C.green, rot: .1 }), { thump: true });
  // straight on to the treasury
  arrow(g, t, 68.66, 650, 720, 650, 790, { c: C.green, w: 6, bend: 0, d: .2 });
  hand(g, t, 68.66, 'seedha', 690, 770, { size: 44, c: C.green, d: .3 });
  print(g, t, 69.16, 'sarkar', 650, 935, { rot: .02 });
  coinFly(g, t, 69.3, .45, 650, 560, 650, 930, .8, true);
  pop(g, t, 69.72, 650, 1110, q => text(q, 'SARKARI KHAZANA', 0, 0, { f: MONO, size: 28, c: C.green, align: 'center', track: 2 }));
  tick(g, t, 70.16, 905, 1100, 40);
  // the same treasury runs the state's work (examples)
  pop(g, t, 71.26, 60, 815, q => text(q, 'ISI SE STATE KE KAAM:', 0, 0, { f: MONO, size: 20, c: C.ink, track: 1 }));
  arrow(g, t, 71.26, 440, 935, 380, 935, { c: C.green, w: 5, bend: 0, d: .2 });
  [[71.68, 'SADAK'], [72.16, 'SCHOOL'], [72.54, 'HOSPITAL'], [72.76, 'SALARY']].forEach(([a, s], i) =>
    pop(g, t, a, 200, 885 + i * 78, q => priceTag(q, s, { size: 30, fill: C.navy }), { rot: (i % 2 ? .02 : -.02) }));
  pop(g, t, 73.08, 60, 1240, q => text(q, 'SAB KUCH ISI KHAZANE SE', 0, 0, { f: MONO, size: 20, c: C.inkSoft, track: 1 }));
}

// ================= BOARD 12 · bid but didn't pay? a cancelled slip =================
function b12(g, t) {
  pop(g, t, 73.49, 40, 300, q => navyTab(q, 'BID LAGAKAR MUKAR GAYE?', { fill: C.yellow, c: C.ink }));
  hand(g, t, 74.92, '?', 990, 330, { size: 90, c: C.brick, d: .2 });
  pop(g, t, 73.84, 540, 780, q => {
    paper(q, 960, 680, { fill: '#f4ead7', seed: 13, tapeW: 150, ruled: false });
    q.fillStyle = C.ink; q.fillRect(-450, -252, 900, 3);
    q.strokeStyle = 'rgba(40,40,40,.35)'; q.lineWidth = 2; q.setLineDash([10, 8]);
    for (const y of [-80, 60]) { q.beginPath(); q.moveTo(-450, y); q.lineTo(450, y); q.stroke(); }
    q.setLineDash([]);
  }, { rot: -.006 });
  pop(g, t, 75.92, 90, 512, q => text(q, 'HARYANA · ONLINE AUCTION', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 76.32, 830, 600, q => plate(q, 'HR88 B 8888', 300));
  pop(g, t, 76.32, 90, 600, q => text(q, 'SABSE BADI BID', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  pop(g, t, 76.58, 90, 680, q => text(q, '₹1.17 CRORE', 0, 0, { size: 60, c: C.ink }), { thump: true });
  pop(g, t, 77.62, 830, 668, q => text(q, 'NOV 2025', 0, 0, { f: MONO, size: 20, c: C.inkSoft, align: 'center', track: 2 }));
  pop(g, t, 78.9, 90, 770, q => text(q, 'PAISA TIME PAR AAYA?', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  hand(g, t, 80.08, 'nahi', 520, 780, { size: 58, d: .25 });
  cross(g, t, 80.08, 830, 760, 30, { c: C.red, w: 9 });
  pop(g, t, 80.47, 990, 916, q => text(q, '₹10,000', 0, 0, { size: 60, c: C.red, align: 'right' }), { thump: true });
  pop(g, t, 81.4, 90, 910, q => text(q, 'SECURITY DEPOSIT', 0, 0, { f: MONO, size: 26, c: C.ink, track: 1 }));
  pop(g, t, 81.88, 540, 1030, q => stamp(q, 'ZABT · BID CANCEL', { size: 46, c: C.red, rot: -.05 }), { thump: true });
  // the number goes back on sale
  arrow(g, t, 82.58, 980, 640, 760, 1200, { c: C.ink, w: 5, bend: -.35, d: .35, dash: true });
  pop(g, t, 82.94, 540, 1225, q => plate(q, 'HR88 B 8888', 400), { rot: .02 });
  pop(g, t, 83.34, 540, 1340, q => text(q, 'PHIR SE AUCTION MEIN', 0, 0, { f: MONO, size: 28, c: C.brick, align: 'center', track: 2 }));
}

// ================= BOARD 13 · verdict: not a plate, a status tax =================
function b13(g, t) {
  pop(g, t, 84.14, 540, 450, q => plate(q, PL, 620), { rot: -.02 });
  pop(g, t, 84.36, 540, 350, q => text(q, 'NUMBER PLATE?', 0, 0, { f: MONO, size: 28, c: C.ink, align: 'center', track: 3 }));
  strike(g, t, 84.76, 220, 465, 860, 440, { c: C.red, w: 10 });
  pop(g, t, 85.42, 540, 680, q => stamp(q, 'STATUS TAX', { size: 112, c: C.red, rot: -.07 }), { thump: true });
  pop(g, t, 86.76, 90, 870, q => text(q, 'JO AMEER BHARTE HAIN', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  hand(g, t, 87.1, 'apni marzi se', 90, 965, { size: 66, c: C.green, d: .5 });
  tick(g, t, 87.92, 560, 945, 46);
  pop(g, t, 88.6, 90, 1080, q => text(q, 'AUR PAISA JAATA HAI →', 0, 0, { f: MONO, size: 28, c: C.ink, track: 2 }));
  pop(g, t, 89.7, 160, 1215, q => coinStack(q, 4));
  pop(g, t, 89.98, 600, 1215, q => priceTag(q, 'POORE STATE KA KHAZANA', { size: 40, fill: C.green }), { thump: true });
  coinFly(g, t, 90.5, .45, 160, 1185, 330, 1210, .7, true);
}

// ================= BOARD 14 · comment CTA =================
function b14(g, t) {
  pop(g, t, 91.34, 540, 760, q => {
    shadowed(q, () => { q.fillStyle = C.white; q.fillRect(-380, -150, 760, 300); }, { a: .32 });
    text(q, 'COMMENT MEIN', -340, -78, { f: MONO, size: 30, c: C.inkSoft, track: 3 });
    text(q, 'ek word likho', 340, -78, { f: HAND, size: 36, c: C.inkSoft, align: 'right' });
  }, { rot: .015 });
  if (t >= 91.44) pin(g, 540, 615);
  pop(g, t, 92.84, 540, 850, q => text(q, '"tax"', 0, 0, { size: 130, c: C.ink, align: 'center' }), { thump: true });
  ring(g, t, 93.1, 540, 805, 210, 90, { seed: 9, w: 7 });
}

// ================= BOARD 15 · the loop back: next time you see '0001' on the road =================
function b15(g, t) {
  pop(g, t, 93.58, 40, 300, q => navyTab(q, 'AGLI BAAR'));
  print(g, t, 94.06, 'road', 540, 620, { rot: -.012 });
  pop(g, t, 94.36, 150, 430, q => navyTab(q, 'SADAK PAR', { size: 24 }));
  pop(g, t, 94.66, 540, 880, q => plate(q, PL, 640), { thump: true, rot: -.02 });
  ring(g, t, 95.2, 785, 880, 130, 80, { seed: 4, w: 7 });
  hand(g, t, 95.68, 'dikhe…', 860, 1010, { size: 50, c: C.ink, d: .3 });
  hand(g, t, 96.42, 'toh yaad rakhna:', 60, 1055, { size: 58, d: .45 });
  pop(g, t, 97.22, 290, 1190, q => priceTag(q, '₹50 LAKH', { size: 46, fill: C.navy, sub: 'GAADI' }), { rot: .03 });
  pop(g, t, 97.84, 740, 1180, q => priceTag(q, '₹53.88 LAKH', { size: 64, fill: C.red, sub: 'PLATE' }), { thump: true, rot: -.02 });
  hand(g, t, 98.5, 'gaadi se mehngi!', 540, 1345, { size: 50, align: 'center', d: .4 });
}

// the source line changes with the board (the kit draws the chrome after the boards, so set it per frame)
const BOARDS = [
  { t: 0, label: "'0001' KA HISAAB", draw: b1, src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026 · SUV PRICE APPROX.' },
  { t: 13.24, label: '01 · MAAN LO', draw: b2, src: 'EXAMPLE · MAAN LO · UNCLE KI SOCH (IMAGINED)' },
  { t: 19.34, label: '02 · SAWAAL', draw: b3, wipe: 'up', src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026' },
  { t: 23.38, label: '03 · AUCTION KAISE', draw: b4, src: 'SOURCE: CHD TRANSPORT DEPT · E-AUCTION OF FANCY NUMBERS' },
  { t: 32.82, label: '04 · ONLINE BOLI', draw: b5, src: 'SOURCE: RLA RECORDS VIA HT · BEECH KI BOLIYAN: EXAMPLE · MAAN LO' },
  { t: 39.37, label: '05 · KITNE GUNA?', draw: b6, wipe: 'up', src: 'CALCULATED: ₹53,88,000 ÷ ₹50,000 = 107.8 ≈ 108' },
  { t: 42.55, label: '06 · POORA AUCTION', draw: b7, src: 'SOURCE: HT · 6 MAR 2026 · PLATES = EXAMPLE · 12% CALCULATED' },
  { t: 48.54, label: '07 · BIHAR', draw: b8, src: 'SOURCE: BIHAR TRANSPORT DEPT DATA VIA TOI · 23 JUL 2026' },
  { t: 57.18, label: '08 · KERALA', draw: b9, wipe: 'up', src: 'SOURCE: ERNAKULAM RTO DATA VIA NEW INDIAN EXPRESS · 11 JUL 2026' },
  { t: 61.75, label: '09 · TWIST', draw: b10, src: 'SOURCE: CHD TRANSPORT DEPT E-AUCTION RULES · NIE · TOI · 2026' },
  { t: 65.42, label: '10 · PAISA KAHAN GAYA', draw: b11, src: 'SOURCE: CHD TRANSPORT DEPT · NIE · TOI · KAAM = EXAMPLES' },
  { t: 73.49, label: '11 · MUKAR GAYE?', draw: b12, wipe: 'up', src: 'SOURCE: THE HINDU · NEW INDIAN EXPRESS · NOV-DEC 2025' },
  { t: 84.14, label: '12 · ASLI JAWAB', draw: b13, src: "'STATUS TAX' = OUR FRAMING · LEGALLY A FANCY-NUMBER FEE" },
  { t: 91.34, label: '13 · COMMENT', draw: b14, wipe: 'up', src: "'STATUS TAX' = OUR FRAMING · LEGALLY A FANCY-NUMBER FEE" },
  { t: 93.58, label: '14 · NEXT TIME', draw: b15, src: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · SUV PRICE APPROX.' },
];
function srcAt(t) {
  let i = 0; while (i < BOARDS.length - 1 && BOARDS[i + 1].t <= t) i++;
  return (i > 0 && (t - BOARDS[i].t) / .34 < .5 ? BOARDS[i - 1] : BOARDS[i]).src;
}
setup({
  boards: BOARDS.map(b => ({ ...b, draw: (g, t) => { setup({ source: srcAt(t) }); b.draw(g, t); } })),
  tally: {
    rows: [
      { k: 'BOLI:', v: [[0, '₹???', C.inkSoft], [2.06, '₹53.88 LAKH', C.red]] },
      { k: 'GAYA KISKO:', v: [[0, '???', C.inkSoft], [18.22, 'AGENT?', C.red], [69.72, 'KHAZANA', C.green]] },
    ],
    ring: { t: 70.16, row: 1 },
  },
  source: 'SOURCE: RLA CHANDIGARH RECORDS VIA HT · 6 MAR 2026',
});
