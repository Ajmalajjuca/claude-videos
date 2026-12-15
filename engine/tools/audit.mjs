// Layout audit: node tools/audit.mjs  -> lists every moment a label sits on a cut-out/photo, or a cut-out reaches the caption band
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || (process.env.HOME + '/lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const dir = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const r = await page.evaluate(() => window.AUDIT(0, window.DUR - .1, 0.25));
const seen = new Map(); for (const [t, list] of Object.entries(r)) for (const m of list) if (!seen.has(m)) seen.set(m, t);
for (const [m, t] of seen) console.log(t.padStart(6), m);
console.log(seen.size ? `${seen.size} issues` : 'no overlaps');
await browser.close(); closeServer();
