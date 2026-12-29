// R11 "Minor Cold", v5 (Dec 29): one old Japanese inn room, dusk, night, morning. Stills: inn efe5e687, innnight 23bc574d, innmorn 206b8067.
// The picture is enlarged from its lower left corner so the futon clears the words. No mirrored floor: the mat edges would kink.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const pic = name => `<div class="fill" style="overflow:hidden;background:#0b0c0e">${
    img(name, 'transform-origin:0 100%;transform:scale(1.15)')}</div>`
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.5) 66%,rgba(8,9,10,.72))"></div>';
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: pic('inn.png') + beat('It’s only January.', 'You’re already tired.', '', 0, 3.5) },
      { from: 3.5, to: 7.1, fade: 0.9, html: pic('innnight.png') + beat('Dim one lamp.', 'Go to bed early.', 'Tonight, just one hour earlier.', 4.0, 7.0) },
      { from: 7.0, to: 10.8, fade: 0.9, html: pic('innmorn.png') + beat('In winter, the classics say:', 'sleep early, wait for the sun.', 'Minor Cold began today.', 7.5, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('inn.png') + coverTitle('It’s only January.', 'You’re already tired.', 1216, 100),
  };
};
