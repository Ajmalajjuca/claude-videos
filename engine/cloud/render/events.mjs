// node events.mjs <version dir>  -> <dir>/events.json {ev, dur}: the sound events the boards register (for mix.py)
import fs from 'fs'; import path from 'path'; import { openDemo, closeServer, args } from './page.mjs';
const a = args(process.argv.slice(2)); const dir = path.resolve(a._[0]);
const { browser, page } = await openDemo(dir);
const r = await page.evaluate(() => ({ ev: window.EV, dur: window.DUR }));
fs.writeFileSync(path.join(dir, 'events.json'), JSON.stringify(r)); console.log('events', r.ev.length, 'dur', r.dur);
await browser.close(); closeServer();
