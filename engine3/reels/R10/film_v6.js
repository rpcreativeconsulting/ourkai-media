// R10 v6 (Jan 1, 2027): two old moon gates in snow, one unbroken move through both.
// Clip 1 (m_g1, 98ad1a5d): gates.png 4f24aa95 to court.png b67d7b24. Clip 2 (second gate) not made yet; the film ends with clip 1 for now.
module.exports = ({ img, beat }) => ({
  length: 5.04,
  scenes: [{ from: 0, to: 9, html: img('m_g1/0001.jpg').replace('<img ', '<img data-clip="0" ')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.6) 65%,rgba(8,9,10,.62) 80%,rgba(8,9,10,.45) 100%)"></div>'
    + beat('Not feeling', 'the new year yet?', '', 0, 2.5) + beat('In BaZi,', 'it hasn’t started.', '', 2.6, 9) }],
  cover: '',
  tick: async t => {
    for (const e of document.querySelectorAll('[data-clip]')) {
      const k = Math.round((t - +e.dataset.clip) * 24);
      if (k < 0 || k > 140) continue;
      const src = e.src.replace(/\d{4}\.jpg$/, String(Math.min(121, k + 1)).padStart(4, '0') + '.jpg');
      if (src !== e.src) { e.src = src; await e.decode(); }
    }
  },
});
