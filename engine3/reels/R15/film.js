// R15 "One way around". Clips, as frames <name>/0001.jpg on: river hitting a boulder 51736f0f, water sliding
// around a rock b26521bc, canyon e72a64f7. Stills they start from: b936fc2e, ff7ceda9, f4ad7138.
// The cuts sit on the track's chord changes: 3.35, 6.7 and 10.05 s.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const shade = '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 50%,rgba(8,9,10,.5) 66%,rgba(8,9,10,.62))"></div>';
  const clip = (name, from) => img(name + '/0001.jpg').replace('<img ', `<img data-clip="${from}" `) + shade;
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.4, html: clip('push', 0) + beat('You’ve pushed all year.', 'It still hasn’t moved.', '', 0, 3.3) },
      { from: 3.25, to: 6.75, html: clip('around', 3.25) + beat('Stop pushing, once.', 'Find one way around.', 'Ask someone else. Try another day.', 3.45, 6.65) },
      { from: 6.6, to: 10.1, html: clip('canyon', 6.6) + beat('That’s how Water works.', 'It’s soft. It cuts canyons.', 'Water, one of the five elements.', 6.8, 10.0) },
      { from: 9.95, to: 14, html: endCard(9.95) },
    ],
    cover: img('push.png') + shade + coverTitle('You’ve pushed', 'all year.', 1130, 132),
    tick: async t => {
      for (const e of document.querySelectorAll('[data-clip]')) {
        const at = t - +e.dataset.clip;
        if (at < 0 || at > 4.1) continue;
        const src = e.src.replace(/\d{4}\.jpg$/, String(1 + Math.round(at * 24)).padStart(4, '0') + '.jpg');
        if (src !== e.src) { e.src = src; await e.decode(); }
      }
    },
  };
};
