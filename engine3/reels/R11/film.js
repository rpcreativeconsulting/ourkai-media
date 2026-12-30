// R11 "Minor Cold", v7 STORYBOARD (Dec 29, SET ASIDE: Ryan chose the "starting fresh" copy, these words and pictures do not fit it): one paper lamp, one locked camera. It burns low, a hand turns it off, the morning sun lights the paper. No video before Ryan's yes.
// Stills: lamp_low 76b5f788, lamp_hand 8a9d4a6d, lamp_sun e44762eb. The lamp lines up in all three, so the cuts can dissolve in place.
// Each still is raised 230 px so the hand clears the words, and its last strip of wood is stretched down to fill the frame (_up.png):
// crop 1530x2300 from y 326, then rows 2626 to 2720 scaled to 420 px, stacked.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const pic = (name, k = 0.3) => '<div class="fill" style="background:#08090a"></div>' + img(name, '')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 58%,rgba(8,9,10,' + k + ') 65%,rgba(8,9,10,' + k + ') 80%,rgba(8,9,10,.6) 100%)"></div>';
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: pic('lamp_low_up.png') + beat('It’s only January.', 'You’re already tired.', '', 0, 3.5) },
      { from: 3.5, to: 7.1, fade: 0.9, html: pic('lamp_hand_up.png') + beat('Dim one lamp.', 'Go to bed early.', 'Tonight, just one hour earlier.', 4.0, 7.0) },
      { from: 7.0, to: 10.8, fade: 0.9, html: pic('lamp_sun_up.png', 0.5) + beat('In winter, the classics say:', 'sleep early, wait for the sun.', 'Minor Cold began today.', 7.5, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('lamp_low_up.png') + coverTitle('It’s only January.', 'You’re already tired.', 1216, 100),
  };
};
