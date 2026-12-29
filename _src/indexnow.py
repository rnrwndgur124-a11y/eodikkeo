"""바뀐 쪽 주소를 IndexNow(빙·네이버 등 참여 검색엔진 공용 창구)에 알린다. 사이트맵 주소 전체를 하루 한 번만 보낸다."""
import glob, json, os, re, urllib.request
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
k = next(os.path.basename(f)[:-4] for f in glob.glob(R + '/*.txt') if re.fullmatch(r'[0-9a-f]{32}\.txt', os.path.basename(f)))
u = re.findall(r'<loc>(.*?)</loc>', open(R + '/sitemap.xml', encoding='utf-8').read())
b = json.dumps({'host': 'eodikkeo.com', 'key': k, 'keyLocation': f'https://eodikkeo.com/{k}.txt', 'urlList': [urllib.request.quote(x, safe=':/%') for x in u]}).encode()
r = urllib.request.urlopen(urllib.request.Request('https://api.indexnow.org/indexnow', data=b, headers={'Content-Type': 'application/json; charset=utf-8'}), timeout=30); print(len(u), '쪽 알림', r.status)
