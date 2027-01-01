// R10 v6 (Jan 1, 2027): two old moon gates in snow, one unbroken move through both, from winter into spring.
// Clip 1 (m_g1, 98ad1a5d): gates.png 4f24aa95 to court.png b67d7b24. Clip 2 (m_g2, e2da93cc): clip 1's last frame to spring.png 953d0dd1.
// Clip 2 opens on clip 1's last frame; join.py evens out speed and color there (m_g2j, 117 frames), so the cut doesn't show.
const clip = (img, dir, at) => img(dir + '/0001.jpg').replace('<img ', `<img data-clip="${at}" `);
const shade = '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.6) 65%,rgba(8,9,10,.62) 80%,rgba(8,9,10,.45) 100%)"></div>';
const J = 121 / 24;
module.exports = ({ img, beat, endCard, coverTitle }) => ({
  length: 14,
  scenes: [
    { from: 0, to: J, html: clip(img, 'm_g1', 0) },
    { from: J - 0.001, to: 11, fade: 0.001, html: clip(img, 'm_g2j', J) },
    { from: 0, to: 11, html: shade + beat('Not feeling', 'the new year yet?', '', 0, 2.5)
      + beat('In BaZi,', 'it hasn’t started.', '', 2.6, 6.2)
      + beat('It starts February 3.', 'You’ve still got time.', '', 6.5, 10.4) },
    { from: 10.3, to: 99, fade: 0.6, html: endCard(10.4) },
  ],
  cover: img('gates.png') + shade + coverTitle('Not feeling', 'the new year yet?', 1180, 112),
  tick: async t => {
    for (const e of document.querySelectorAll('[data-clip]')) {
      const k = Math.round((t - +e.dataset.clip) * 24);
      if (k < 0 || k > 145) continue;
      const src = e.src.replace(/\d{4}\.jpg$/, String(Math.min(/m_g2j/.test(e.src) ? 117 : 121, k + 1)).padStart(4, '0') + '.jpg');
      if (src !== e.src) { e.src = src; await e.decode(); }
    }
  },
});
