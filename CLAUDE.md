# 어디꺼 (eodikkeo.com) 작업 규칙
- 스타 본인이 직접 밝힌 화장품·옷만 출처와 함께 정리하는 사이트. 목표: 쿠팡 파트너스 수익, 애드센스 통과.
- 쪽은 손으로 고치지 않는다. 자료 `_src/items.json`·`looks.json`, 글 `_src/text.py`, 틀 `_src/build.mjs`·`style.css`·`app.js` 를 고치고 `python3 _src/text.py && node _src/build.mjs`.
- `AFF`(build.mjs): 쿠팡 파트너스 계정에 이 주소를 등록한 뒤 true. 상품 사진·가격은 `_src/deals.json`(공식 API로 받은 것만). www.coupang.com 은 열거나 긁지 않는다.
- 스타 사진·방송 캡처·닮은 그림 금지, "추천/픽" 금지, 확인 안 된 제품·가격 금지. 본인 말과 기사 표현을 구분한다.
- 검색에 여는 쪽은 고유 글 600자 이상. 비밀 값·운영자 코드는 저장소에 넣지 않는다.
- `google67c8b02203d0a7df.html` 은 구글 서치 콘솔 확인 파일이다. 지우지 않는다.
