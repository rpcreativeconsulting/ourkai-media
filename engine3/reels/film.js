// Draws a whole Reel in the browser, one frame at a time, from a film file (see R11/film.js to R14/film.js).
// Use it when a Reel has drawn motion: snow, a diagram, a line. Same fonts, type and font check as cards_node.js.
//
//   node film.js <R##/film.js> <src dir> <out dir> video <from> <to>   numbered JPEG frames, from (incl.) to (excl.)
//   node film.js <R##/film.js> <src dir> <out dir> still <sec> [...]   single frames to look at
//   node film.js <R##/film.js> <src dir> <out dir> cover               cover.jpg
//
// A film exports { length, scenes, cover, tick }. A scene is { from, to, html, fade }. Inside a scene, an element with
// data-in (and data-out) in seconds of Reel time fades over data-fade (0.4 s). tick(t) runs in the page every frame.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const [filmFile, srcDir, outDir, mode, ...rest] = process.argv.slice(2);
const FPS = 24;
const url = p => 'file://' + path.resolve(p);
const fonts = url(path.join(__dirname, '../../fonts')) + '/';
const lockup = w => fs.readFileSync(path.join(__dirname, 'lockup.svg'), 'utf8').split('?>')[1]
  .replace('<svg ', `<svg style="width:${w}px;height:auto;display:block" `);

const css = `
@font-face{font-family:Fr;font-style:italic;font-weight:100 900;src:url(${fonts}Fraunces-Italic.woff2)}
@font-face{font-family:Ss;font-weight:200 900;src:url(${fonts}SourceSerif4.woff2)}
@font-face{font-family:Mo;font-weight:100 800;src:url(${fonts}JetBrainsMono.woff2)}
@font-face{font-family:Zh;font-weight:200 900;src:url(${fonts}NotoSerifSC-ourkai.woff2)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;position:relative;overflow:hidden;background:#0e0d0b}
.scene,.fill{position:absolute;inset:0}
.fill{width:1080px;height:1920px;object-fit:cover}
.b{position:absolute;left:96px;right:96px;top:1216px}
.h{font:italic 300 84px/1.07 Fr;letter-spacing:-.026em;color:#f5efe0;font-variation-settings:'opsz' 144;white-space:nowrap}
.h b{font-weight:480;color:#e3c285}
.s{font:400 44px/1.45 Ss;color:#e6dec8;margin-top:26px;font-variation-settings:'opsz' 20;white-space:nowrap}
.k{font:500 30px Mo;letter-spacing:.26em;color:#d4af6e;text-align:center;text-transform:uppercase}
.q{position:absolute;left:96px;right:96px;text-align:center}`;

const kit = {
  // Runway stills can carry a thin dark edge, so every picture is drawn 2% over the frame.
  img: (name, style = '') => `<img class="fill" src="${url(path.join(srcDir, name))}" style="transform:scale(1.02);${style}">`,
  // One place for every line on a picture: headline of two lines, gold second line, one body line.
  beat: (a, b, s, from, to) =>
    `<div class="b" data-in="${from}" data-out="${to}" data-fade="0.45"><div class="h">${a}<br><b>${b}</b></div>${s ? `<div class="s">${s}</div>` : ''}</div>`,
  // `line` is the invitation (content.md, the ladder): only where the Reel leads straight into that part of the app.
  endCard: (from, line = '') => `<div class="fill" style="background:#0e0d0b"></div>
    <div data-in="${from + 0.3}" data-fade="0.7"><div style="position:absolute;left:190px;top:560px">${lockup(700)}</div>
    <div class="k" style="position:absolute;left:0;right:0;top:${line ? 1410 : 1330}px">ourkai.io</div>
    ${line ? `<div class="s" style="position:absolute;left:0;right:0;top:1212px;margin:0;text-align:center">${line}</div>` : ''}</div>`,
  coverTitle: (a, b, top = 1216, size = 116) =>
    `<div class="q" style="top:${top}px"><div class="h" style="font-size:${size}px;line-height:1.04">${a}<br><b>${b}</b></div></div>`,
  grain: `<svg class="fill" style="opacity:.10;mix-blend-mode:overlay"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#n)"/></svg>`,
};

const film = require(path.resolve(filmFile))(kit);

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => { console.error(e); process.exit(1); });
  const cover = mode === 'cover';
  const scenes = film.scenes.map(s =>
    `<div class="scene" data-in="${s.from}" data-out="${s.to}" data-fade="${s.fade ?? 0.5}" data-scene="1">${s.html}</div>`).join('');
  const html = path.join(outDir, '_film.html');
  fs.writeFileSync(html, `<meta charset=utf-8><style>${css}</style><body>${cover ? film.cover : scenes}`);
  await page.goto(url(html));
  await page.evaluate(`window.tick = ${film.tick || '() => {}'}`);
  const ok = await page.evaluate(async () => {
    const want = [['italic 300 84px Fr', 'a'], ['400 44px Ss', 'a'], ['500 30px Mo', 'a'], ['400 90px Zh', '子']];
    const got = await Promise.all(want.map(w => document.fonts.load(...w)));
    await Promise.all([...document.images].map(i => i.decode()));
    // A headline or body line that runs past the 96 px side margin is a mistake, not a style.
    const wide = [...document.querySelectorAll('.b .h,.b .s')].filter(e => e.scrollWidth > e.clientWidth).map(e => e.textContent);
    if (wide.length) throw new Error('too wide: ' + wide.join(' | '));
    return got.every(g => g.length);
  });
  if (!ok) throw new Error('font lock failed');

  const draw = t => page.evaluate(async t => {
    const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    for (const e of document.querySelectorAll('[data-in]')) {
      const a = +e.dataset.in, z = e.dataset.out === undefined ? 1e9 : +e.dataset.out, f = +(e.dataset.fade || 0.4);
      // Scenes fade in over the one below; everything else fades in and out inside its own times.
      // What starts at 0 is there in full on the first frame: the hook never fades in.
      const v = e.dataset.scene ? (a === 0 ? 1 : ease((t - a) / f)) * (t < z + 0.6 ? 1 : 0)
        : (a === 0 ? 1 : ease((t - a) / f)) * ease((z - t) / 0.35);
      e.style.opacity = v; e.style.visibility = v ? 'visible' : 'hidden';
    }
    await window.tick(t);
  }, t);
  const shot = (file, quality = 95) => page.screenshot({ path: path.join(outDir, file), type: 'jpeg', quality });

  if (cover) { await draw(film.coverAt || 1.5); await shot('cover.jpg', 93); }
  else if (mode === 'still') for (const s of rest) { await draw(+s); await shot(`t${s}.jpg`); }
  else for (let i = +rest[0]; i < Math.min(+rest[1], Math.round(film.length * FPS)); i++) {
    await draw(i / FPS); await shot(`f${String(i).padStart(4, '0')}.jpg`);
  }
  await browser.close();
})();
