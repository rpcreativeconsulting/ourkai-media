"""Dec 29 (Ryan picked option A on all three): old China or Japan with modern architecture. 28 garden (Runway 4e26055c), 33 pond (a1205e99), 29 tatami (3f05e011); 28 and 29 go back to light squares with dark type. The notes below on those three are history.

Grid 4 (posts 28-36), hybrid draft: photos top and bottom rows, slate plates at 34 and 35, teal center. Post 31 uses bg 'room' (Runway 60d3898a, continuous room) since Dec 26: the doorway retake e175e0eb's half-wall read as a pasted panel behind the title. Gold word or two in each title (Ryan, Dec 20). Backgrounds: bg/<name>.png from the Runway task ids in the matrix (teal is drawn: (45,97,95) top, (127,160,151) middle, (170,130,98) bottom). Dec 26 cinematic pass (pending Ryan): new Runway stills for 28 curtain3 (4f98b0f9), 29 window2 (59df28b3), 31 room3 (d53612ee), 36 stones2 (f51babf7); 28, 29 and 31 now take cream type (dark=True) because the new photos are mid-dark; 33 keeps its photo but inks its top labels (top_ink) so they read on the pale sky. Ryan (Dec 26) took the new photos except sand: 30 stays on the original sand (2f2f1fd3) with dark top-label ink so the labels read over the grooves. """
import os as _os, math, re
_HERE=_os.path.dirname(_os.path.abspath(__file__))
def G(t, dark):
    return f'<span style="font-weight:500;color:{"#d4af6e" if dark else "#8a5e24"}">{t}</span>'
TILES=[
 dict(post=28,template='horizon',bg='garden',dark=False,top_ink='#1f2419',kicker='Feng Shui',palace='4 · SE · 28',head='Some homes just '+G('feel easy.',False),body='Wind and water,',accent='room by room.'),
 dict(post=33,template='horizon',bg='pond',dark=True,kicker='The almanac',palace='9 · S · 33',head='Not every day is '+G('for everything.',True),body='The almanac marks days to begin, and days to wait.'),
 dict(post=29,template='sky',bg='tatami',dark=False,kicker='Feng Shui',palace='2 · SW · 29',head='Same room. A '+G('different year.',False),body='The corner that worked last year may not work this one.'),
 dict(post=34,template='plate',bg='slate',dark=True,kicker='Today',palace='3 · E · 34',art='pillars',head='Your good day '+G('isn’t mine.',True),body='The same day meets every chart differently.'),
 dict(post=32,template='character',bg='teal',dark=True,kicker='冬至 · Winter Solstice',palace='5 · Center · 32',char='冬至',head='The longest night. Then the light turns.',body='Dec 21, 12:50 PM Pacific. Dec 22 in Asia.'),
 dict(post=35,template='plate',bg='slate',dark=True,kicker='The almanac',palace='7 · W · 35',art='yiji',head='You check the weather. Why not '+G('the day?',True),body='The almanac has sorted days for centuries. ourkai reads them for you.'),
 dict(post=30,template='horizon',bg='sand',dark=False,top_ink='#1f2419',kicker='Feng Shui',palace='8 · NE · 30',head='Some seats just '+G('think better.',False),body='Eight directions. Each has a use.'),
 dict(post=36,template='sky',bg='stones2',dark=True,kicker='Calendar',palace='1 · N · 36',head='Pick the day before you '+G('book it.',True),body='Some days suit a start. Some don’t.'),
 dict(post=31,template='horizon',bg='room3',dark=True,kicker='Find yourself',palace='6 · NW · 31',head='Ever walk into a room and '+G('feel off?',True),body='Feng Shui reads a room by direction and by time.'),
]
def art_yiji(c):
    col=lambda z,lab,sub,x,clr: (f'<div style="position:absolute;left:{x}px;top:92px;width:120px;text-align:center">'
        f'<div class="ok-zh" style="font-size:78px;color:{clr}">{z}</div>'
        f'<div class="ok-label" style="color:{c["head"]};margin-top:12px">{lab}</div>'
        f'<div class="ok-pinyin" style="color:{c["soft"]};margin-top:4px">{sub}</div></div>')
    return (col('宜','Suits','Yí',58,c['accent'])+f'<div style="position:absolute;left:179px;top:100px;width:1px;height:150px;background:{c["rule"]};opacity:.6"></div>'
            +col('忌','Avoid','Jì',182,c['head']))
