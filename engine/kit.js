// Paisa Explain data-board engine (style: style/STYLE-GUIDE.md). Shared by every board film and every storyboard version.
// Same channel look everywhere: board textures, cut-out stickers, taped prints and papers, hand marks, stamps,
// the chrome (Paisa Explain wordmark, chapter label, tally note, source line), word-timed captions and the torn wipe.
// A version's film.js only supplies its boards (setup({ boards, tally, source })) and its own pictures.
// Folder links (made by `engine/pe version`): kit.js -> engine/kit.js, brand -> brand/, fonts -> brand/fonts,
// captions.js -> ../captions.js (the film's captions + duration, shared by all its versions).
import { DUR, CUES as RAW_CUES, LINE_ENDS } from './captions.js';
export { DUR };
export const W = 1080, H = 1920;

// ---------- palette & type ----------
export const C = {
  cream: '#f2ede6', charcoal: '#17181d', blue: '#9cc8ee', mint: '#d1f2e4', greyblue: '#d5dee6', yellow: '#ffd88d',
  red: '#da5148', brick: '#ba3636', green: '#127e42', navy: '#12365a', mustard: '#b5802b',
  note: '#f9f4e8', tape: 'rgba(193,185,151,.82)', ink: '#1e1e1e', inkSoft: '#5f5a52', white: '#f6f4ef', grey: '#a9a59c',
};
export const HEAD = 'PopBlack', XB = 'PopXB', MONO = 'PlexMonoB', HAND = 'KalamB';

// ---------- small maths ----------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const eo = x => 1 - Math.pow(1 - x, 3);
export const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const back = x => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const kk = (t, a, d = .2) => clamp((t - a) / d);
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- sound-event registry (filled by a dry pass over every board) and layout audit ----------
let REG = null, AUD = null;
export function box(g, kind, label, x0, y0, x1, y1) {
  if (!AUD) return; const m = g.getTransform(), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  AUD.push({ kind, label, x0: Math.min(...P.map(p => p[0])), y0: Math.min(...P.map(p => p[1])), x1: Math.max(...P.map(p => p[0])), y1: Math.max(...P.map(p => p[1])) });
}
// sound types mix.py knows: pop stamp type write pen strike fill bar rise rip coin tick slide
export const reg = (t, type, o = {}) => { if (REG) REG.push({ t: +t.toFixed(3), type, ...o }); };

