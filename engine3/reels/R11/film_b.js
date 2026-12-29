// R11 "Minor Cold", v4 take B (Dec 29): a tatami room and a concrete snow garden. Stills: room c33fc29f, lamp b6f49daa, morning 25cbe722.
// The picture is moved up so the daybed clears the words; the floor is mirrored at the foot.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const LIFT = 100;
  const pic = name => `<div class="fill" style="overflow:hidden;background:#0b0c0e">${
    img(name, `transform:translateY(${1920 - 2 * LIFT + LIFT - 1}px) scaleY(-1)`)}${img(name, `transform:translateY(${-LIFT}px) scale(1.02)`)}</div>`
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.5) 66%,rgba(8,9,10,.72))"></div>';
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: pic('room.png') + beat('It’s only January.', 'You’re already tired.', '', 0, 3.5) },
      { from: 3.5, to: 7.1, fade: 0.9, html: pic('lamp.png') + beat('Dim one lamp.', 'Go to bed early.', 'Tonight, just one hour earlier.', 4.0, 7.0) },
      { from: 7.0, to: 10.8, fade: 0.9, html: pic('morning.png') + beat('In winter, the classics say:', 'sleep early, wait for the sun.', 'Minor Cold began today.', 7.5, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('room.png') + coverTitle('It’s only January.', 'You’re already tired.', 1216, 100),
  };
};
