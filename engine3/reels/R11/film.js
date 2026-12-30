// R11 "Minor Cold", v6 STORYBOARD (Dec 29): one person, one modern bedroom, one locked camera, three times of day. No video before Ryan's yes.
// Stills: dusk 04651ec7, night dd9cce70 (same frame with the lamp brighter: 5007379d), morn 57cbb8b9. The room lines up in all three, so the cuts can dissolve in place.
// The picture sits 70 px higher than the frame so the stool, hand and boots clear the words; the shade hides the gap at the bottom.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const pic = name => '<div class="fill" style="background:#08090a"></div>' + img(name, 'transform:translateY(-70px) scale(1.02)')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 58%,rgba(8,9,10,.6) 68%,rgba(8,9,10,.82) 82%,#08090a 95%)"></div>';
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: pic('dusk.png') + beat('It’s only January.', 'You’re already tired.', '', 0, 3.5) },
      { from: 3.5, to: 7.1, fade: 0.9, html: pic('night.png') + beat('Dim one lamp.', 'Go to bed early.', 'Tonight, just one hour earlier.', 4.0, 7.0) },
      { from: 7.0, to: 10.8, fade: 0.9, html: pic('morn.png') + beat('In winter, the classics say:', 'sleep early, wait for the sun.', 'Minor Cold began today.', 7.5, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: pic('dusk.png') + coverTitle('It’s only January.', 'You’re already tired.', 1216, 100),
  };
};
