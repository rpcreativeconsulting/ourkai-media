// R14 "Major Cold". Pictures: lone tree fe6d0f38, light on a dark sea 642a8995, sprout c6947e48.
module.exports = ({ img, beat, endCard, coverTitle }) => ({
  length: 13,
  scenes: [
    { from: 0, to: 3.7, html: img('tree.png') + beat('You’re done with winter.', 'Winter isn’t done.', 'Major Cold has begun.', 0, 3.5) },
    { from: 3.6, to: 6.9, html: img('sprout.png', 'width:2061px;height:2760px;object-fit:fill;transform:scale(1.02);inset:-840px auto auto -532px;filter:brightness(.82)')
      + '<div class="fill" style="background:linear-gradient(rgba(10,8,6,0) 56%,rgba(10,8,6,.8) 68%,rgba(10,8,6,.88))"></div>'
      + beat('Find one thing', 'already growing.', 'Today, on your way home.', 3.9, 6.75) },
    { from: 6.8, to: 10.2, html: img('sea.png') + beat('Major Cold comes last.', 'Start of Spring is next.', 'It arrives February 3, Pacific time.', 7.1, 10.05) },
    { from: 10.0, to: 13, html: endCard(10.0) },
  ],
  cover: img('tree.png') + coverTitle('You’re done', 'with winter.', 1170, 132),
});
