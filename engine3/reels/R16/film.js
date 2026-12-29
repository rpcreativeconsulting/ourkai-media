// R16 "Ever walk into a room and feel off?" (post 31 as a Reel). STORYBOARD: stills only, no clips yet.
// Stills in R16/frames (copy as off.png, moved.png, plan.png into the src dir). Runway: off 4270a506, moved 4756b219
// (off with only the chair turned to the view), plan f7562259 (the same house from outside).
// off and moved are moved up 175 of 2720 px (floor mirrored at the foot) so the chair clears the words.
// The plan sits straight above the house at the same width: stone wings, glass front, center door, porch posts, steps
// and hearth line up with the photo. The gold lines split it into the eight directions. No north is claimed.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const lift = 'filter:brightness(1.12)';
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
    length: 16,
    scenes: [
      { from: 0, to: 3.9, html: img('off.png', lift) + shade + beat('Ever walk into a room', 'and feel off?', '', 0, 3.8) },
      { from: 3.75, to: 7.7, html: img('moved.png', lift) + shade + beat('Stand in the doorway.', 'Move the first thing you see.', 'Tonight, just that one thing.', 3.95, 7.6) },
      { from: 7.55, to: 12.1, html: img('plan.png', 'filter:brightness(1.12)') + shade + plan + beat('Feng Shui reads what you see,', 'and what you can’t.', 'The room, and its directions.', 7.75, 12.0) },
      { from: 11.95, to: 16, html: endCard(11.95, 'In ourkai, you explore<br>the Feng Shui of your own home.') },
    ],
    cover: img('off.png', lift) + shade + coverTitle('Ever walk into a room', 'and feel off?', 1216, 100),
  };
};
