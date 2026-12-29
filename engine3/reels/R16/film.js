// R16 "Ever walk into a room and feel off?" (post 31 as a Reel). STORYBOARD: stills only, no clips yet.
// Stills in R16/frames (copy as off.png, moved.png, plan.png into the src dir). Runway: off 38f07ce9, moved fe1ca186 (off with the chair taken out), plan d0f8e132 moved up 110 px.
// The plan is drawn from the room in the photo: door at the bottom (where we stand), window on the far wall left of
// centre, sofa and lamp on the right wall. The gold lines split it into the eight directions.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const lift = 'filter:brightness(1.35)';
  const shade = '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 54%,rgba(8,9,10,.45) 68%,rgba(8,9,10,.6))"></div>';
  // Room: 280 x 350, centre (540, 465). Sectors are the eight 45-degree directions, measured from the centre.
  const spokes = [22.5, 67.5, 112.5, 157.5].map(a => {
    const r = a * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), k = Math.min(140 / Math.abs(dx), 175 / Math.abs(dy));
    return `<line x1="${540 - dx * k}" y1="${465 - dy * k}" x2="${540 + dx * k}" y2="${465 + dy * k}"/>`;
  }).join('');
  const plan = `<svg class="fill" viewBox="0 0 1080 1920" fill="none"><g transform="translate(540 280) scale(.86) translate(-540 -285)">
    <g data-in="8.0" data-fade="0.8"><g stroke="#f5efe0" stroke-width="3" opacity=".7">
      <path d="M505 640H400V290H450M530 290H680V640H575"/>
      <path d="M450 285H530M450 295H530" stroke-width="2"/>
      <path d="M575 640V570A70 70 0 0 0 505 640" stroke-width="2"/>
      <path d="M676 350H628V480H676M664 350V480M628 415H664" stroke-width="2"/>
      <circle cx="660" cy="325" r="11" stroke-width="2"/></g></g>
    <g data-in="9.4" data-fade="0.8"><g stroke="#e3c285" stroke-width="2.5" opacity=".95">${spokes}<circle cx="540" cy="465" r="6" fill="#e3c285"/></g></g></g>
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
