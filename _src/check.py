"""배포 전 점검: 틀 문장을 뺀 고유 글 600자, 쿠팡 고지문, 빈 표시, 깨진 안쪽 링크, 같은 제목. 걸리면 1로 끝난다."""
import re, glob, html, collections, os, sys, urllib.parse as U
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); OK = {'index.html', 'contact/index.html', 'terms/index.html', 'privacy/index.html', 'looks/index.html'}; P, bad, tt = {}, [], collections.Counter(); N = 0
for f in glob.glob('**/*.html', recursive=True):
    h = open(f, encoding='utf-8').read()
    if '<main>' not in h: continue
    b = re.search('<main>(.*)</main>', h, re.S)[1]; N += 1
    if 'coupang.com' in b and '쿠팡 파트너스 활동의 일환' not in h: bad.append('고지 없음 ' + f)
    if re.search('undefined|NaN|준비 중', b): bad.append('빈 표시 ' + f)
    for u in set(re.findall(r'href="(/[^"#?]*)', h)):
        q = U.unquote(u)[1:]
        if not os.path.exists(q + 'index.html' if q.endswith('/') or not q else q): bad.append('깨진 링크 ' + f + ' ' + u)
    if 'content="noindex' in h: continue
    tt[re.search('<title>(.*?)</title>', h)[1]] += 1
    if f.startswith('p/'): b = re.sub('<section class="w sec.*?</section>', '', b, flags=re.S)
    b = re.sub('<ul class="grid">.*?</ul>', '', b, flags=re.S); P[f] = {x for x in (re.sub(r'\s+', '', html.unescape(y)) for y in re.split('<[^>]+>', b)) if x}
c = collections.Counter(re.sub(r'\d+', '#', x) for L in P.values() for x in L); W = sorted((sum(len(x) for x in L if c[re.sub(r'\d+', '#', x)] <= 3), f) for f, L in P.items())
bad += [f'짧은 글 {n}자 {f}' for n, f in W if n < 600 and f not in OK] + ['같은 제목 ' + t for t, n in tt.items() if n > 1]
print('쪽', N, '검색에 여는 쪽', len(P), '고유 글 가운데 값', W[len(W) // 2][0], '걸린 것', len(bad)); print('\n'.join(bad[:40])); sys.exit(bool(bad))
