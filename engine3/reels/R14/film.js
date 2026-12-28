// R14 "Major Cold". Three 4 s clips made from our own stills (frames/), as frames m_<name>/0001.jpg on: tree d987d233, sprout 3eb5c691, sea 68c6a5ee.
// The light on the sprout jumps at 2.2 s in the clip. LEVEL evens it out, frame by frame (smoothed mean brightness over measured).
const clip = (img, name, from, style = '') => img(`m_${name}/0001.jpg`, 'transform:none;' + style).replace('<img ', `<img data-clip="${from}" `);
module.exports = ({ img, beat, endCard, coverTitle }) => ({
  length: 13,
  scenes: [
    { from: 0, to: 3.7, html: clip(img, 'tree', 0) + beat('You’re done with winter.', 'Winter isn’t done.', 'Major Cold has begun.', 0, 3.5) },
    { from: 3.6, to: 6.9, html: clip(img, 'sprout', 3.6, 'filter:brightness(.82)')
      + '<div class="fill" style="background:linear-gradient(rgba(10,8,6,0) 56%,rgba(10,8,6,.8) 68%,rgba(10,8,6,.88))"></div>'
      + beat('Find one thing', 'already growing.', 'Today, on your way home.', 3.9, 6.75) },
    { from: 6.8, to: 10.2, html: clip(img, 'sea', 6.8) + beat('Major Cold comes last.', 'Start of Spring is next.', 'It arrives February 3, Pacific time.', 7.1, 10.05) },
    { from: 10.0, to: 13, html: endCard(10.0) },
  ],
  cover: img('tree.png') + coverTitle('You’re done', 'with winter.', 1170, 132),
  tick: async t => {
    const LEVEL = [0.951,0.966,0.97,0.974,0.975,0.979,0.978,0.979,0.978,0.982,0.981,0.98,0.979,0.982,0.982,0.983,0.985,0.991,0.995,0.999,1.006,1.019,1.03,1.036,1.041,1.037,1.032,1.027,1.024,1.022,1.017,1.013,1.012,1.012,1.011,1.011,1.013,1.015,1.018,1.024,1.03,1.038,1.051,1.061,1.077,1.089,1.105,1.119,1.135,1.141,1.126,1.111,1.105,1.081,0.964,0.97,0.991,1.002,0.945,0.914,0.896,0.884,0.872,0.867,0.867,0.879,0.892,0.899,0.904,0.916,0.93,0.937,0.943,0.955,0.976,0.989,1.003,1.021,1.047,1.044,1.042,1.047,1.064,1.071,1.079,1.086,1.097,1.092,1.09,1.082,1.074,1.065,1.061,1.056,1.052,1.047,1.045];
    for (const e of document.querySelectorAll('[data-clip]')) {
      const k = Math.round((t - +e.dataset.clip) * 24);
      if (k < 0 || k > 110) continue;
      const n = Math.min(97, k + 1), src = e.src.replace(/\d{4}\.jpg$/, String(n).padStart(4, '0') + '.jpg');
      if (src !== e.src) { e.src = src; await e.decode(); }
      if (src.includes('sprout')) e.style.filter = `brightness(${(0.82 * LEVEL[n - 1]).toFixed(4)})`;
    }
  },
});
