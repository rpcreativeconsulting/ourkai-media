"""Grid 3 (posts 19-27) · APPROVED by Ryan, Nov 20, 2026.

Yin grid: dark center and corners, light side squares. Chapters: 5 · The Cosmic Trinity (Yang,
light squares) and 6 · Self: BaZi (Yin, dark squares); center 人 · Self.

Layout on the profile (Lo Shu, newest top left):
    24 · 4 SE   19 · 9 S    25 · 2 SW
    20 · 3 E    23 · 5 C    21 · 7 W
    26 · 8 NE   22 · 1 N    27 · 6 NW
Fill (posting) order: 27, 22, 26, 21, 23, 20, 25, 19, 24.

Revisions
- Nov 20: four rounds of photo options (A-D) reviewed; Ryan approved 24 the match catching (fire, chosen over the water drop), 19 moon gate,
  25 frost crystal, 20 tea table. Center 23 moved off the shared slate (the bottom of the grid read
  as one grey) to stepping stones over black water. Unpicked options are logged in the matrix
  Assets sheet as Available.
- Nov 23: center 23 changed to a thumbprint in dark clay (an image that stands for "you"); post 22 rewritten from
  "Which realm do you ignore?" to "Three kinds of qi move your day." (people feel the three qi without knowing them).
- Nov 25: Day Master names set by Ryan Nov 24 applied to post 27 and post 26 cover and slides (The Great Tree, The Soil, The Axe); post 27 cta "Save this" (mid tier).
- Dec 9 (Ryan): post 26 cover and slides name the stems (Jiǎ … Guǐ), not the pictures; 22's comment line and the slide-5 'link in bio' lines removed.
- Dec 10 (Ryan): post 26 slides 2-5 rebuilt: the stems as ten moments in nature, one year of a growing thing (Book of Han, Hanshu 21). Cover unchanged.
- Dec 9 (Ryan): no more "Save this" or send-to-a-friend asks on tiles or in captions; post 27's SAVE THIS line removed.
- Dec 9 (Ryan): post 27 sub rewritten to name the stems, not the pictures ("The Great Tree, the Rain" read as what a Day Master is; the image is one way in). "Coming soon to the app" dropped.
- Nov 25: post 25 accent changed from "and what you leave behind." to "your later years and your children." (classical hour-pillar map; the money and investing lines had no source).
- Nov 23: post 25 rewritten from "Not your sun sign. Your own chart." to "Do you know your birth hour?" (Bǐng is The Sun in our own
  system, and the feed never talks other systems down). The hour pillar: inner life, how you see the world, how you
  invest, legacy, children (Ryan's definition; see the depth reference glossary). Image changed from the frost crystal
  (retired) to a dandelion at night: what you leave behind.
- Nov 23: post 21 slides 2-5 built (SLIDES: one per realm in the app's words and colours, then the three circles). 
- Nov 23: post 26 slides 2-5 built (SLIDES26: what a Day Master is, the Yang five, the Yin five, which are you).
"""
import os as _os
_HERE = _os.path.dirname(_os.path.abspath(__file__))
WORK = _os.environ.get('OURKAI_WORK', '/home/claude/work')

BACKGROUNDS = {
    'match':          '6595c52e-6cfc-465a-9c59-4c8b92e4452e',  # 24 · a match the instant it catches
    'moongate':       'aedc6398-e3b1-4cce-ac60-a4a40731a2aa',  # 19 · moon gate in pale plaster framing a dawn sky
    'dandelion':      'da73d831-a859-4ea1-b42d-fae9cfcb419c',  # 25 · dandelion at night, seeds lifting away, gold side light (shifted down 200 px, top row extended, so no seed touches the text)
    'teatable':       '08058c9b-6569-4d24-8cc9-8900b5f8c4f7',  # 20 · low tea table, three cushions, morning sun
    'thumbprint':     'b2e6a72c-83b1-4f59-9ed0-3d55963bf55d',  # 23 · one thumbprint pressed into dark clay, warm side light
    'paper':          '2ce98312-8a6f-42ea-9cdc-dc6ae3824c10',  # shared paper (21, 22)
    'slate':          '5ddfefae-351d-40c8-8d28-99d76b29f0f0',  # shared slate (26, 27)
}

