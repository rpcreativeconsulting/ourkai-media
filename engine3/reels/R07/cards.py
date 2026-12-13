"""R07 "Tonight is the longest night of the year." Winter Solstice, Mon Dec 21, 2026 (at or after 12:50 PM PT).
Type cards (transparent, scrim + card, R04 layout) and the end card still.
Run: OURKAI_WORK=<scratch> python3 cards.py   -> $OURKAI_WORK/reels/R07/cards/{o1,o2,o3,end}.png"""
import os, sys
_HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(_HERE, '..'))
from cardlib import card, page, check_fonts, SCRIM
from playwright.sync_api import sync_playwright
OUT = os.path.join(os.environ.get('OURKAI_WORK', '/home/claude/work'), 'reels', 'R07', 'cards')
os.makedirs(OUT, exist_ok=True)
svg = open(os.path.join(_HERE, '..', 'lockup.svg')).read().split('?>', 1)[1].replace('<svg ', "<svg style='width:700px;height:auto;display:block' ")
CARDS = {
 'o1': SCRIM + card(True, bottom=470, kicker='Dec 21 &middot; Winter Solstice', head='Tonight is the longest<br>night of the year.', hm=True),
 'o2': SCRIM + card(True, bottom=470, head='From here,<br>the light returns.', hm=True, body='The dark has peaked.', accent='It turns today.'),
 'o3': SCRIM + card(True, bottom=470, head='Same sky. A different<br>winter for everyone.', hm=True, body='What it asks of you', accent='depends on your chart.'),
}
# End card: the official lockup on near-black, no glow, with the site under it (Ryan, Dec 13: the site carries the app's status).
END = (f'<div style="position:absolute;inset:0;background:#0e0d0b"></div><div style="position:absolute;left:190px;top:560px;width:700px">{svg}</div>'
       "<div style=\"position:absolute;left:0;right:0;top:1330px;text-align:center;font-family:'oK Mono';font-weight:500;font-size:30px;letter-spacing:.26em;text-transform:uppercase;color:#d4af6e\">ourkai.io</div>")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    for k, v in CARDS.items():
        f = f'{OUT}/{k}.html'; open(f, 'w').write(page(v)); pg.goto(f'file://{f}'); check_fonts(pg); pg.screenshot(path=f'{OUT}/{k}.png', omit_background=True)
    f = f'{OUT}/end.html'; open(f, 'w').write(page(END)); pg.goto(f'file://{f}'); check_fonts(pg); pg.screenshot(path=f'{OUT}/end.png')
    b.close()
print('cards ok')
