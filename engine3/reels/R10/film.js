// R10 "Two fresh starts", v5 (Dec 29): one real-looking place per picture. Old temple roofs, a plain modern room for January 1, an old courtyard for Start of Spring.
// Same words and music (snd/music_v3.mp3, 21.03 s) as v3. Stills: roofs 724bcd8c, home a7fb4466, plum c4f53d78, roofsun f71435d6.
// Clips (5 s, frames in m_<name>/): roofs b625832e, home dec05f80, plum 170129e2, roofsun c54fb43f.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const shade = (dark, from) => `<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) ${from}%,rgba(8,9,10,${dark}) 66%,rgba(8,9,10,.78))"></div>`;
  const pic = (name, dark, from = 54) => img(name) + shade(dark, from);
  // A clip is 5 s of frames in m_<name>/0001.jpg on; the last frame holds under the next fade.
  // Both roof clips came back slowly darkening, so they run backwards (data-back = first frame): the light grows, as it does at dawn.
  const clip = (name, at, dark, from = 54, back = 0) => img(`m_${name}/${String(back || 1).padStart(4, '0')}.jpg`).replace('<img ', `<img data-clip="${at}" data-back="${back}" `) + shade(dark, from);
  return {
    length: 21.03,
    scenes: [
      { from: 0, to: 3.6, html: clip('roofs', 0, .7, 48, 90) + beat('You get two', 'fresh starts this winter.', '', 0, 3.2) },
      { from: 3.1, to: 8.1, html: clip('home', 3.1, .55) + beat('The first is on', 'January 1.', 'When the calendar turns.', 3.5, 7.5) },
      { from: 7.5, to: 12.5, fade: 0.6, html: clip('plum', 7.5, .72) + beat('The second is on', 'February 3.', 'Start of Spring. When a BaZi year begins.', 8.0, 11.9) },
      { from: 11.9, to: 17.2, fade: 0.6, html: clip('roofsun', 11.9, .7, 48, 120) + beat('What will you', 'begin twice?', 'Small now. For real in February.', 12.3, 16.7) },
      { from: 16.6, to: 21.03, html: endCard(16.6) },
    ],
    cover: pic('roofs.png', .7, 48) + coverTitle('Two', 'fresh starts.'),
    tick: async t => {
      // The light in the room clip pulses about once a second. LEVEL evens it out (smoothed mean brightness over measured).
      const LEVEL = [0.969,0.968,0.968,0.967,0.965,0.963,0.959,0.957,0.956,0.967,0.982,0.988,0.991,0.993,0.992,0.987,0.983,0.978,0.976,0.974,0.974,0.985,0.997,1.003,1.013,1.017,1.022,1.018,1.011,1.001,0.995,0.991,0.991,0.996,1.003,1.009,1.017,1.02,1.025,1.022,1.018,1.009,1.001,0.996,0.996,0.999,1.007,1.011,1.019,1.02,1.019,1.011,1.003,0.996,0.991,0.988,0.991,1.002,1.018,1.019,1.02,1.018,1.011,1.002,0.998,0.997,0.997,0.999,1.004,1.011,1.016,1.014,1.013,1.009,1.006,1.002,1.001,1.0,1.003,1.004,1.007,1.013,1.014,1.012,1.01,1.005,0.998,0.994,0.993,0.992,0.994,0.995,0.999,1.006,1.01,1.009,1.011,1.01,1.008,1.005,1.003,1.001,1.0,0.998,0.998,0.999,0.999,0.998,0.999,0.999,1.0,0.998,0.998,0.998,0.998,0.997,0.998,0.998,0.999,0.999,0.999];
      for (const e of document.querySelectorAll('[data-clip]')) {
        const k = Math.round((t - +e.dataset.clip) * 24);
        if (k < 0 || k > 140) continue;
        const src = e.src.replace(/\d{4}\.jpg$/, String(+e.dataset.back ? Math.max(1, +e.dataset.back - k) : Math.min(120, k + 1)).padStart(4, '0') + '.jpg');
        if (src !== e.src) { e.src = src; await e.decode(); }
        if (src.includes('m_home')) e.style.filter = `brightness(${LEVEL[Math.min(120, k)]})`;
      }
    },
  };
};
