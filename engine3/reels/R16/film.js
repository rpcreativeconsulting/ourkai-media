// R16 "Ever walk into a room and feel off?" (post 31 as a Reel). Clips, as frames <name>/0001.jpg on:
// chair 3352a24e, turned c4b0e59f, house 0e34880a. The cuts sit on the track's bars: 3.1, 7.7 and 12.35 s.
// Stills in R16/frames (copy as off.png, moved.png, plan.png into the src dir). Runway: off 4270a506, moved 4756b219
// (off with only the chair turned to the view), plan f7562259 (the same house from outside).
// off and moved are moved up 175 of 2720 px (floor mirrored at the foot) so the chair clears the words.
// The plan sits straight above the house at the same width: stone wings, glass front, center door, porch posts, steps
// and hearth line up with the photo. The gold lines split it into the eight directions. No north is claimed.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const lift = 'filter:brightness(1.12)';
  const clip = (name, from, style) => img(name + '/0001.jpg', style).replace('<img ', `<img data-clip="${from}" `);
  const shade = '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 54%,rgba(8,9,10,.45) 68%,rgba(8,9,10,.6))"></div>';
  // House: 794 x 260, center (540, 510). Sectors are the eight 45-degree directions, measured from the center.
  const spokes = [22.5, 67.5, 112.5, 157.5].map(a => {
    const r = a * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), k = Math.min(397 / Math.abs(dx), 130 / Math.abs(dy));
    return `<line x1="${540 - dx * k}" y1="${510 - dy * k}" x2="${540 + dx * k}" y2="${510 + dy * k}"/>`;
  }).join('');
  const posts = [133, 253, 367, 481, 597, 711, 826, 946].map(x => `<rect x="${x - 4}" y="684" width="8" height="8" fill="#f5efe0"/>`).join('');
  const plan = `<svg class="fill" viewBox="0 0 1080 1920" fill="none">
    <g data-in="8.0" data-fade="0.8"><g stroke="#f5efe0" stroke-width="2" opacity=".75">
      <path d="M265 380H143V640H265M817 380H937V640H817" stroke-width="6"/>
      <path d="M265 377H817M265 383H817M265 637H492M265 643H492M590 637H817M590 643H817"/>
      <path d="M492 632H545M537 648H590"/>
      <rect x="675" y="462" width="36" height="96"/>
      <path d="M70 640V700H1010V640M480 700V724H600V700M480 712H600" stroke-width="1.5"/>
      ${posts}</g></g>
    <g data-in="9.4" data-fade="0.8"><g stroke="#e3c285" stroke-width="2.5" opacity=".95">${spokes}<circle cx="540" cy="510" r="6" fill="#e3c285"/></g></g>
  </svg>`;
  return {
    length: 17,
    scenes: [
      { from: 0, to: 3.15, html: clip('chair', 0, lift) + shade + beat('Ever walk into a room', 'and feel off?', '', 0, 3.1) },
      { from: 3.05, to: 7.75, fade: 0.3, html: clip('turned', 3.05, lift) + shade + beat('Stand in the doorway.', 'Move the first thing you see.', 'Tonight, just that one thing.', 3.3, 7.65) },
      { from: 7.6, to: 12.4, html: clip('house', 7.6, 'filter:brightness(1.12)') + shade + plan + beat('Feng Shui reads what you see,', 'and what you can’t.', 'The room, and its directions.', 7.8, 12.3) },
      { from: 12.25, to: 17, html: endCard(12.25, 'In ourkai, you explore<br>the Feng Shui of your own home.') },
    ],
    cover: img('off.png', lift) + shade + coverTitle('Ever walk into a room', 'and feel off?', 1216, 100),
    tick: async t => {
      for (const e of document.querySelectorAll('[data-clip]')) {
        const at = t - +e.dataset.clip;
        if (at < 0 || at > 5.5) continue;
        const src = e.src.replace(/\d{4}\.jpg$/, String(Math.min(120, 1 + Math.round(at * 24))).padStart(4, '0') + '.jpg');
        if (src !== e.src) { e.src = src; await e.decode(); }
      }
    },
  };
};
