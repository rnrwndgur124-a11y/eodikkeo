"""쿠팡 공식 API 결과(프로장비노트 저장소 data/eodi/api.json)에서 사람이 대조한 같은 상품만 골라 deals.json 을 만든다.
picks.json = {제품 id: 쿠팡 상품명}. 상품명이 그대로일 때만 쓴다. 사용: python3 _src/deals.py <api.json>"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); J = lambda f: json.load(open(f, encoding='utf-8'))
A, P = J(sys.argv[1]), J(os.path.join(H, 'picks.json')); O = {}
for k, n in P.items():
    C = [(x, v['d']) for q, v in A.items() if q.split('~')[0] == k.split('+')[0] for x in v.get('l', []) if x['n'] == n]   # 재검색어(id~2, id~3)도 본다
    C = [c for c in C if c[1] == max(c[1] for c in C)]; x, day = min(C, key=lambda c: c[0]['p'] or 9e9, default=(None, ''))   # 가장 최근 것 가운데 낱개(가장 싼 것)
    if x and x.get('u', '').startswith('https://link.coupang.com/') and x.get('i', '').startswith('https://'): O[k] = {'d': day, 'n': n, 'p': x['p'], 'i': x['i'], 'u': x['u']}
json.dump(O, open(os.path.join(H, 'deals.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('연결된 상품', len(O), '/', len(P))