// ---------- baked assets ----------
export const BG = {}, ST = {};
let GRAIN = null, LOGO = null, LOGO_DARK = null;
export const grain = () => GRAIN;
export function canvas(w, h) { const c = new OffscreenCanvas(Math.ceil(w), Math.ceil(h)); return [c, c.getContext('2d')]; }
function noiseLayer(g, w, h, amp, seed, warm = 1) {
  const id = g.getImageData(0, 0, w, h), d = id.data, R = mulberry(seed);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, lo = Math.sin(x * .011 + Math.sin(y * .007) * 2) * .5 + Math.sin(y * .013 + 1.3) * .4;
    const n = (R() - .5) * amp + lo * amp * .35; d[i] += n; d[i + 1] += n; d[i + 2] += n * warm;
  }
  g.putImageData(id, 0, 0);
}
function fibres(g, R, n, col) { for (let i = 0; i < n; i++) { const x = R() * W, y = R() * H, a = R() * 6.28, l = 4 + R() * 14; g.strokeStyle = typeof col === 'function' ? col() : col; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }
// board kinds: cream (paper grain) · charcoal (woven grid) · blue (halftone dots) · mint · greyblue · yellow (end card)
function makeBG(kind) {
  const [c, g] = canvas(W, H), R = mulberry(kind.length * 31);
  if (kind === 'cream') {
    g.fillStyle = C.cream; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 9, 3, .85);
    fibres(g, R, 2600, () => R() < .5 ? 'rgba(120,100,70,.06)' : 'rgba(255,255,255,.4)');
  } else if (kind === 'charcoal') {
    g.fillStyle = C.charcoal; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 5) { g.fillStyle = (x / 5) % 2 ? 'rgba(255,255,255,.028)' : 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 2, H); }
    for (let y = 0; y < H; y += 5) { g.fillStyle = (y / 5) % 2 ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.14)'; g.fillRect(0, y, W, 2); }
    noiseLayer(g, W, H, 7, 5, 1.1);
    const v = g.createRadialGradient(W / 2, H * .45, 200, W / 2, H * .45, 1250); v.addColorStop(0, 'rgba(255,255,255,.04)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  } else if (kind === 'blue') {
    g.fillStyle = C.blue; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 6, 7, 1);
    for (let y = 0; y < H; y += 18) for (let x = (y / 18 % 2) * 9; x < W; x += 18) {
      const r = 1.2 + 2.6 * clamp(y / H) ** 1.4; g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
    }
  } else if (kind === 'greyblue') {
    g.fillStyle = C.greyblue; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 7, 13, 1.05);
    fibres(g, R, 1600, 'rgba(255,255,255,.32)');
  } else if (kind === 'yellow') {
    g.fillStyle = C.yellow; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 8, 17, .8);
    fibres(g, R, 1800, () => R() < .5 ? 'rgba(140,90,20,.07)' : 'rgba(255,255,255,.35)');
  } else if (kind === 'grid') {
    // one plain sheet for the whole film: warm off-white with a faint square grid (user's reference, Dec 2026)
    g.fillStyle = '#ebe9e3'; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 5, 21, .7);
    g.fillStyle = 'rgba(70,70,60,.075)';
    for (let x = 36; x < W; x += 84) g.fillRect(x, 0, 2, H);
    for (let y = 30; y < H; y += 84) g.fillRect(0, y, W, 2);
  } else {
    g.fillStyle = C.mint; g.fillRect(0, 0, W, H); noiseLayer(g, W, H, 7, 9, .9);
    fibres(g, R, 1800, 'rgba(255,255,255,.35)');
  }
  return c;
}
function grainTile() {
  const [c, g] = canvas(256, 256), R = mulberry(11), id = g.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) id.data[i * 4 + 3] = R() < .22 ? 255 * (.3 + R() * .7) : 0;
  g.putImageData(id, 0, 0); return c;
}
// a cut-out sticker: trimmed, resized to width w, thin white edge + soft drop shadow baked in
export function bakeSticker(src, w, { edge = 7, shadow = .32 } = {}) {
  const [s0, q0] = canvas(src.width, src.height); q0.drawImage(src, 0, 0);
  const d = q0.getImageData(0, 0, src.width, src.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < src.height; y += 2) for (let x = 0; x < src.width; x += 2) if (d[(y * src.width + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const bw = x1 - x0 + 2, bh = y1 - y0 + 2, sc = w / bw, h = bh * sc, pad = edge + 26;
  const [img, qi] = canvas(w, h); qi.imageSmoothingQuality = 'high'; qi.drawImage(s0, x0, y0, bw, bh, 0, 0, w, h);
  const [sil, qs] = canvas(w + pad * 2, h + pad * 2);
  for (const r of [edge, edge * .6]) for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; qs.drawImage(img, pad + Math.cos(a) * r, pad + Math.sin(a) * r); }
  qs.drawImage(img, pad, pad); qs.globalCompositeOperation = 'source-in'; qs.fillStyle = '#fff'; qs.fillRect(0, 0, w + pad * 2, h + pad * 2);
  const [shd, qd] = canvas(w + pad * 2, h + pad * 2); qd.drawImage(sil, 0, 0); qd.globalCompositeOperation = 'source-in'; qd.fillStyle = '#1a140c'; qd.fillRect(0, 0, w + pad * 2, h + pad * 2);
  const [out, qo] = canvas(w + pad * 2, h + pad * 2);
  qo.filter = 'blur(9px)'; qo.globalAlpha = shadow; qo.drawImage(shd, 3, 10); qo.filter = 'none'; qo.globalAlpha = 1;
  qo.drawImage(sil, 0, 0); qo.drawImage(img, pad, pad);
  return { c: out, w: w + pad * 2, h: h + pad * 2, pad };
}
// a photo print with a white border (cover-cropped to w x h); fx/fy pick the crop centre (0..1)
export function bakePrint(src, w, h, { border = 14, fx = .5, fy = .5 } = {}) {
  const [c, g] = canvas(w, h); g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h);
  const iw = w - border * 2, ih = h - border * 2, s = Math.max(iw / src.width, ih / src.height), sw = iw / s, sh = ih / s;
  g.imageSmoothingQuality = 'high'; g.drawImage(src, (src.width - sw) * fx, (src.height - sh) * fy, sw, sh, border, border, iw, ih);
  return { c, w, h };
}
export async function loadImg(src) { const im = new Image(); im.src = src; await im.decode(); return im; }
// call first in the variant's init(); then load its own pictures into ST with bakeSticker / bakePrint
export async function kitInit() {
  for (const k of ['cream', 'charcoal', 'blue', 'mint', 'greyblue', 'yellow', 'grid']) BG[k] = makeBG(k);
  GRAIN = grainTile(); LOGO = await loadImg('brand/logo-light.png'); LOGO_DARK = await loadImg('brand/logo-dark.png');
}

// ---------- drawing primitives ----------
export function shadowed(g, fn, { blur = 18, y = 8, a = .3 } = {}) { g.save(); g.shadowColor = `rgba(20,14,8,${a})`; g.shadowBlur = blur; g.shadowOffsetY = y; fn(); g.restore(); }
// pop-in: fade from transparent with a small rise and scale, 0.22 s, then completely still. thump: a stamp landing.
export function pop(g, t, a, x, y, fn, { d = .22, from = .9, dy = 16, rot = 0, sfx = 'pop', thump = false } = {}) {
  reg(a, thump ? 'stamp' : sfx);
  if (t < a) return false;
  const u = kk(t, a, thump ? .14 : d), e = eo(u);
  const s = thump ? 1.35 - .35 * e : from + (1 - from) * back(u);
  g.save(); g.globalAlpha *= thump ? clamp(u * 3) : e; g.translate(x, y + (thump ? 0 : (1 - e) * dy)); g.rotate(rot); g.scale(s, s); fn(g); g.restore();
  return true;
}
// slide: a piece that moves from (x0,y0) to (x1,y1) between a and a+d (re-layout instead of a cut). No pop sound.
export function slide(g, t, a, d, x0, y0, x1, y1, fn, { s0 = 1, s1 = 1, sfx = null } = {}) {
  if (sfx) reg(a, sfx);
  const u = eio(kk(t, a, d)), s = s0 + (s1 - s0) * u;
  g.save(); g.translate(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u); g.scale(s, s); fn(g, u); g.restore();
}
export function sticker(g, t, a, name, x, y, o = {}) { const S = ST[name]; if (!S) throw new Error('no sticker ' + name); return pop(g, t, a, x, y, q => { q.drawImage(S.c, -S.w / 2, -S.h / 2); box(q, 'sticker', name, -S.w / 2 + S.pad, -S.h / 2 + S.pad, S.w / 2 - S.pad, S.h / 2 - S.pad); }, o); }
// draw a baked sticker at the current origin (inside your own pop/slide)
export function drawSticker(q, name, s = 1) { const S = ST[name]; q.save(); q.scale(s, s); q.drawImage(S.c, -S.w / 2, -S.h / 2); box(q, 'sticker', name, -S.w / 2 + S.pad, -S.h / 2 + S.pad, S.w / 2 - S.pad, S.h / 2 - S.pad); q.restore(); }
// a taped location photo with a white border (the reference's "print")
export function drawPrint(q, name, { tapeOn = true } = {}) { const P = ST[name]; shadowed(q, () => q.drawImage(P.c, -P.w / 2, -P.h / 2), { a: .34 }); if (tapeOn) tape(q, 0, -P.h / 2 + 2, 130, .05, 4); box(q, 'sticker', name, -P.w / 2, -P.h / 2, P.w / 2, P.h / 2); }
export function print(g, t, a, name, x, y, o = {}) { if (!ST[name]) throw new Error('no print ' + name); return pop(g, t, a, x, y, q => drawPrint(q, name, o), o); }
export function font(g, f, size) { g.font = `${size}px ${f}`; }
export function text(g, s, x, y, { f = HEAD, size = 40, c = C.ink, align = 'left', track = 0, alpha = 1, base = 'alphabetic' } = {}) {
  g.save(); font(g, f, size); g.fillStyle = c; g.textAlign = align; g.textBaseline = base; g.letterSpacing = `${track}px`; g.globalAlpha *= alpha; g.fillText(s, x, y);
  if (AUD) { const w = g.measureText(s).width, l = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; box(g, 'text', s, l, y - size * .78, l + w, y + size * .22); }
  g.restore();
}
export function measure(g, s, f, size, track = 0) { g.save(); font(g, f, size); g.letterSpacing = `${track}px`; const w = g.measureText(s).width; g.restore(); return w; }
// typed on letter by letter
export function typed(g, t, a, s, x, y, o = {}, cps = 26) {
  reg(a, 'type', { d: s.length / cps });
  if (t < a) return; const n = Math.min(s.length, Math.ceil((t - a) * cps)); text(g, s.slice(0, n), x, y, o);
}
// a number counting from v0 to v1 between a and a+d, formatted Indian style with a prefix/suffix
export function counter(g, t, a, d, v0, v1, x, y, { pre = '₹', suf = '', step = 1, ...o } = {}) {
  reg(a, 'tick', { d });
  if (t < a) return; const v = Math.round((v0 + (v1 - v0) * eo(kk(t, a, d))) / step) * step;
  text(g, pre + v.toLocaleString('en-IN') + suf, x, y, o);
}
// handwriting: Kalam, revealed left to right
export function hand(g, t, a, s, x, y, { size = 48, c = C.red, d = null, align = 'left', rot = -.03 } = {}) {
  const dur = d ?? Math.max(.3, s.length * .045);
  reg(a, 'write', { d: dur });
  if (t < a) return; const u = kk(t, a, dur), w = measure(g, s, HAND, size), left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  g.save(); g.translate(left, y); g.rotate(rot); g.beginPath(); g.rect(-10, -size * 1.3, (w + 20) * u, size * 1.9); g.clip();
  text(g, s, 0, 0, { f: HAND, size, c }); g.restore();
}
// wobbly hand stroke along points, drawn on (u = 0..1)
export function strokeOn(g, pts, u, { c = C.red, w = 6, alpha = .95 } = {}) {
  if (u <= 0 || pts.length < 2) return;
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const end = L[L.length - 1] * clamp(u);
  g.save(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= alpha; g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) {
    if (L[i] <= end) g.lineTo(...pts[i]);
    else { const f = (end - L[i - 1]) / (L[i] - L[i - 1]); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); break; }
  }
  g.stroke(); g.restore();
}
// a timed hand line through points (registers a pen sound)
export function line(g, t, a, pts, { d = .3, ...o } = {}) { reg(a, 'pen', { d }); strokeOn(g, pts, kk(t, a, d), o); }
export function ringPts(cx, cy, rx, ry, seed = 1) {
  const out = [], n = 60, a0 = -2.3 + hash(seed) * .6;
  for (let i = 0; i <= n; i++) { const f = i / n, a = a0 + f * 1.13 * 6.283, j = 1 + .05 * Math.sin(f * 7 + seed * 3) + f * .05; out.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]); }
  return out;
}
export function ring(g, t, a, cx, cy, rx, ry, o = {}) { reg(a, 'pen', { d: .4 }); strokeOn(g, ringPts(cx, cy, rx, ry, o.seed || 1), kk(t, a, .4), o); }
export function strike(g, t, a, x0, y0, x1, y1, o = {}) {
  reg(a, 'strike');
  const pts = []; for (let i = 0; i <= 20; i++) { const f = i / 20; pts.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 6]); }
  strokeOn(g, pts, kk(t, a, .16), { w: 7, ...o });
}
// a hand tick (✓) or cross (✗) drawn on
export function tick(g, t, a, x, y, s = 40, o = {}) { reg(a, 'pen', { d: .2 }); strokeOn(g, [[x - s * .5, y], [x - s * .1, y + s * .4], [x + s * .6, y - s * .5]], kk(t, a, .2), { c: C.green, w: 7, ...o }); }
export function cross(g, t, a, x, y, s = 40, o = {}) {
  reg(a, 'strike'); const u = kk(t, a, .24);
  strokeOn(g, [[x - s, y - s], [x + s, y + s]], u * 2, { w: 8, ...o }); strokeOn(g, [[x + s, y - s], [x - s, y + s]], u * 2 - 1, { w: 8, ...o });
}
export function arrow(g, t, a, x0, y0, x1, y1, { c = C.red, w = 5, bend = .2, d = .35, dash = false } = {}) {
  reg(a, 'pen', { d });
  const u = kk(t, a, d); if (u <= 0) return;
  const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend, pts = [];
  for (let i = 0; i <= 30; i++) { const f = i / 30, v = 1 - f; pts.push([v * v * x0 + 2 * v * f * mx + f * f * x1, v * v * y0 + 2 * v * f * my + f * f * y1]); }
  g.save(); if (dash) g.setLineDash([14, 12]); strokeOn(g, pts, u, { c, w }); g.restore();
  if (u >= 1) { const ang = Math.atan2(y1 - my, x1 - mx); strokeOn(g, [[x1 - Math.cos(ang - .5) * 26, y1 - Math.sin(ang - .5) * 26], [x1, y1], [x1 - Math.cos(ang + .5) * 26, y1 - Math.sin(ang + .5) * 26]], 1, { c, w }); }
}
export function tape(g, x, y, w, rot = 0, seed = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = C.tape; g.beginPath();
  g.moveTo(-w / 2, -16); for (let i = 0; i <= 6; i++) g.lineTo(w / 2 + (hash(seed + i) - .5) * 6, -16 + i * 32 / 6);
  for (let i = 6; i >= 0; i--) g.lineTo(-w / 2 + (hash(seed * 3 + i) - .5) * 6, -16 + i * 32 / 6); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-w / 2, -16, w, 6); g.restore();
}
// a red push-pin (alternative to tape)
export function pin(g, x, y, c = C.red) {
  g.save(); shadowed(g, () => { g.fillStyle = c; g.beginPath(); g.arc(x, y, 13, 0, 6.283); g.fill(); }, { blur: 6, y: 4, a: .4 });
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x - 4, y - 4, 4, 0, 6.283); g.fill(); g.restore();
}
// paper document centred at its own origin (w x h), ruled, taped on top
export function paper(g, w, h, { fill = C.note, ruled = true, seed = 1, tapeW = 120, tapeOn = true, margin = false } = {}) {
  shadowed(g, () => { g.fillStyle = fill; g.fillRect(-w / 2, -h / 2, w, h); }, { blur: 22, y: 10, a: .28 });
  g.save(); g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .05; g.fillRect(-w / 2, -h / 2, w, h); g.restore();
  if (ruled) { g.strokeStyle = 'rgba(40,80,140,.13)'; g.lineWidth = 1.5; for (let y = -h / 2 + 70; y < h / 2 - 10; y += 34) { g.beginPath(); g.moveTo(-w / 2 + 16, y); g.lineTo(w / 2 - 16, y); g.stroke(); } }
  if (margin) { g.strokeStyle = 'rgba(218,81,72,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 90, -h / 2 + 8); g.lineTo(-w / 2 + 90, h / 2 - 8); g.stroke(); }
  if (tapeOn) tape(g, 0, -h / 2 + 2, tapeW, (hash(seed) - .5) * .12, seed);
}
export function priceTag(g, s, { size = 64, fill = C.green, c = '#fff', sub = '' } = {}) {
  const tw = measure(g, s, HEAD, size), w = tw + 90, h = size * 1.45 + (sub ? 34 : 0);
  shadowed(g, () => { g.fillStyle = fill; g.beginPath(); g.moveTo(-w / 2 + 34, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2 + 34, h / 2); g.lineTo(-w / 2, 0); g.closePath(); g.fill(); }, { a: .32 });
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(-w / 2 + 30, 0, 8, 0, 6.28); g.fill();
  text(g, s, 18, (sub ? -14 : 0) + size * .36, { size, c, align: 'center' });
  if (sub) text(g, sub, 18, size * .36 + 26, { f: MONO, size: 24, c, align: 'center', track: 2, alpha: .9 });
}
// a label tab drawn from its left edge (x = 0)
export function navyTab(g, s, { size = 28, fill = C.navy, c = '#fff' } = {}) {
  const w = measure(g, s, MONO, size, 2) + 40, h = size * 1.7;
  shadowed(g, () => { g.fillStyle = fill; g.fillRect(0, -h / 2, w, h); }, { a: .25, blur: 10, y: 5 });
  text(g, s, 20, size * .36, { f: MONO, size, c, track: 2 });
}
export function stamp(g, s, { size = 54, c = C.green, rot = -.12 } = {}) {
  g.save(); g.rotate(rot); const w = measure(g, s, HEAD, size, 3) + 50, h = size * 1.55;
  const [sc, q] = canvas(w + 20, h + 20); q.translate(10, 10);
  q.strokeStyle = c; q.lineWidth = 7; q.strokeRect(4, 4, w - 8, h - 8); q.lineWidth = 2.5; q.strokeRect(14, 14, w - 28, h - 28);
  q.font = `${size}px ${HEAD}`; q.letterSpacing = '3px'; q.fillStyle = c; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(s, w / 2, h / 2 + size * .06);
  q.globalCompositeOperation = 'destination-out'; q.fillStyle = q.createPattern(GRAIN, 'repeat'); q.fillRect(-10, -10, w + 20, h + 20);
  g.globalAlpha *= .92; g.drawImage(sc, -w / 2 - 10, -h / 2 - 10); box(g, 'text', s, -w / 2, -h / 2, w / 2, h / 2); g.restore();
}
export function highlight(g, x, y, w, h, u, c = 'rgba(255,216,141,.95)') {
  if (u <= 0) return; g.save(); g.fillStyle = c; g.beginPath();
  const ww = w * clamp(u); g.moveTo(x, y + 4); g.lineTo(x + ww, y); g.lineTo(x + ww + 4, y + h); g.lineTo(x + 2, y + h + 3); g.closePath(); g.fill(); g.restore();
}
// a speech bubble centred at its own origin, tail pointing to (tx, ty) in the same space
export function bubble(g, w, h, tx, ty, { fill = '#fff', stroke = C.ink } = {}) {
  shadowed(g, () => {
    g.fillStyle = fill; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 34); g.fill();
    const bx = clamp(tx, -w / 2 + 60, w / 2 - 60), by = ty > 0 ? h / 2 - 2 : -h / 2 + 2;
    g.beginPath(); g.moveTo(bx - 30, by); g.lineTo(tx, ty); g.lineTo(bx + 26, by); g.closePath(); g.fill();
  }, { a: .26 });
  g.strokeStyle = stroke; g.lineWidth = 4; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 34); g.stroke();
}

