// ON HOLD (Dec 29): not cut, waiting on Ryan. Clips: inn 3c5395fc, innnight 8bc43bef, innmorn ce5bed86. Music takes, none chosen: 03c044eb, 1b86549d, 3d89b2e3.
// R11 "Minor Cold", v5 (Dec 29): one old Japanese inn room, dusk, night, morning. Stills: inn efe5e687, innnight 23bc574d, innmorn 206b8067.
// The picture is enlarged from its lower left corner so the futon clears the words. No mirrored floor: the mat edges would kink.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const dress = pic => `<div class="fill" style="overflow:hidden;background:#0b0c0e">${pic}</div>`
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.5) 66%,rgba(8,9,10,.72))"></div>';
  const still = name => img(name, 'transform-origin:0 100%;transform:scale(1.15)');
  const pic = name => dress(still(name));
  // Clips are 5 s of frames in m_<name>/0001.jpg on.
  const clip = (name, at) => dress(still(`m_${name}/0001.jpg`).replace('<img ', `<img data-clip="${at}" `));
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: clip('inn', 0) + beat('It’s only January.', 'You’re already tired.', '', 0, 3.5) },
      { from: 3.5, to: 7.1, fade: 0.9, html: clip('innnight', 3.5) + beat('Dim one lamp.', 'Go to bed early.', 'Tonight, just one hour earlier.', 4.0, 7.0) },
      { from: 7.0, to: 10.8, fade: 0.9, html: clip('innmorn', 7.0) + beat('In winter, the classics say:', 'sleep early, wait for the sun.', 'Minor Cold began today.', 7.5, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('inn.png') + coverTitle('It’s only January.', 'You’re already tired.', 1216, 100),
    tick: async t => {
      for (const e of document.querySelectorAll('[data-clip]')) {
        const k = Math.round((t - +e.dataset.clip) * 24);
        if (k < 0 || k > 140) continue;
        const src = e.src.replace(/\d{4}\.jpg$/, String(Math.min(120, k + 1)).padStart(4, '0') + '.jpg');
        if (src !== e.src) { e.src = src; await e.decode(); }
      }
    },
  };
};
