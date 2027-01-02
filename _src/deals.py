"""쿠팡 공식 API 결과(프로장비노트 저장소 data/eodi/api.json)에서 사람이 대조한 같은 상품만 골라 deals.json 을 만든다.
picks.json = {제품 id: 쿠팡 상품명}. 상품명이 그대로일 때만 쓴다. 사용: python3 _src/deals.py <api.json>"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); J = lambda f: json.load(open(f, encoding='utf-8'))
A, P = J(sys.argv[1]), J(os.path.join(H, 'picks.json')); O = {}
PREV = {f: J(os.path.join(H, f)) if os.path.exists(os.path.join(H, f)) else {} for f in ('deals.json', 'same_deals.json')}; LOST = []
# 검색 결과 순서가 바뀌어 고른 상품이 이번에 안 보이면 지난 가격·날짜를 그대로 둔다(8일이 지나면 build.mjs 의 FRESH 가 숨긴다)
def keep(f, k, n):
    v = PREV[f].get(k); LOST.append(k)
    return v if v and v['n'] == n else None
def pick(k, n):
    C = [(x, v['d']) for q, v in A.items() if q.split('~')[0] == k.split('+')[0] for x in v.get('l', []) if x['n'] == n]   # 재검색어(id~2, id~3)도 본다
    C = [c for c in C if c[1] == max(c[1] for c in C)]; x, day = min(C, key=lambda c: c[0]['p'] or 9e9, default=(None, ''))   # 가장 최근 것 가운데 낱개(가장 싼 것)
    if x and x.get('u', '').startswith('https://link.coupang.com/') and x.get('i', '').startswith('https://'): return {'d': day, 'n': n, 'p': x['p'], 'i': x['i'], 'u': x['u']}
for k, n in P.items():
    v = pick(k, n) or keep('deals.json', k, n)
    if v: O[k] = v
# 같은 향의 다른 제품(향수는 쿠팡에 없고 같은 브랜드·같은 향의 로션 등이 있을 때만). 향수 단추로 쓰지 않는다
S = {k: {**v, 't': t} for k, (t, n) in J(os.path.join(H, 'same.json')).items() if k not in O for v in [pick(k, n) or keep('same_deals.json', k, n)] if v}
json.dump(S, open(os.path.join(H, 'same_deals.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('같은 향 다른 제품', len(S))
json.dump(O, open(os.path.join(H, 'deals.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('연결된 상품', len(O), '/', len(P))

if LOST: print('다시 대조할 것(지난 가격 유지 중)', len(LOST), *LOST)