// ---------- chrome: our tag, the chapter label, the running tally note, the source line ----------
// tally: { rows: [{ k: 'FEES:', v: [[t0, '₹???', color], [t1, '₹1,00,000', color], ...] }, ...], ring: { t, row } }
const TALLY = {
  rows: [
    { k: 'FEES:', v: [[0, '₹???', C.inkSoft], [2.62, '₹1,00,000', C.green]] },
    { k: 'MAALIK KO:', v: [[0, '₹???', C.inkSoft], [36.6, '₹8,000?', C.red], [57.8, 'ZAMEEN ↑', C.green]] },
  ],
  ring: { t: 57.95, row: 1 },
};
// bg: one background for every board (house rule: 'grid'); set bg: null in setup() to use each board's own bg
let CFG = { boards: [], tally: TALLY, source: 'EXAMPLE · MAAN LO · NUMBERS ILLUSTRATIVE', bg: 'grid' };
export function setup(cfg) { CFG = { ...CFG, ...cfg }; }
function tallyNote(g, t) {
  const T = CFG.tally; if (!T) return;
  g.save(); g.translate(865, 182); g.rotate(-.02);
  shadowed(g, () => { g.fillStyle = C.note; g.fillRect(-170, -58, 340, 120); }, { a: .3, blur: 14, y: 6 });
  tape(g, 0, -56, 100, .04, 12);
  T.rows.forEach((r, i) => {
    const y = -10 + i * 44; let k = 0; while (k < r.v.length - 1 && r.v[k + 1][0] <= t) k++;
    const [t0, v, col] = r.v[k];
    text(g, r.k, -148, y, { f: MONO, size: 24, c: C.ink });
    text(g, v, 148, y, { f: MONO, size: 24, c: col || C.ink, align: 'right', alpha: k ? kk(t, t0, .2) : 1 });
    if (T.ring && T.ring.row === i && t >= T.ring.t) { const w = measure(g, v, MONO, 24); strokeOn(g, ringPts(148 - w / 2, y - 8, w / 2 + 20, 30, 4), kk(t, T.ring.t, .4), { c: C.red, w: 4 }); }
  });
  g.restore();
}
const LOGO_X = 64, LOGO_Y = 150;
function chrome(g, t, b) {
  const dark = b.dark, fg = dark ? '#ece8df' : C.ink;
  // Paisa Explain wordmark, kept below Instagram's top bar (user, 2026-12-15: it hid the logo at y 26)
  const L = dark ? LOGO_DARK : LOGO, lh = 108; g.drawImage(L, LOGO_X, LOGO_Y, lh * L.width / L.height, lh);
  text(g, b.label, 1040, 72, { f: MONO, size: 20, c: dark ? C.grey : C.inkSoft, align: 'right', track: 2 });
  if (!b.noTally) tallyNote(g, t);
  text(g, CFG.source, 40, 1556, { f: MONO, size: 17, c: dark ? '#8d8980' : '#8a8378', track: 2 });
}

