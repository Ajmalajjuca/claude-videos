// node video.mjs <version dir> --fps 30 --workers N --out <mp4>: every frame from window.render(t), N browsers in parallel,
// each encodes its slice; the slices are joined without re-encoding.
import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process'; import { openDemo, closeServer, args } from './page.mjs';
const a = args(process.argv.slice(2)); const dir = path.resolve(a._[0]); const fps = +(a.fps || 30), W = +(a.workers || 3);
const out = path.resolve(a.out || path.join(dir, 'out', 'video.mp4')); fs.mkdirSync(path.dirname(out), { recursive: true });
const probe = await openDemo(dir); const DUR = await probe.page.evaluate(() => window.DUR); await probe.browser.close();
const N = Math.round(DUR * fps), per = Math.ceil(N / W), t0 = Date.now();
async function slice(k) {
  const a0 = k * per, a1 = Math.min(N, a0 + per); if (a0 >= a1) return null;
  const file = out.replace(/\.mp4$/, `.part${k}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { browser, page } = await openDemo(dir);
  for (let f = a0; f < a1; f++) {
    const b64 = await page.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', .95).split(',')[1]; }, f / fps);
    if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (k === 0 && (f - a0) % 300 === 0) console.log(`slice 0: ${f - a0}/${a1 - a0} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); return file;
}
const parts = (await Promise.all([...Array(W).keys()].map(slice))).filter(Boolean);
const list = out + '.txt'; fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n'));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
parts.forEach(p => fs.unlinkSync(p)); fs.unlinkSync(list); closeServer();
console.log(`video ${out}: ${N} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
