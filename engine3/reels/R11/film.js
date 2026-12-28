// R11 "Minor Cold". Pictures: house 0f9a7cfb, lamp clip 1b3c012c (as frames lamp/0001.jpg on), horizon 4d81d098.
module.exports = ({ img, beat, endCard, coverTitle }) => ({
  length: 12,
  scenes: [
    { from: 0, to: 3.1, html: img('house.png', 'filter:brightness(.72) saturate(.85)') + '<canvas id="snow" class="fill" width="1080" height="1920"></canvas>'
      + beat('Everyone’s starting fresh.', 'You want to stay in.', 'You’ve had this January before.', 0, 3.0) },
    { from: 3.0, to: 6.1, html: img('lamp/0001.jpg').replace('<img ', '<img id="lamp" ')
      + beat('Write one plan down.', 'Then close the book.', 'Tonight. It can wait for spring.', 3.25, 5.95) },
    { from: 6.0, to: 8.9, html: img('horizon.png')
      + beat('The classics call winter', 'a time to store.', 'Minor Cold began today. It’s not just you.', 6.25, 8.8) },
    { from: 8.7, to: 12, html: endCard(8.7) },
  ],
  cover: img('house.png', 'filter:brightness(.72) saturate(.85)') + '<canvas id="snow" class="fill" width="1080" height="1920"></canvas>'
    + coverTitle('You want', 'to stay in.', 1180, 132),
  tick: async t => {
    const lamp = document.getElementById('lamp');
    if (lamp && t >= 3 && t < 6.7) {
      const n = Math.min(121, 1 + Math.round((t - 3) * 24)), src = lamp.src.replace(/\d{4}\.jpg$/, String(n).padStart(4, '0') + '.jpg');
      if (src !== lamp.src) { lamp.src = src; await lamp.decode(); }
    }
    const c = document.getElementById('snow');
    if (!c || t > 3.7) return;
    // Light snow, no wind to speak of: far flakes small and slow, near flakes larger, softer and fainter.
    let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const g = c.getContext('2d'); g.clearRect(0, 0, 1080, 1920);
    for (let i = 0; i < 230; i++) {
      const d = r() ** 2.2, x0 = r() * 1200 - 60, y0 = r() * 1980, sway = r() * 6.28, turn = 0.5 + r() * 0.5;
      const y = (y0 + t * (55 + 120 * d)) % 1980 - 30, x = x0 + Math.sin(sway + t * turn) * (6 + 16 * d) + t * 8;
      const size = 1.5 + 6 * d, a = 0.62 - 0.34 * d;
      const s = g.createRadialGradient(x, y, 0, x, y, size * 1.6);
      s.addColorStop(0, `rgba(226,234,250,${a})`); s.addColorStop(0.45, `rgba(226,234,250,${a * 0.6})`); s.addColorStop(1, 'rgba(226,234,250,0)');
      g.fillStyle = s; g.fillRect(x - size * 2, y - size * 2, size * 4, size * 4);
    }
  },
});