def art_pillars(c):
    def pil(x,st,br,lab):
        return (f'<div style="position:absolute;left:{x}px;top:112px;width:86px;height:150px;border:1px solid {c["soft"]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">'
                f'<div class="ok-zh" style="font-size:44px;color:{c["head"]}">{st}</div><div class="ok-zh" style="font-size:44px;color:{c["head"]}">{br}</div></div>'
                f'<div class="ok-label" style="position:absolute;left:{x}px;width:88px;top:274px;text-align:center;color:{c["soft"]}">{lab}</div>')
    top=(f'<div class="ok-label" style="position:absolute;left:0;right:0;top:80px;text-align:center;color:{c["accent"]}">Same day</div>')
    return top+pil(78,'甲','子','You')+pil(196,'庚','午','Them')
def art_compass(c):
    cx,cy,r=180,170,88
    dirs=['N','NE','E','SE','S','SW','W','NW']
    t=''.join(f'<text x="{cx+r*math.sin(i*math.pi/4):.1f}" y="{cy-r*math.cos(i*math.pi/4)+4:.1f}" text-anchor="middle" font-family="oK Mono" font-size="10" letter-spacing="2" fill="{c["head"]}">{d}</text>' for i,d in enumerate(dirs))
    ln=''.join(f'<line x1="{cx+18*math.sin(i*math.pi/4):.1f}" y1="{cy-18*math.cos(i*math.pi/4):.1f}" x2="{cx+70*math.sin(i*math.pi/4):.1f}" y2="{cy-70*math.cos(i*math.pi/4):.1f}" stroke="{c["rule"]}" stroke-width="1"/>' for i in range(8))
    return f'<svg style="position:absolute;left:0;top:0" width="360" height="300">{ln}<circle cx="{cx}" cy="{cy}" r="4" fill="{c["head"]}"/>{t}</svg>'
def build(bgdir):
    import sys; sys.path.insert(0,_os.path.normpath(_os.path.join(_HERE,'..')))
    import ourkai_type as T
    T.DARK['label']=T.DARK['soft']; T.LIGHT['label']=T.LIGHT['soft']
    import templates as TP
    out=[]
    for t in TILES:
        src=f"file://{bgdir}/{t['bg']}.png"; k=t['template']; c=T.DARK if t['dark'] else T.LIGHT
        if k=='horizon': h=TP.horizon(src,t['dark'],t['kicker'],t['palace'],t['head'],t.get('body'),t.get('accent'))
        elif k=='sky': h=TP.sky(src,t['dark'],t['kicker'],t['palace'],t['head'],t.get('body'),t.get('accent'))
        elif k=='plate': h=TP.plate(src,t['dark'],t['kicker'],t['palace'],t['head'],t.get('body'),t.get('accent'),art=globals()['art_'+t['art']](c))
        elif k=='character': h=TP.character(src,t['dark'],t['kicker'],t['palace'],t['char'],t['head'],t.get('body'),t.get('accent'))
        elif k=='question': h=TP.question(src,t['dark'],t['kicker'],t['palace'],t['head'],t.get('sub'))
        if t.get('top_ink'):  # labels over a pale sky on a dark tile: ink the two top labels, keep the gold rule
            i=h.index('<div class="ok-top">'); j=h.index('</div>',i)
            h=h[:i]+re.sub(r'color:#[0-9a-fA-F]{6}','color:'+t['top_ink'],h[i:j])+h[j:]
        out.append((t['post'],h))
    return out