ZH = '<span class="ok-zh">{}</span>'

TILES = [  # profile order, approved
    dict(post=24, slug='born-into-a-moment', template='horizon', bg='match', dark=True, kicker='BaZi', palace='4 · SE · 24',
         head='You were born into a moment.', body='Year, month, day, hour:', accent='four pillars, eight characters.'),
    dict(post=19, slug='heaven-earth-you', template='horizon', bg='moongate', dark=False, kicker='The three realms', palace='9 · S · 19',
         head='Heaven, Earth, and you.',
         body=f'{ZH.format("天")} Cosmic, {ZH.format("地")} Earth, {ZH.format("人")} Self:', accent='the three realms.'),
    dict(post=25, slug='your-birth-hour', template='sky', bg='dandelion', dark=True, kicker='BaZi', palace='2 · SW · 25',
         head='Do you know<br>your birth hour?', body='Your hour of birth is your hour pillar. It holds your inner life,', accent='your later years and your children.'),
    dict(post=20, slug='right-time-place-people', template='sky', bg='teatable', dark=False, kicker='The three realms', palace='3 · E · 20',
         head='Right time. Right place. Right people.', body='An old Chinese saying,', accent='and a map of a good decision.'),
    dict(post=23, slug='third-realm', template='character', bg='thumbprint', dark=True, kicker='人 · Self', palace='5 · Center · 23', char='人',
         head='You are the third realm.', body='Heaven and Earth set the stage.', accent='You walk on it.'),
    dict(post=21, slug='three-realms-systems', template='plate', bg='paper', dark=False, kicker='The three realms', palace='7 · W · 21',
         art='three_realms', head='Three realms. Three systems.', cta='Swipe →'),
    dict(post=26, slug='meet-your-day-master', template='plate', bg='slate', dark=True, kicker='BaZi', palace='8 · NE · 26',
         art='ten_stems', head='Meet your Day Master.', body='The stem of your birth day is', accent='your center.', cta='Swipe for all ten →'),
    dict(post=22, slug='three-qi', template='question', bg='paper', dark=False, kicker='Find yourself', palace='1 · N · 22',
         head='Three kinds of qi move your day.', sub='Time, place and you. Most of us feel them without knowing their names.'),
    dict(post=27, slug='which-day-master', template='question', bg='slate', dark=True, kicker='Find yourself', palace='6 · NW · 27',
         head='Ten Day Masters. Which are you?', sub='From Jiǎ to Guǐ. Ten stems, ten natures.'),
]

OPTIONS = {}  # approved Nov 20; earlier options in the matrix Assets sheet

REALM = {'天': '#a47433', '地': '#6b8e6e', '人': '#b14a36'}  # as in the app: gold, jade, vermillion

SLIDES = [  # post 21, slides 2-5, on the shared paper; wording follows the app's Cosmic Trinity screen
    dict(post=21, n=2, char='天', label='Cosmic · timing beyond our control', head='Cosmic: timing beyond your control.',
         body="The turning earth, the sun and moon, the weather, the seasons. A larger flow you can't steer. Tong Shu reads it. In the app: Planner."),
    dict(post=21, n=3, char='地', label='Earth · where we are', head='Earth: where you are.',
         body='Where you live, work, rest and travel. Your space shapes the opportunities that find you. Feng Shui reads it. In the app: Feng Shui and Directions.'),
    dict(post=21, n=4, char='人', label='Self · who we are', head='Self: who you are.',
         body='Your actions and reactions. Your patterns, emotions, skills and choices. BaZi reads the nature you were born with. In the app: You.'),
    dict(post=21, n=5, char='circles', label='Sāncái · three realms of qi', head='Where all three meet.',
         body="That's where you live, every moment: cosmic timing, physical space and your own nature. Most of us only ever look at one."),
]


