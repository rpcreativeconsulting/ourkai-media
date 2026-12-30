// R11 "Minor Cold", v9 (Dec 30): made for Ryan's copy. One old Japanese house on a snowy night.
// 1 new running shoes left at the open door, socked feet walk back in · 2 one line written by the paper lamp · 3 a bare plum branch in the snow, buds shut.
// Clips shoes 99f3c742, plum 9b402fbb, write 338f728a (from 0.7 s in; the line of handwriting is softened: crops 126x64 at 516,684 and, from 1.08 s, 44x64 at 640,674, gblur 1.1 then unsharp 13:13:2.5). Stills: shoes 59be5438, write2 cd14a71a (handwriting blurred so it can't be read), plum 4bfe635b. Clips: 5 s of frames in m_<name>/0001.jpg on.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  // The pictures are enlarged a little from the bottom edge so shoes, hands and the paper screen clear the words.
  const pic = (name, scale = 1, x = 50, k = 0.34) => img(name, 'transform-origin:' + x + '% 100%;transform:scale(' + scale + ')')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 48%,rgba(8,9,10,' + k + ') 64%,rgba(8,9,10,' + k + ') 80%,rgba(8,9,10,.4) 100%)"></div>';
  const clip = (name, at, ...look) => pic('m_' + name + '/0001.jpg', ...look).replace('<img ', `<img data-clip="${at}" `);
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: clip('shoes', 0, 1.15, 45) + beat('Everyone’s starting fresh.', 'You want to stay in.', 'You’ve had this January before.', 0, 3.5) },
      { from: 3.5, to: 7.1, html: clip('write', 2.8, 1.06) + beat('Tonight, write one plan down.', 'It can wait for spring.', '', 3.8, 7.0) },
      { from: 7.0, to: 10.8, html: clip('plum', 7.0, 1.16, 100, 0.42) + beat('The classics call winter', 'a time to store.', 'Minor Cold began today. It’s not just you.', 7.3, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('shoes.png', 1.15, 45) + coverTitle('You want', 'to stay in.', 1180, 132),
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
