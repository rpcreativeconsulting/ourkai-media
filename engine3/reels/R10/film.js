// R10 "Two fresh starts", v4 (Dec 29): the modern house is January 1, the old temple is Start of Spring.
// Same words and music (snd/music_v3.mp3, 21.03 s) as v3. Stills: pond 8c3da251, first 0d4338d8, second b2a5559c, pondsun 9ee666ec.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const pic = (name, lift = 0, dark = .55) => `<div class="fill" style="overflow:hidden;background:#0b0c0e">${
    lift ? img(name, `transform:translateY(${1919 - lift}px) scaleY(-1)`) : ''}${img(name, `transform:translateY(${-lift}px) scale(1.02)`)}</div>`
    + `<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 54%,rgba(8,9,10,${dark}) 66%,rgba(8,9,10,.78))"></div>`;
  return {
    length: 21.03,
    scenes: [
      { from: 0, to: 3.6, html: pic('pond.png', 0, .2) + beat('You get two', 'fresh starts this winter.', '', 0, 3.2) },
      { from: 3.1, to: 8.1, html: pic('first.png', 140) + beat('The first is on', 'January 1.', 'When the calendar turns.', 3.5, 7.5) },
      { from: 7.5, to: 12.5, fade: 0.6, html: pic('second.png', 0, .72) + beat('The second is on', 'February 3.', 'Start of Spring. When a BaZi year begins.', 8.0, 11.9) },
      { from: 11.9, to: 17.2, fade: 0.6, html: pic('pondsun.png', 0, .4) + beat('What will you', 'begin twice?', 'Small now. For real in February.', 12.3, 16.7) },
      { from: 16.6, to: 21.03, html: endCard(16.6) },
    ],
    cover: pic('pond.png', 0, .2) + coverTitle('Two', 'fresh starts.'),
  };
};
