"""R08 "Do you know what time you were born?" Birth hour, Wed Dec 16, 2026 (proposed).
Type cards (transparent, scrim + card, R04 layout) and the end card still.
Run: OURKAI_WORK=<scratch> python3 cards.py   -> $OURKAI_WORK/reels/R08/cards/{o1,o2,o3,end}.png"""
import os, sys
ENG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, ENG)
from cardlib import card, page, check_fonts, SCRIM
from playwright.sync_api import sync_playwright
OUT = os.path.join(os.environ.get('OURKAI_WORK', '/home/claude/work'), 'reels', 'R08', 'cards')
os.makedirs(OUT, exist_ok=True)
svg = open(os.path.join(ENG, 'lockup.svg')).read().split('?>', 1)[1].replace('<svg ', "<svg style='width:700px;height:auto;display:block' ")
CARDS = {
 'o1': SCRIM + card(True, bottom=470, kicker='BaZi &middot; The hour pillar', head='Do you know what time<br>you were born?', hm=True),
 'o2': SCRIM + card(True, bottom=470, head='Your birth hour holds<br>your inner life.', hm=True, body='How you think.', accent='How you see the world.'),
 'o3': SCRIM + card(True, bottom=470, head='What you plant<br>for later.', hm=True, body='How you invest.', accent='Your bond with your children.'),
 'o4': SCRIM + card(True, bottom=300, head="Don't know your hour?", hm=True, body='Ask someone', accent='who was there.'),
}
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
