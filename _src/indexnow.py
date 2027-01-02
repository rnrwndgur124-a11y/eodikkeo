"""바뀐 쪽 주소를 IndexNow(빙·네이버 등 참여 검색엔진 공용 창구)에 알린다. 어제와 오늘 내용이 바뀐 쪽만 하루 한 번 보낸다."""
import glob, json, os, re, urllib.request
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
k = next(os.path.basename(f)[:-4] for f in glob.glob(R + '/*.txt') if re.fullmatch(r'[0-9a-f]{32}\.txt', os.path.basename(f)))
import datetime
T = (datetime.datetime.utcnow() + datetime.timedelta(hours=9)).date(); D = {str(T), str(T - datetime.timedelta(days=1))}
u = [a for a, d in re.findall(r'<loc>(.*?)</loc><lastmod>(.*?)</lastmod>', open(R + '/sitemap.xml', encoding='utf-8').read()) if d in D]   # 어제·오늘 바뀐 쪽만
if not u: print('바뀐 쪽 없음'); raise SystemExit
b = json.dumps({'host': 'eodikkeo.com', 'key': k, 'keyLocation': f'https://eodikkeo.com/{k}.txt', 'urlList': [urllib.request.quote(x, safe=':/%') for x in u]}).encode()
r = urllib.request.urlopen(urllib.request.Request('https://api.indexnow.org/indexnow', data=b, headers={'Content-Type': 'application/json; charset=utf-8'}), timeout=30); print(len(u), '쪽 알림', r.status)