// ---------- captions (from the film's captions.js; word onsets from its audio/words.json) ----------
export const CUES = RAW_CUES.map(([s, t0], i, A) => ({ s, t0, t1: A[i + 1] ? Math.min(A[i + 1][1], t0 + 4.2) : DUR - .4 }));
for (const c of CUES) { const e = LINE_ENDS.find(x => x > c.t0 + .2 && x <= c.t1 + .01); if (e !== undefined && c.t1 - e > .35) c.t1 = e + .35; }
function captions(g, t, dark) {
  const c = CUES.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const size = 52, maxW = 960, words = c.s.split(' ');
  g.save(); font(g, XB, size);
  const sp = g.measureText(' ').width, wl = a => g.measureText(a.join(' ')).width;
  // one line if it fits; otherwise split where the two lines are most even (never a lone word on line 2)
  let lines = [words];
  if (wl(words) > maxW) {
    let best = null;
    for (let k = 1; k < words.length; k++) { const A = words.slice(0, k), B = words.slice(k), m = Math.max(wl(A), wl(B)); if (!best || m < best.m) best = { m, L: [A, B] }; }
    lines = best.L;
  }
  const lh = 66, y0 = 1470 - (lines.length - 1) * lh, a = kk(t, c.t0, .08);
  g.globalAlpha = a; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  lines.forEach((L, i) => {
    const s = L.join(' '), w = g.measureText(s).width; let x = W / 2 - w / 2; const y = y0 + i * lh;
    for (const wd of L) {
      const isNum = /[₹\d]/.test(wd), ww = g.measureText(wd).width;
      g.lineWidth = 12; g.strokeStyle = dark ? 'rgba(10,10,12,.95)' : 'rgba(250,247,240,.96)'; g.strokeText(wd, x, y);
      g.fillStyle = isNum ? (dark ? C.yellow : C.brick) : (dark ? '#ffffff' : C.ink); g.fillText(wd, x, y);
      x += ww + sp;
    }
  });
  g.restore();
}

