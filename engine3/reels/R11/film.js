// R11 "Minor Cold", v9 STORYBOARD (Dec 30): made for Ryan's copy. One old Japanese house on a snowy night. No video before Ryan's yes.
// Stills: shoes 59be5438, write2 cd14a71a (handwriting blurred so it can't be read), plum 4bfe635b.
// 1 new running shoes left at the open door, socked feet walk back in · 2 one line written by the paper lamp · 3 a bare plum branch in the snow, buds shut, seen from inside the house.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  // The pictures are enlarged a little from the bottom edge so shoes, hands and the paper screen clear the words.
  const pic = (name, scale = 1, x = 50, k = 0.34) => img(name, 'transform-origin:' + x + '% 100%;transform:scale(' + scale + ')')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 48%,rgba(8,9,10,' + k + ') 64%,rgba(8,9,10,' + k + ') 80%,rgba(8,9,10,.4) 100%)"></div>';
  const shoes = pic('shoes.png', 1.15, 45), write = pic('write2.png', 1.06), plum = pic('plum.png', 1.13, 100, 0.42);
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.6, html: shoes + beat('Everyone’s starting fresh.', 'You want to stay in.', 'You’ve had this January before.', 0, 3.5) },
      { from: 3.5, to: 7.1, html: write + beat('Write one plan down.', 'It can wait for spring.', 'Tonight.', 3.8, 7.0) },
      { from: 7.0, to: 10.8, html: plum + beat('The classics call winter', 'a time to store.', 'Minor Cold began today. It’s not just you.', 7.3, 10.7) },
      { from: 10.6, to: 14, html: endCard(10.6) },
    ],
    cover: shoes + coverTitle('You want', 'to stay in.', 1180, 132),
  };
};