EL = {'Wood': '#8fb19c', 'Fire': '#c0392b', 'Earth': '#d4af6e', 'Metal': '#c7c2b6', 'Water': '#5b8bd0'}  # element colours on dark
STEMS = [('甲', 'Jiǎ', 'The Great Tree', 'Yang', 'Wood'), ('丙', 'Bǐng', 'The Sun', 'Yang', 'Fire'), ('戊', 'Wù', 'The Mountain', 'Yang', 'Earth'),
         ('庚', 'Gēng', 'The Axe', 'Yang', 'Metal'), ('壬', 'Rén', 'The Ocean', 'Yang', 'Water'),
         ('乙', 'Yǐ', 'The Vine', 'Yin', 'Wood'), ('丁', 'Dīng', 'The Candle', 'Yin', 'Fire'), ('己', 'Jǐ', 'The Soil', 'Yin', 'Earth'),
         ('辛', 'Xīn', 'The Jewel', 'Yin', 'Metal'), ('癸', 'Guǐ', 'The Rain', 'Yin', 'Water')]

SLIDES26 = [  # post 26, slides 2-5, on the shared slate. Dec 10 (Ryan): the stems are concepts seen in nature, not things.
    # Source: Book of Han, Treatise on Pitch and Calendar (Hanshu 21): 出甲於甲，奮軋於乙，明炳於丙，大盛於丁，豐楙於戊，理紀於己，斂更於庚，悉新於辛，懷任於壬，陳揆於癸。
    dict(n=2, art='cycle', head='Not ten things. Ten moments.',
         body='The Book of Han reads them as one year of a growing thing, seed to seed.'),
    dict(n=3, art='out', head='Growth pushes out.', body='Stems one to five: from the seed to full leaf.'),
    dict(n=4, art='in', head='Growth draws in.', body='Stems six to ten: from harvest back to seed.'),
    dict(n=5, art='all', head='Which moment are you?', body='Your Day Master is one layer. Your full chart is the rest.'),
]
NATURE = {  # plain-English paraphrase of Hanshu 21, one line per stem
    '甲': 'breaks out of its shell', '乙': 'bends, and pushes through', '丙': 'out in the open, bright',
    '丁': 'at full strength', '戊': 'lush and abundant', '己': 'takes its shape',
    '庚': 'gathers in, and changes', '辛': 'everything made new', '壬': 'carries new life within',
    '癸': 'measured, ready to begin again'}
SEQ = '甲乙丙丁戊己庚辛壬癸'


def _art_three_realms(c):
    rows = [('天', 'Cosmic', 'Tong Shu · Planner'), ('地', 'Earth', 'Feng Shui · Directions'), ('人', 'Self', 'BaZi · You')]
    r = ''.join(
        f'<div style="display:flex;align-items:center;gap:16px;padding:11px 0;border-top:0.5px solid {c["rule"]}">'
        f'<div class="ok-zh" style="font-size:34px;width:40px;text-align:center;color:{c["accent_large"]}">{z}</div>'
        f'<div><div class="ok-label" style="color:{c["head"]}">{e}</div><div class="ok-label" style="font-size:8px;color:{c["soft"]};margin-top:4px">{s}</div></div></div>'
        for z, e, s in rows)
    return f'<div style="position:absolute;left:29px;right:29px;top:96px">{r}</div>'


def _art_ten_stems(c):
    stems = [('甲', 'Jiǎ'), ('乙', 'Yǐ'), ('丙', 'Bǐng'), ('丁', 'Dīng'), ('戊', 'Wù'),
             ('己', 'Jǐ'), ('庚', 'Gēng'), ('辛', 'Xīn'), ('壬', 'Rén'), ('癸', 'Guǐ')]  # Dec 9 (Ryan): stems, not pictures
    cells = ''.join(
        f'<div style="display:flex;flex-direction:column;align-items:center;gap:5px">'
        f'<div class="ok-zh" style="font-size:24px;color:{c["accent"]}">{z}</div>'
        f'<div class="ok-label" style="font-size:6.4px;letter-spacing:.12em;color:{c["soft"]}">{e}</div></div>'
        for z, e in stems)
    return f'<div style="position:absolute;left:29px;right:29px;top:96px;display:grid;grid-template-columns:repeat(5,1fr);row-gap:18px">{cells}</div>'


