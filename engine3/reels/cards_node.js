// Type cards and cover titles for the 12 s Five Elements re-cut (R01-12s) and "Two fresh starts" (R10).
// Node version of cardlib.py for containers without Python Playwright. Same fonts, same font check.
// Run: node cards_node.js <outdir>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
const F = 'file://' + path.resolve(__dirname, '../../fonts') + '/';
const svg = w => fs.readFileSync(path.join(__dirname, 'lockup.svg'), 'utf8').split('?>')[1].replace('<svg ', `<svg style="width:${w}px;height:auto;display:block" `);
const css = `
@font-face{font-family:Fr;font-style:italic;font-weight:100 900;src:url(${F}Fraunces-Italic.woff2)}
@font-face{font-family:Ss;font-weight:200 900;src:url(${F}SourceSerif4.woff2)}
@font-face{font-family:Mo;font-weight:100 800;src:url(${F}JetBrainsMono.woff2)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:transparent}
.b{position:absolute;left:96px;right:96px}.h{font:italic 300 84px/1.07 Fr;letter-spacing:-.026em;color:#f5efe0;font-variation-settings:'opsz' 144}
.h b{font-weight:480;color:#e3c285}.s{font:400 44px/1.45 Ss;color:#e6dec8;margin-top:26px;font-variation-settings:'opsz' 20}
.k{font:500 30px Mo;letter-spacing:.26em;color:#d4af6e;text-align:center;text-transform:uppercase}`;
// The film's bright metal beats need the standard Reel scrim; the R10 clips are dark below the horizon and take none.
const scrim = '<div style="position:absolute;left:0;right:0;bottom:0;height:1000px;background:linear-gradient(to bottom,rgba(10,9,8,0),rgba(10,9,8,.52) 48%,rgba(10,9,8,.78))"></div>';
const line = (a, b) => scrim + `<div class="b" style="bottom:470px"><div class="h" style="font-size:128px;line-height:1.02">${a}<br><b>${b}</b></div></div>`;
const beat = (a, b, s = '') => `<div class="b" style="top:1252px"><div class="h">${a}<br><b>${b}</b></div>${s && `<div class="s">${s}</div>`}</div>`;
const ground = '<div style="position:absolute;inset:0;background:#0e0d0b"></div>';
const mid = (y, w) => `<div style="position:absolute;left:${540 - w / 2}px;top:${y}px;width:${w}px">${svg(w)}</div>`;
const grain = `<svg style="position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay" width="1080" height="1920"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#n)"/></svg>`;
const cards = {
  f1: line('Fire creates', 'Earth.'), f2: line('Earth produces', 'Metal.'), f3: line('Metal produces', 'Water.'),
  f4: line('Water nourishes', 'Wood.'), f5: line('Wood feeds', 'Fire.'),
  f_ground: ground,
  f_say: `<div class="b" style="top:500px;text-align:center"><div class="h" style="font-size:116px">Everything is<br>connected.<br><b>Including you.</b></div></div>`,
  f_logo: mid(960, 380) + `<div class="k" style="position:absolute;left:0;right:0;top:1400px">ourkai.io</div>`,
  t1: beat('You get two', 'fresh starts this winter.'),
  t2: beat('The first is on', 'January 1.', 'When the calendar turns.'),
  t3: beat('The second is on', 'February 3.', 'Start of Spring. When a BaZi year begins.'),
  t4_ground: `<div style="position:absolute;inset:0;background:linear-gradient(#295b5a,#386a69,#4c7e7b,#799d93,#9fad9c,#c6b59b,#e2b893)"></div>${grain}`,
  t4: `<div class="b" style="top:400px;text-align:center"><div class="h" style="font-size:124px">What will you<br><b style="color:#f0c79a">begin twice?</b></div><div class="s" style="color:#f5efe0;font-size:46px">Small now. For real in February.</div></div>`,
  // Covers: title inside the centre 1080 x 1350, clear of the grid crop. Laid over a frame of each Reel.
  f_cover: `<div class="b" style="top:290px;text-align:center"><div class="h" style="font-size:112px;line-height:1.02">Everything is<br>connected.<br><b>Including you.</b></div></div>`,
  t_cover: `<div class="b" style="top:1230px;text-align:center"><div class="h" style="font-size:132px;line-height:1.03">Two<br><b>fresh starts.</b></div></div>`,
  t_end: ground + mid(560, 700) + `<div class="k" style="position:absolute;left:0;right:0;top:1330px">ourkai.io</div>`,
};
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, v] of Object.entries(cards)) {
    const f = `${out}/${k}.html`; fs.writeFileSync(f, `<meta charset=utf-8><style>${css}</style><body>${v}`);
    await p.goto('file://' + f);
    const ok = await p.evaluate(async () => { const r = ['italic 300 84px Fr', '400 44px Ss', '500 30px Mo']; const l = await Promise.all(r.map(x => document.fonts.load(x))); await document.fonts.ready; return l.every(x => x.length) });
    if (!ok) throw new Error('font lock failed: ' + k);
    await p.screenshot({ path: `${out}/${k}.png`, omitBackground: true });
  }
  await b.close(); console.log('cards ok', Object.keys(cards).length);
})();
