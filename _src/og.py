"""공유·검색용 대표 그림(1200x630)을 만든다. 없는 것만 그린다. 스타 이름과 사진은 넣지 않는다.
사용: node _src/build.mjs && python3 _src/og.py <PretendardVariable.woff2 경로> && node _src/build.mjs"""
import base64, html, io, json, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H); O = os.path.join(R, 'img', 'og'); os.makedirs(O, exist_ok=True)
L = json.load(open(H + '/og.json', encoding='utf-8')); F = base64.b64encode(open(sys.argv[1], 'rb').read()).decode() if len(sys.argv) > 1 else ''
src = open(H + '/build.mjs', encoding='utf-8').read(); ICO = {}
import re
for k, v in re.findall(r"(\w+): '(<[^']+>)'", re.search(r'const ICO = \{(.*?)\};', src, re.S).group(1)): ICO[k] = v
def dark(c):
    n = int(c[1:], 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255 < .62
CSS = '''@font-face{font-family:P;src:url(data:font/woff2;base64,%s);font-weight:100 900}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;font-family:P,sans-serif;display:flex;background:#fff;word-break:keep-all}
.l{width:740px;padding:64px 56px 56px 64px;display:flex;flex-direction:column}.l small{font-size:30px;font-weight:600;color:#444}.l h1{font-size:72px;line-height:1.14;font-weight:800;letter-spacing:-.03em;margin:18px 0 20px}.l p{font-size:38px;line-height:1.35;font-weight:500;color:#222}.l b{margin-top:auto;font-size:34px;font-weight:800}.l b span{font-weight:500;color:#555;margin-left:14px;font-size:26px}
.r{flex:1;display:flex;align-items:center;justify-content:center}.r svg{width:290px;height:290px;fill:none;stroke-width:.9;stroke-linecap:round;stroke-linejoin:round}''' % F
n = 0
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
    g.set_content(f'<style>{CSS}</style><div class="l"><small></small><h1></h1><p></p><b>어디꺼<span>eodikkeo.com</span></b></div><div class="r"><svg viewBox="0 0 24 24"></svg></div>'); g.evaluate('document.fonts.ready')
    for f, a, t, s, c, k in L:
        if os.path.exists(os.path.join(O, f)): continue
        g.evaluate('''([a,t,s,c,i,st])=>{const q=x=>document.querySelector(x);q('small').textContent=s;q('h1').textContent=a;q('p').textContent=t;q('h1').style.fontSize=a.length>12?'56px':a.length>8?'64px':'';q('.r').style.background=c;q('svg').innerHTML=i;q('svg').style.stroke=st}''', [a, t, s, c, ICO.get(k, ICO['etc']), '#fff' if dark(c) else '#111'])
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(os.path.join(O, f), quality=82, optimize=True, progressive=True); n += 1
    b.close()
print('새 그림', n, '/ 전체', len(L))