def build(bgdir=None, variant='A'):
    """Return [(post, html)] in profile order."""
    import sys
    sys.path.insert(0, _os.path.normpath(_os.path.join(_HERE, '..')))
    import ourkai_type as T
    T.DARK['label'] = T.DARK['soft']
    T.LIGHT['label'] = T.LIGHT['soft']
    import templates as TP
    bgdir = bgdir or _os.path.join(WORK, 'bg')
    swap = OPTIONS.get(variant, {})
    out = []
    for t in TILES:
        c = T.DARK if t['dark'] else T.LIGHT
        bg = swap.get(t['post'], t['bg'])
        src = f"file://{bgdir}/{bg}.png"
        k = t['template']
        if k == 'horizon':
            h = TP.horizon(src, t['dark'], t['kicker'], t['palace'], t['head'], t.get('body'), t.get('accent'), t.get('cta'))
        elif k == 'sky':
            h = TP.sky(src, t['dark'], t['kicker'], t['palace'], t['head'], t.get('body'), t.get('accent'), t.get('cta'))
        elif k == 'character':
            h = TP.character(src, t['dark'], t['kicker'], t['palace'], t['char'], t['head'], t.get('body'), t.get('accent'), t.get('cta'))
        elif k == 'plate':
            art = _art_three_realms(c) if t['art'] == 'three_realms' else _art_ten_stems(c)
            h = TP.plate(src, t['dark'], t['kicker'], t['palace'], t['head'], t.get('body'), t.get('accent'), art=art, cta=t.get('cta'))
        elif k == 'question':
            h = TP.question(src, t['dark'], t['kicker'], t['palace'], t['head'], t.get('sub'), t.get('cta'))
        out.append((t['post'], h))
    return out


