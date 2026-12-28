// R15 "One way around". Pictures: river hitting a boulder b936fc2e, water sliding around it ff7ceda9, canyon f4ad7138.
module.exports = ({ img, beat, endCard, coverTitle }) => {
  const shade = '<div class="fill" style="background:linear-gradient(rgba(8,9,10,0) 50%,rgba(8,9,10,.5) 66%,rgba(8,9,10,.62))"></div>';
  return {
    length: 14,
    scenes: [
      { from: 0, to: 3.8, html: img('push.png') + shade + beat('You’ve pushed all year.', 'It still hasn’t moved.', '', 0, 3.6) },
      { from: 3.7, to: 7.3, html: img('around.png') + shade + beat('Stop pushing, once.', 'Find one way around.', 'Ask someone else. Try another day.', 4.0, 7.15) },
      { from: 7.2, to: 11, html: img('canyon.png') + shade + beat('That’s how Water works.', 'It’s soft. It cuts canyons.', 'Water, one of the five elements.', 7.5, 10.85) },
      { from: 10.8, to: 14, html: endCard(10.8) },
    ],
    cover: img('push.png') + shade + coverTitle('You’ve pushed', 'all year.', 1130, 132),
  };
};
