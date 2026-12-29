// R10 "Two fresh starts", v5 (Dec 29): one real-looking place per picture. Old temple roofs, a plain modern room for January 1, an old courtyard for Start of Spring.
// Same words and music (snd/music_v3.mp3, 21.03 s) as v3. Stills: roofs 724bcd8c, home a7fb4466, plum c4f53d78, roofsun f71435d6.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const pic = (name, lift = 0, dark = .55, from = 54) => `<div class="fill" style="overflow:hidden;background:#0b0c0e">${
    lift ? img(name, `transform:translateY(${1919 - lift}px) scaleY(-1)`) : ''}${img(name, `transform:translateY(${-lift}px) scale(1.02)`)}</div>`
    + `<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) ${from}%,rgba(8,9,10,${dark}) 66%,rgba(8,9,10,.78))"></div>`;
  return {
    length: 21.03,
    scenes: [
      { from: 0, to: 3.6, html: pic('roofs.png', 0, .7, 48) + beat('You get two', 'fresh starts this winter.', '', 0, 3.2) },
      { from: 3.1, to: 8.1, html: pic('home.png') + beat('The first is on', 'January 1.', 'When the calendar turns.', 3.5, 7.5) },
      { from: 7.5, to: 12.5, fade: 0.6, html: pic('plum.png', 0, .72) + beat('The second is on', 'February 3.', 'Start of Spring. When a BaZi year begins.', 8.0, 11.9) },
      { from: 11.9, to: 17.2, fade: 0.6, html: pic('roofsun.png', 0, .7, 48) + beat('What will you', 'begin twice?', 'Small now. For real in February.', 12.3, 16.7) },
      { from: 16.6, to: 21.03, html: endCard(16.6) },
    ],
    cover: pic('roofs.png', 0, .7, 48) + coverTitle('Two', 'fresh starts.'),
  };
};
