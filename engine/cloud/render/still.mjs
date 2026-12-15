// node still.mjs <version dir> <t> [<t> ...] --size 1080x1920 --out <dir>  -> <out>/t_<t>.jpg
import fs from 'fs'; import path from 'path'; import { openDemo, closeServer, args } from './page.mjs';
const a = args(process.argv.slice(2)); const dir = path.resolve(a._[0]); const out = path.resolve(a.out || path.join(dir, 'stills'));
fs.mkdirSync(out, { recursive: true });
const { browser, page } = await openDemo(dir);
for (const t of a._.slice(1)) {
  const url = await page.evaluate(t => { window.render(+t); return document.getElementById('c').toDataURL('image/jpeg', .9); }, t);
  fs.writeFileSync(path.join(out, `t_${t}.jpg`), Buffer.from(url.split(',')[1], 'base64')); console.log(path.join(out, `t_${t}.jpg`));
}
await browser.close(); closeServer();
