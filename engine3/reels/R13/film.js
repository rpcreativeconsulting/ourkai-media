// R13 "Born in January?". One drawing of the year: twelve months, January 1 and the sun at 315° (Start of Spring).
// Feb 3, 2027, 5:46 PM in California is Feb 4, 9:46 AM in Beijing (app engine, checked against accuracy.md).
const CX = 540, CY = 760, R = 320, START = -18;                         // Jan 1 sits 18° left of the top, so the turn sits near it
const angle = day => (START + day / 365 * 360 - 90) * Math.PI / 180;
const pt = (day, r = R) => [CX + r * Math.cos(angle(day)), CY + r * Math.sin(angle(day))].map(n => n.toFixed(1)).join(' ');
const FIRST = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], TURN = 33.74;
const night = '<div class="fill" style="background:linear-gradient(#0d1220,#141a2b 45%,#17192a 62%,#120f14)"></div>';
const ring = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#a9a58f" stroke-opacity=".55" stroke-width="2.5"/>
  ${FIRST.map((d, i) => `<path d="M${pt(d, R - 14)}L${pt(d, R + 14)}" stroke="#a9a58f" stroke-width="2.5"/>
    <text transform="translate(${pt(d + 15.2, R + 48)})" y="10" font-family="Mo" font-size="26" fill="${i ? '#8d8b7c' : '#f0d9a6'}" text-anchor="middle">${'JFMAMJJASOND'[i]}</text>`).join('')}`;
module.exports = ({ beat, endCard, coverTitle, grain }) => ({
  length: 15,
  scenes: [
    { from: 0, to: 9.6, html: night + `<svg class="fill">${ring}
        <path id="arc" d="M${pt(0)}A${R} ${R} 0 0 1 ${pt(TURN)}" fill="none" stroke="#e3c285" stroke-width="11" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>
        <g data-in="0" data-out="3.1" text-anchor="middle"><text x="${CX}" y="${CY - 4}" font-family="Mo" font-size="34" letter-spacing="8" fill="#f0d9a6">JANUARY</text><text x="${CX}" y="${CY + 54}" font-family="Ss" font-size="40" fill="#e6dec8">still the year before</text></g>
        <g data-in="3.6" data-out="6.3" text-anchor="middle"><text x="${CX + 8}" y="${CY + 14}" font-family="Ss" font-size="112" fill="#f5efe0">315°</text><text x="${CX}" y="${CY + 78}" font-family="Ss" font-size="40" fill="#e6dec8">where the sun is</text></g>
        <g data-in="6.6" data-out="9.5" text-anchor="middle"><text x="${CX}" y="${CY - 112}" font-family="Mo" font-size="26" letter-spacing="6" fill="#d4af6e">CALIFORNIA</text><text x="${CX}" y="${CY - 44}" font-family="Ss" font-size="54" fill="#f5efe0">Feb 3, 5:46 PM</text>
          <path d="M${CX - 60} ${CY}h120" stroke="#a9a58f" stroke-opacity=".6" stroke-width="2"/>
          <text x="${CX}" y="${CY + 58}" font-family="Mo" font-size="26" letter-spacing="6" fill="#d4af6e">BEIJING</text><text x="${CX}" y="${CY + 126}" font-family="Ss" font-size="54" fill="#f5efe0">Feb 4, 9:46 AM</text></g>
        <g id="sun"><circle r="30" fill="#e3c285" fill-opacity=".18"/><circle r="15" fill="#f0d9a6"/></g></svg>` + grain
      + beat('Born in January?', 'Look one year back.', 'BaZi reads you in the year before.', 0, 3.1)
      + beat('The BaZi year turns', 'at Start of Spring.', 'Not on January 1.', 3.4, 6.3)
      + beat('One moment,', 'two dates.', 'The next turn, in 2027.', 6.6, 9.4) },
    { from: 9.4, to: 12.3, html: `<div class="fill" style="background:linear-gradient(#2b2a4c,#4a3c5f 30%,#7d5a72 58%,#b98377 80%,#d9a982)"></div>${grain}
        <div class="q" style="top:520px" data-in="9.7" data-out="12.2"><div class="h" style="font-size:118px">Which year have<br><b style="color:#f6d3a4">you been reading?</b></div></div>` },
    { from: 12.1, to: 15, html: endCard(12.1) },
  ],
  cover: night + `<svg class="fill">${ring}<path d="M${pt(0)}A${R} ${R} 0 0 1 ${pt(TURN)}" fill="none" stroke="#e3c285" stroke-width="11" stroke-linecap="round"/></svg>` + grain
    + coverTitle('Born in January?', 'Look one year back.', 1190, 110),
  tick: t => {
    const sun = document.getElementById('sun');
    if (!sun) return;
    const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    // The sun starts at January 1, lights January with the hook, and reaches the turn with the second line.
    const p = 0.12 + 0.8 * ease(t / 2.6) + 0.08 * ease((t - 3.5) / 0.9), a = (-18 + 33.74 * p / 365 * 360 - 90) * Math.PI / 180;
    document.getElementById('arc').style.strokeDashoffset = 1 - p;
    sun.setAttribute('transform', `translate(${540 + 320 * Math.cos(a)} ${760 + 320 * Math.sin(a)})`);
  },
});