// ---------- the torn-paper wipe (0.34 s): from the right by default; a board may set wipe: 'up' ----------
const WIPE = .34;
function tornEdge(x, seed) { const pts = []; for (let y = -20; y <= H + 20; y += 13) pts.push([x + (hash(y * .37 + seed) - .5) * 26 + Math.sin(y * .009 + seed) * 12, y]); return pts; }
function tornEdgeH(y, seed) { const pts = []; for (let x = -20; x <= W + 20; x += 13) pts.push([x, y + (hash(x * .37 + seed) - .5) * 26 + Math.sin(x * .009 + seed) * 12]); return pts; }
function drawBoard(g, i, t) { const b = CFG.boards[i]; g.drawImage(BG[CFG.bg || b.bg], 0, 0); b.draw(g, t); }
export function renderFilm(g, t, o = {}) {
  const B = CFG.boards; g.setTransform(1, 0, 0, 1, 0, 0);
  let i = 0; while (i < B.length - 1 && B[i + 1].t <= t) i++;
  const b = B[i], u = i > 0 ? (t - b.t) / WIPE : 1;
  if (u < 1) {
    drawBoard(g, i - 1, t);
    const up = b.wipe === 'up', e = eio(clamp(u));
    const edge = up ? tornEdgeH(H + 60 - (H + 120) * e, i * 7) : tornEdge(W + 60 - (W + 120) * e, i * 7);
    const close = q => up ? (q.lineTo(W + 20, H + 200), q.lineTo(-20, H + 200)) : (q.lineTo(W + 200, H + 20), q.lineTo(W + 200, -20));
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 24; if (up) g.shadowOffsetY = -8; else g.shadowOffsetX = -8;
    g.fillStyle = '#f7f3ea'; g.beginPath(); edge.forEach(([ex, ey], k) => { const p = up ? [ex, ey - 7] : [ex - 7, ey]; k ? g.lineTo(...p) : g.moveTo(...p); }); close(g); g.closePath(); g.fill(); g.restore();
    g.save(); g.beginPath(); edge.forEach(([ex, ey], k) => k ? g.lineTo(ex, ey) : g.moveTo(ex, ey)); close(g); g.closePath(); g.clip();
    drawBoard(g, i, t); g.restore();
  } else drawBoard(g, i, t);
  const cb0 = u < .5 ? B[i - 1] : b, cb = CFG.bg ? { ...cb0, dark: false } : cb0;
  chrome(g, t, cb);
  if (!o.nosub) captions(g, t, cb.dark);
}

