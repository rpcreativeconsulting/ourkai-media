// R12 "Same day, two people". Ground: shared slate 5ddfefae, as on tile 34. Pillars 甲子 and 庚午; 子 and 午 sit opposite.
const BRANCHES = [...'子丑寅卯辰巳午未申酉戌亥'];
const CX = 540, CY = 730, R = 300;
const at = i => { const a = Math.PI / 2 + i * Math.PI / 6; return [CX + R * Math.cos(a), CY + R * Math.sin(a)]; }; // 子 (north) at the foot, clockwise
const pillar = (x, chars, name, from) => `<rect class="box" x="${x}" y="450" width="290" height="500" fill="none" stroke="#b5a98a" stroke-width="3" pathLength="1" stroke-dasharray="1" data-from="${from}"/>
  <g data-in="${from + 0.45}" data-fade=".5" font-family="Zh" font-size="138" fill="#f5efe0" text-anchor="middle"><text x="${x + 145}" y="672">${chars[0]}</text><text x="${x + 145}" y="852">${chars[1]}</text></g>
  <text data-in="${from + 0.1}" x="${x + 149}" y="1014" font-family="Mo" font-size="30" letter-spacing="7.8" fill="#b5a98a" text-anchor="middle">${name}</text>`;
const label = '<div class="k" style="position:absolute;left:0;right:0;top:366px">Same day</div>';
module.exports = ({ img, beat, endCard, coverTitle }) => ({
  length: 13,
  scenes: [
    { from: 0, to: 6.7, html: img('slate.png') + label
      + `<svg class="fill">${pillar(210, '甲子', 'YOU', -1)}${pillar(580, '庚午', 'THEM', 0.2)}
        <path id="ask" d="M500 700h80" stroke="#e3c285" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`
      + beat('You want to talk.', 'They want quiet.', 'Nobody did anything wrong.', 0, 3.2)
      + beat('Ask one thing first:', 'now, or later?', 'Then go with the answer.', 3.5, 6.5) },
    { from: 6.6, to: 10.2, html: img('slate.png')
      + `<svg class="fill"><circle cx="${CX}" cy="${CY}" r="${R - 62}" fill="none" stroke="#b5a98a" stroke-opacity=".45" stroke-width="2"/>
         ${BRANCHES.map((b, i) => { const [x, y] = at(i), on = i % 6 === 0; return `<text x="${x}" y="${y + (on ? 32 : 19)}" font-family="Zh" font-size="${on ? 88 : 52}" fill="${on ? '#f5efe0' : '#8f8772'}" text-anchor="middle">${b}</text>`; }).join('')}
         <line id="axis" x1="${CX}" y1="${CY + R - 70}" x2="${CX}" y2="${CY + R - 70}" stroke="#e3c285" stroke-width="5" stroke-linecap="round"/>
         <g font-family="Mo" font-size="30" letter-spacing="7.8" fill="#d4af6e" text-anchor="middle"><text x="${CX + 4}" y="${CY - R - 62}">THEM</text><text x="${CX + 4}" y="${CY + R + 92}">YOU</text></g></svg>`
      + beat('BaZi calls this a clash.', 'Read it as friction.', 'Not a bad match. Two different charts.', 6.9, 10.05) },
    { from: 10.0, to: 13, html: endCard(10.0, 'In ourkai, Vibes reads<br>your chart beside theirs.') },
  ],
  coverAt: 3,
  cover: img('slate.png') + label + `<svg class="fill">${pillar(210, '甲子', 'YOU', 0)}${pillar(580, '庚午', 'THEM', 0)}</svg>` + coverTitle('You want to talk.', 'They want quiet.', 1150),
  tick: t => {
    const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    for (const b of document.querySelectorAll('.box')) b.style.strokeDashoffset = 1 - ease((t - +b.dataset.from + 0.25) / 0.9);
    // The question reaches across as it is asked.
    const ask = document.getElementById('ask');
    if (ask) { ask.style.strokeDashoffset = 1 - ease((t - 3.7) / 0.8); ask.style.opacity = t < 3.7 ? 0 : 1; }
    const axis = document.getElementById('axis');
    if (axis) axis.setAttribute('y2', 960 - 460 * ease((t - 7.2) / 1.1));
  },
});