def build_slides(bgdir=None):
    """Return [(name, html)] for the carousel slides (same layout as Grid 1 post 3)."""
    import sys
    sys.path.insert(0, _os.path.normpath(_os.path.join(_HERE, '..')))
    import ourkai_type as T
    T.LIGHT['label'] = T.LIGHT['soft']
    T.DARK['label'] = T.DARK['soft']
    c = T.LIGHT
    bgdir = bgdir or _os.path.join(WORK, 'bg')
    slug = {t['post']: t['slug'] for t in TILES}
    out = []
    for s in SLIDES:
        cta = f'<div class="ok-label" style="color:{c["label"]};margin-top:16px">{s["cta"]}</div>' if s.get('cta') else ''
        if s['char'] == 'circles':
            circ = ''.join(
                f'<div style="position:absolute;left:{x}px;top:{y}px;width:104px;height:104px;border-radius:50%;border:1.2px dashed {REALM[z]}"></div>'
                f'<div class="ok-zh" style="position:absolute;left:{x + lx}px;top:{y + ly}px;width:40px;text-align:center;font-size:26px;color:{REALM[z]}">{z}</div>'
                for z, x, y, lx, ly in [('天', 128, 70, 32, 16), ('地', 95, 126, 10, 50), ('人', 161, 126, 54, 50)])
            art = circ + f'<div class="ok-label" style="position:absolute;left:0;right:0;top:248px;text-align:center;color:{c["label"]}">{s["label"]}</div>'
        else:
            art = (f'<div class="ok-zh" style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:150px;color:{REALM[s["char"]]}">{s["char"]}</div>'
                   f'<div class="ok-label" style="position:absolute;left:0;right:0;top:238px;text-align:center;color:{c["label"]}">{s["label"]}</div>')
        h = (f'<div class="ok-tile" style="background:{c["ground"]}"><img class="bg" src="file://{bgdir}/paper.png" alt="">'
             f'<div class="ok-top"><span class="ok-label" style="color:{c["label"]}">The three realms</span>'
             f'<span class="ok-label" style="color:{c["soft"]}">{s["n"]} / 5</span></div>'
             f'<div class="ok-rule" style="background:{c["rule"]}"></div>{art}'
             f'<div class="ok-foot"><div class="ok-head" style="color:{c["head"]}">{s["head"]}</div>'
             f'<div class="ok-body" style="color:{c["body"]}">{s["body"]}</div>{cta}</div></div>')
        out.append((f'G3-{s["post"]}_{slug[s["post"]]}_slide-{s["n"]}', h))
    d = T.DARK
    for s in SLIDES26:
        byz = {z: (py, pol, e) for z, py, name, pol, e in STEMS}
        if s['art'] == 'cycle':
            import math
            pts = ''
            for i, z in enumerate(SEQ):
                a = math.radians(i * 36 - 90); x, y = 92 * math.cos(a), 92 * math.sin(a)
                pts += (f'<text x="{x:.1f}" y="{y + 8:.1f}" text-anchor="middle" font-family="oK Noto SC, Noto Serif SC" font-size="22" fill="{EL[byz[z][2]]}">{z}</text>')
                a2, a3 = math.radians(i * 36 - 90 + 11), math.radians(i * 36 - 90 + 25)
                pts += (f'<path d="M{92*math.cos(a2):.1f},{92*math.sin(a2):.1f} A92,92 0 0,1 {92*math.cos(a3):.1f},{92*math.sin(a3):.1f}" fill="none" stroke="{d["rule"]}" stroke-width="0.8" opacity="0.7"/>')
            seed = f'<circle r="3" fill="{d["accent"]}"/>'
            art = (f'<svg style="position:absolute;left:0;right:0;margin:auto;top:50px" width="200" height="200" viewBox="-115 -115 230 230">{pts}{seed}</svg>'
                   f'<div class="ok-label" style="position:absolute;left:0;right:0;top:254px;text-align:center;color:{d["label"]}">Shí gān · one year, seed to seed</div>')
        elif s['art'] in ('out', 'in'):
            seq = SEQ[:5] if s['art'] == 'out' else SEQ[5:]
            rows = ''.join(
                f'<div style="display:flex;align-items:center;gap:14px;padding:6px 0;border-top:0.5px solid {d["rule"]}">'
                f'<div class="ok-zh" style="font-size:28px;width:38px;text-align:center;color:{EL[byz[z][2]]}">{z}</div>'
                f'<div><div class="ok-label" style="color:{d["head"]}">{byz[z][0]} <span style="color:{d["soft"]};font-size:7.5px">· {byz[z][1]} {byz[z][2]}</span></div>'
                f'<div class="ok-accent" style="font-size:13px;color:{d["accent"]};margin-top:2px">{NATURE[z]}</div></div></div>'
                for z in seq)
            art = f'<div style="position:absolute;left:29px;right:29px;top:80px">{rows}</div>'
        else:
            cells = ''.join(
                f'<div style="display:flex;flex-direction:column;align-items:center;gap:5px">'
                f'<div class="ok-zh" style="font-size:24px;color:{EL[e]}">{z}</div>'
                f'<div class="ok-label" style="font-size:6.4px;letter-spacing:.12em;color:{d["soft"]}">{py}</div></div>'
                for z, py, name, pol, e in STEMS)
            art = f'<div style="position:absolute;left:29px;right:29px;top:96px;display:grid;grid-template-columns:repeat(5,1fr);row-gap:18px">{cells}</div>'
        cta = f'<div class="ok-label" style="color:{d["label"]};margin-top:16px">{s["cta"]}</div>' if s.get('cta') else ''
        h = (f'<div class="ok-tile" style="background:{d["ground"]}"><img class="bg" src="file://{bgdir}/slate.png" alt="">'
             f'<div class="ok-top"><span class="ok-label" style="color:{d["label"]}">BaZi</span>'
             f'<span class="ok-label" style="color:{d["soft"]}">{s["n"]} / 5</span></div>'
             f'<div class="ok-rule" style="background:{d["rule"]}"></div>{art}'
             f'<div class="ok-foot"><div class="ok-head" style="color:{d["head"]}">{s["head"]}</div>'
             f'<div class="ok-body" style="color:{d["body"]}">{s["body"]}</div>{cta}</div></div>')
        out.append((f'G3-26_{slug[26]}_slide-{s["n"]}', h))
    return out