// ---------- layout audit: text drawn on top of a cut-out or photo, text on text, anything in the caption band ----------
export function audit(g, t) {
  AUD = []; renderFilm(g, t, {}); const B = AUD; AUD = null; const out = [];
  const st = B.filter(b => b.kind === 'sticker'), tx = B.filter(b => b.kind === 'text' && b.y0 > 110);
  for (const a of tx) for (const s of st) {
    const ix = Math.max(0, Math.min(a.x1, s.x1) - Math.max(a.x0, s.x0)), iy = Math.max(0, Math.min(a.y1, s.y1) - Math.max(a.y0, s.y0));
    if (ix * iy > .08 * (a.x1 - a.x0) * (a.y1 - a.y0)) out.push(`text "${a.label}" on ${s.label}`);
  }
  for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) {
    const A = tx[i], S = tx[j], ix = Math.max(0, Math.min(A.x1, S.x1) - Math.max(A.x0, S.x0)), iy = Math.max(0, Math.min(A.y1, S.y1) - Math.max(A.y0, S.y0));
    if (ix * iy > .08 * Math.min((A.x1 - A.x0) * (A.y1 - A.y0), (S.x1 - S.x0) * (S.y1 - S.y0))) out.push(`text "${A.label}" overlaps "${S.label}"`);
  }
  for (const s of st) if (s.y1 > 1385) out.push(`${s.label} reaches caption band (bottom ${s.y1 | 0})`);
  for (const a of tx) if (a.y1 > 1385 && a.y0 < 1530 && a.label !== CFG.source) out.push(`text "${a.label}" reaches caption band`);
  for (const s of [...st, ...tx]) if (s.x0 < 0 || s.x1 > W) out.push(`"${s.label}" leaves the frame (${s.x0 | 0}..${s.x1 | 0})`);
  return out;
}

// ---------- sound events: a dry pass over every board with all pieces visible ----------
export function buildEvents() {
  REG = []; const [, q] = canvas(W, H);
  for (const b of CFG.boards) { q.setTransform(1, 0, 0, 1, 0, 0); b.draw(q, 1e6); }
  for (const b of CFG.boards.slice(1)) REG.push({ t: b.t, type: 'rip' });
  const ev = REG.filter(e => e.t < DUR).sort((a, b) => a.t - b.t); REG = null; return ev;
}
