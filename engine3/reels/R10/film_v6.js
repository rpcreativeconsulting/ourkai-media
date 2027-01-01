// R10 v6 (Jan 1, 2027): two old moon gates in snow, one unbroken move through both. Opening still only so far.
module.exports = ({ img, beat }) => ({
  length: 4,
  scenes: [{ from: 0, to: 4, html: img('gates.png')
    + '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 52%,rgba(8,9,10,.62) 66%,rgba(8,9,10,.66) 80%,rgba(8,9,10,.5) 100%)"></div>'
    + beat('Not feeling', 'the new year yet?', '', 0, 9) }],
  cover: '',
});
