// 어디꺼 사이트 생성기: node _src/build.mjs   (자료는 _src/*.json, 결과는 저장소 맨 위에 쓴다)
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import { fileURLToPath } from 'url';
const SRC = path.dirname(fileURLToPath(import.meta.url)), OUT = path.dirname(SRC), J = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const HOST = 'eodikkeo.com', BASE = 'https://' + HOST, TODAY = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), V = TODAY.replace(/-/g, '') + 'f';
const AFF = true;   // 쿠팡 파트너스 계정에 이 주소를 등록한 뒤 true 로 바꾸면 파트너스 링크·상품 사진·고지문이 한꺼번에 켜진다
const MAIL = 'rnrwndgur124@naver.com', NOTICE = '이 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
const D = J('items.json'), LOOKS = J('looks.json'), TXT = J('text.json'), DEAL = fs.existsSync(path.join(SRC, 'deals.json')) ? J('deals.json') : {};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 44032; return w + (c >= 0 && c < 11172 && c % 28 ? a : b); };
const KINDS = [['bag', '가방', /가방/], ['outer', '패딩·겉옷', /패딩|코트|재킷/], ['shoes', '신발', /운동화|러닝화|슬리퍼|부츠|신발|샌들|로퍼|스니커/], ['scent', '향수', /향수|헤어 미스트|바디 미스트/], ['lip', '립', /^립(?!·아이)|틴트/], ['body', '핸드·바디', /핸드|바디|로션/], ['makeup', '메이크업', /쿠션|컨실러|블러셔|하이라이터|쉐딩|눈썹|브로우|섀도/], ['skin', '스킨케어', /선크림|토너|여드름 패치|세럼|리무버/], ['oral', '구강 관리', /치약|칫솔|혀클리너|구강|브레스/], ['etc', '그 밖에', /./]];
const KN = Object.fromEntries(KINDS.map(k => [k[0], k[1]])), kind = d => KINDS.find(k => k[2].test(d.what))[0];
const ICO = { bag: '<path d="M5 9h14l-1 11H6z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>', outer: '<path d="M8 4l4 3 4-3 4 4-2 3v10H6V11L4 8z"/><path d="M12 7v14"/>', shoes: '<path d="M3 17V8l4 1 3 4 8 2c2 .5 3 1.500 3 4H3z"/><path d="M9 12l2-1M11 14l2-1"/>', scent: '<rect x="6" y="9" width="12" height="12" rx="2"/><path d="M10 9V5h4v4M9 3h6"/>', lip: '<path d="M9 11h6v10H9z"/><path d="M10 11V5l4-2v8"/>', body: '<path d="M7 8h10l-1 13H8z"/><path d="M9 8V4h6v4"/>', makeup: '<circle cx="12" cy="14" r="7"/><path d="M5 14h14M8 5h8"/>', skin: '<path d="M8 9h8v12H8z"/><path d="M12 9V5M9 5h7"/>', oral: '<path d="M4 20L17 7"/><path d="M14 4l6 6M12 6l2-2M16 10l2 2"/>', etc: '<path d="M12 3l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6L3 10l6-1z"/>' };
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const short = d => d.bs || d.brand.replace(/\s*\([^)]*\)\s*/g, '').trim() || d.brand;
const STARS = [...new Set(D.map(d => d.who))].map(w => [w, D.filter(d => d.who === w)]).sort((a, b) => b[1].length - a[1].length);
const surl = w => '/star/' + encodeURIComponent(w.replace(/\s+/g, '-')) + '/';
const cq = q => 'https://www.coupang.com/np/search?q=' + encodeURIComponent(q);
const FRESH = x => Date.now() - Date.parse(x.d) < 8 * 864e5;   // 8일 넘은 가격·사진은 쓰지 않는다
const deal = d => AFF && DEAL[d.id] && DEAL[d.id].u && FRESH(DEAL[d.id]) ? DEAL[d.id] : null, link = d => deal(d)?.u || cq(d.coup);
const won = d => Math.round(deal(d).p).toLocaleString('ko-KR') + '원';
const lum = h => { const n = parseInt((h || '#dddddd').slice(1), 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255; };
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500S4 16 2.500 10.800C1.500 7 4 4.500 7 4.500c2.200 0 3.900 1.200 5 3 1.100-1.800 2.800-3 5-3 3 0 5.500 2.500 4.500 6.300C20 16 12 20.500 12 20.500z"/></svg>';
const tile = (d, big) => { const p = deal(d); return p ? `<span class="tile ph"><img src="${esc(p.i)}" alt="${esc(short(d) + ' ' + d.name)}" loading="lazy" width="320" height="320"></span>` : `<span class="tile${lum(d.c) > .62 ? '' : ' dk'}${big ? ' big' : ''}" style="--c:${esc(d.c || '#dddddd')}">${ico(kind(d))}<b${short(d).length > 8 ? ' class="s"' : ''}>${esc(short(d))}</b><small>${esc(d.what)}</small></span>`; };
const card = d => `<li class="p" data-k="${kind(d)}" data-s="${esc((d.who + ' ' + d.brand + ' ' + d.name + ' ' + d.what).toLowerCase())}"><a href="/p/${d.id}/">${tile(d)}<span class="who">${esc(d.who)}</span><span class="nm"><b>${esc(short(d))}</b> ${esc(d.name)}</span><span class="why">${esc(d.why || d.what)}</span>${deal(d) ? `<span class="pr">${won(d)}<small>${deal(d).d.slice(5).replace('-', '/')} 기준</small></span>` : ''}</a>${deal(d) ? `<a class="go" href="${esc(link(d))}" target="_blank" rel="noopener sponsored nofollow">쿠팡에서 보기</a>` : `<a class="go ln" href="/p/${d.id}/">제품 정보 보기</a>`}<button class="hb" type="button" data-id="${d.id}" aria-pressed="false" aria-label="${esc(d.name)} 찜하기">${HEART}</button></li>`;
const first = L => [...L.filter(deal), ...L.filter(d => !deal(d))];   // 쿠팡에서 같은 상품·가격을 확인한 제품을 앞에(소개 쪽에 밝혀 둠)
const grid = (L, keep) => `<ul class="grid">${(keep ? L : first(L)).map(card).join('')}</ul>`;
const NAV = [['/all/', '전체'], ['/beauty/', '뷰티'], ['/fashion/', '패션'], ['/looks/', '무대 착장'], ['/guide/', '비교 가이드'], ['/star/', '스타별'], ['/about/', '소개']];
const hot = cur => `<section class="w sec"><h2>많이 찾는 말</h2><ul class="hot">${TXT.hot.filter(x => x[1] !== cur).map(([n, u]) => `<li><a href="${encodeURI(u)}">${n}</a></li>`).join('')}</ul></section>`;
const wc = h => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').replace(/\s/g, '').length;
const MAP = [], REP = [];
function page(u, { title, desc, body, index = true, ld, aff = false, type = 'website', cur }) {
  const t = u === '/' ? title : `${title} | 어디꺼`; cur ??= u;
  const h = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(desc)}">${index ? '' : '<meta name="robots" content="noindex,follow">'}
<link rel="canonical" href="${BASE + u}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="어디꺼" href="/rss.xml">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="어디꺼"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${BASE + u}"><meta property="og:image" content="${BASE}/img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="/style.css?v=${V}">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}</head><body>
<header><div class="w top"><a class="logo" href="/">어디꺼</a><form action="/all/" role="search"><input type="search" name="q" placeholder="스타, 브랜드, 제품 이름" aria-label="검색"><button aria-label="찾기"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/></svg></button></form><a class="like" href="/like/" aria-label="찜 목록">${HEART}<em hidden></em></a></div>
<nav aria-label="주 메뉴"><div class="w">${NAV.map(([h, n]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</div></nav></header>
${aff ? `<p class="ad">${AFF ? NOTICE : '쿠팡 버튼은 쿠팡 검색 결과로 이어집니다. 파는 곳과 정품 여부는 상품 화면에서 확인하세요.'}</p>` : ''}<main>${body}</main>
<footer><div class="w"><b>어디꺼</b><p>스타 본인이 직접 밝힌 제품만 출처와 함께 정리합니다. 스타의 사진은 쓰지 않으며, 스타가 제품을 광고하거나 권한다는 뜻이 아닙니다. 첫 화면의 인물은 AI로 만든 가상 모델입니다.</p><p class="fl"><a href="/about/">소개와 기준</a><a href="/contact/">문의·수정 요청</a><a href="/privacy/">개인정보처리방침</a><a href="/terms/">이용약관</a></p><p>운영자 국중혁 · ${MAIL}<br>© 2026 어디꺼</p></div></footer>
<script src="/app.js?v=${V}" defer></script></body></html>`;
  const f = path.join(OUT, u.endsWith('.html') ? u : decodeURIComponent(u) + 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, h);
  if (index) MAP.push(u); REP.push([u, index, wc(body), t]);
}
const crumb = L => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: L.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: BASE + u })) });
const art = (t, d, u) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: t, description: d, mainEntityOfPage: BASE + u, datePublished: '2026-12-29', dateModified: TODAY, image: BASE + '/img/og.jpg', author: { '@type': 'Organization', name: '어디꺼', url: BASE + '/about/' }, publisher: { '@type': 'Organization', name: '어디꺼' } });

// ── 비교 가이드: 견본에 있던 글을 그대로 옮긴다
const old = fs.readFileSync(path.join(SRC, 'old_guides.js'), 'utf8').split('\n'), vw = { innerHTML: '' }, ctx = { D, V: vw, esc, scrollTo() { }, G: {} }; vm.createContext(ctx);
for (const n of ['BG', 'SH', 'MJ', 'PF', 'HC']) ctx[n] = J(n + '.json');
const GUIDES = [['bags', '/c/bag/', '가방', '직접 산 가방을 본인이 말한 단점까지'], ['sohee', '/c/scent/', '향수', '매일 쓰는 향과 선물하는 향은 달랐다'], ['minjeong', '/c/scent/', '향수', '한 통 이상 비운 향수의 값과 쓰는 자리'], ['perfume', '/c/scent/', '향수', '같은 향수도 뿌리는 자리가 다르다'], ['handcream', '/c/body/', '핸드크림', '향 세기와 바르는 횟수로 고르기']].map(([id, up, cat, sub]) => {
  const l = old.find(x => x.startsWith(`const ${id}=`)); vm.runInContext(l.replace(`const ${id}=`, 'G.f=') + ';G.f()', ctx); let h = vw.innerHTML;
  const t = h.match(/<h1>(.*?)<\/h1>/)[1];
  h = h.replace(/^<article[^>]*>/, '').replace(/<\/article>$/, '').replace(/<a class="back".*?<\/a>/, '').replace(/<h1>.*?<\/h1>/, '').replace(/href="#k-(\w+)"/g, 'href="/c/$1/"').replace(/href="#(beauty|fashion)"/g, 'href="/$1/"').replace(/href="#([\w-]+)"/g, 'href="/p/$1/"').replace(/ style="[^"]*"/g, '');
  return { id, up, cat, sub, t: t.replace(/&#39;/g, "'"), h, ids: [...h.matchAll(/\/p\/([\w-]+)\//g)].map(m => m[1]) };
});
for (const g of GUIDES) { const d0 = g.h.replace(/<[^>]+>/g, '').slice(0, 110); page(`/guide/${g.id}/`, { title: g.t, desc: d0, cur: '/guide/', type: 'article', aff: true, ld: art(g.t, d0, `/guide/${g.id}/`), body: `<article class="art wide"><p class="bc"><a href="/guide/">비교 가이드</a><a href="${g.up}">${g.cat}</a></p><h1>${esc(g.t)}</h1>${g.h}</article><section class="w sec"><h2>글에 나온 제품</h2>${grid([...new Set(g.ids)].map(i => D.find(d => d.id === i)).filter(Boolean))}</section>` }); }
const gcards = () => `<ul class="gl">${GUIDES.map(g => `<li><a href="/guide/${g.id}/"><span>${g.cat}</span><b>${esc(g.t)}</b><small>${g.sub}</small></a></li>`).join('')}</ul>`;

// ── 상품
const isLog = s => /2026년 12월 2\d일|같은 날 |다시 (열어|확인|읽)/.test(s);
for (const d of D) {
  const S = d.fact.split(/(?<=[다요]\.) /), main = S.filter(s => !isLog(s)), log = S.filter(isLog), k = kind(d), u = `/p/${d.id}/`, full = `${short(d)} ${d.name}`;
  const t = `${d.who} ${d.what} 어디꺼? ${full}`, ds = `${josa(d.who, '이', '가')} 직접 밝힌 ${josa(d.what, '은', '는')} ${full}입니다. ${d.why ? d.why + '. ' : ''}출처, 가격, 고를 때 볼 점을 정리했습니다.`;
  const same = D.filter(x => x !== d && x.who === d.who).slice(0, 5), oth = D.filter(x => x.who !== d.who && kind(x) === k); const st = D.indexOf(d) % Math.max(1, oth.length), o4 = [...oth.slice(st), ...oth.slice(0, st)].slice(0, 5), G = GUIDES.find(g => g.ids.includes(d.id)), p = deal(d);
  const btn = c => `<a class="btn cp ${c}" href="${esc(link(d))}" target="_blank" rel="noopener sponsored nofollow">${p ? `<b>${won(d)}</b> 쿠팡에서 보기` : '쿠팡에서 찾아보기'}</a>`;
  page(u, { title: t, desc: ds, cur: d.cat === 'beauty' ? '/beauty/' : '/fashion/', type: 'article', aff: true, ld: [art(t, ds, u), crumb([['어디꺼', '/'], [KN[k], `/c/${k}/`], [full, u]])], body: `<article class="item w"><div class="pic">${d.img ? `<span class="tile ph"><img src="/img/${d.img}" alt="${esc(d.what)} 참고 그림" width="592" height="710"></span><p class="cap">AI로 만든 참고 그림입니다. 실제 제품과 다릅니다.</p>` : tile(d, 1)}</div>
<div class="info"><p class="bc"><a href="${d.cat === 'beauty' ? '/beauty/">뷰티' : '/fashion/">패션'}</a><a href="/c/${k}/">${KN[k]}</a></p><h1><small>${esc(d.who)} ${esc(d.what)}</small>${esc(full)}</h1>${d.why ? `<p class="lead">${esc(d.why)}</p>` : ''}
<dl><dt>밝힌 사람</dt><dd><a href="${surl(d.who)}">${esc(d.who)}</a></dd><dt>브랜드</dt><dd>${esc(d.brand)}</dd>${p ? `<dt>쿠팡 가격</dt><dd><b>${Math.round(p.p).toLocaleString('ko-KR')}원</b> (${p.d} 확인)</dd>` : ''}${/^쿠팡에서 가격 확인$/.test(d.price) ? '' : `<dt>참고 가격</dt><dd>${esc(d.price.replace(/^쿠팡에서 가격 확인 · (참고: )?/, ''))}</dd>`}${d.st ? `<dt>판매 상태</dt><dd>${esc(d.st)}</dd>` : ''}<dt>출처</dt><dd><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.src)}</a></dd></dl>
<div class="buy">${d.off ? `<a class="btn" href="${esc(d.off)}" target="_blank" rel="noopener">${esc(d.offn || '공식 몰')}</a>` : ''}${btn(d.off ? 'ln' : '')}<button class="btn ln hb2" type="button" data-id="${d.id}" aria-pressed="false">찜하기</button></div>${d.cpb ? '<p class="cap">본인이 쿠팡에서 샀다고 밝힌 제품입니다. 같은 판매자인지는 확인되지 않았습니다.</p>' : ''}</div></article>
<article class="art"><h2>${esc(josa(d.who, '이', '가'))} 직접 한 이야기</h2>${para(main)}<h2>사기 전에 볼 점</h2>${d.tip.map(x => `<p>${esc(x)}</p>`).join('')}<div class="again"><p><b>${esc(full)}</b>${p ? `쿠팡 ${won(d)} (${p.d} 확인)` : '쿠팡에서 같은 이름과 용량인지 확인하고 고르세요.'}</p>${btn('')}</div>${log.length ? `<details class="log"><summary>어디꺼가 확인한 기록</summary>${para(log)}</details>` : ''}${G ? `<p><a class="more" href="/guide/${G.id}/">${esc(G.t)}</a></p>` : ''}
<p class="src">위 출처의 내용을 우리 말로 정리한 글입니다. ${esc(josa(d.who, '이', '가'))} 이 제품을 광고하거나 권한다는 뜻이 아닙니다. 가격은 적힌 날짜 기준이라 바뀔 수 있습니다.</p></article>
${same.length ? `<section class="w sec"><div class="hd"><h2>${esc(josa(d.who, '이', '가'))} 밝힌 다른 제품</h2><a href="${surl(d.who)}">모두 보기</a></div>${grid(same)}</section>` : ''}${o4.length ? `<section class="w sec"><div class="hd"><h2>다른 스타의 ${KN[k]}</h2><a href="/c/${k}/">모두 보기</a></div>${grid(o4)}</section>` : ''}` });
}
function para(S) { const o = []; for (let i = 0; i < S.length; i += 3) o.push(`<p>${esc(S.slice(i, i + 3).join(' '))}</p>`); if (S.length > 3 && S.length % 3 === 1) { const l = o.pop(); o[o.length - 1] = o[o.length - 1].replace('</p>', ' ' + l.slice(3)); } return o.join(''); }

// ── 무대 착장
const LB = { ok: '판매처 확인', mid: '두 곳에서 일치', no: '영상 표기만' }, OR = { ok: 0, mid: 1, no: 2 };
const lcards = L => `<ul class="gl">${L.map(l => `<li><a href="/looks/${l.id.replace('look-', '')}/"><span>${esc(l.who)}</span><b>${esc(l.t.startsWith(l.who) ? l.t.slice(l.who.length).replace(/^[,\s]+/, "") : l.t)}</b><small>${esc(l.d.replace(/\(.*?\)/g, '').replace(/ · .*$/, '').trim())}</small></a></li>`).join('')}</ul>`;
for (const l of LOOKS) {
  const u = `/looks/${l.id.replace('look-', '')}/`, ds = l.lead.slice(0, 120);
  page(u, { title: `${l.t} 옷 정보`, desc: ds, cur: '/looks/', type: 'article', aff: true, ld: [art(l.t, ds, u), crumb([['어디꺼', '/'], ['무대 착장', '/looks/'], [l.t, u]])], body: `<article class="art wide"><p class="bc"><a href="/looks/">무대 착장</a></p><h1>${esc(l.t)}</h1><p class="cap">${esc(l.d)}</p><p>${esc(l.lead)}</p>${l.m.map(m => `<h2>${esc(m.n)}</h2><p>${esc(m.look)}</p><div class="cmp"><table><thead><tr><th>제품</th><th>가격</th><th>확인 정도</th></tr></thead><tbody>${[...m.i].sort((a, b) => OR[a[3]] - OR[b[3]]).map(x => `<tr><td>${x[4] ? `<a href="${esc(x[4])}" target="_blank" rel="noopener">${esc(x[0])} ${esc(x[1])}</a>` : `<b>${esc(x[0])}</b> ${esc(x[1])}`}${x[5] ? `<br><a class="mini" href="${cq(x[5])}" target="_blank" rel="noopener sponsored nofollow">쿠팡에서 찾기</a>` : ''}</td><td>${esc(x[2])}</td><td><i class="b ${x[3]}">${LB[x[3]]}</i></td></tr>`).join('')}</tbody></table></div>`).join('')}<p class="cap">「영상 표기만」은 정리 영상에 나온 이름이고 판매처나 기사로는 아직 확인하지 못했다는 뜻입니다.</p>${l.tips.map(t => `<h2>${esc(t[0])}</h2><p>${esc(t[1])}</p>`).join('')}<p class="src">출처: ${esc(l.src)} <a href="${esc(l.url)}" target="_blank" rel="noopener">원문 보기</a><br>사진과 방송 화면은 쓰지 않습니다. 입은 사람이 제품을 광고하거나 권한다는 뜻이 아닙니다.</p></article><section class="w sec"><div class="hd"><h2>다른 무대</h2><a href="/looks/">모두 보기</a></div>${lcards(LOOKS.filter(x => x !== l).slice(LOOKS.indexOf(l) % 15, LOOKS.indexOf(l) % 15 + 3))}</section>` });
}
page('/looks/', { title: '무대 착장: 아이돌이 무대에서 입은 옷 브랜드와 가격', desc: `아이돌이 무대에서 입은 옷 ${LOOKS.length}벌의 브랜드, 제품 이름, 가격을 확인 정도와 함께 정리했습니다.`, body: `<section class="w sec"><h1>무대 착장</h1>${TXT.looks.map(x => `<p class="in">${x}</p>`).join('')}${lcards([...LOOKS].reverse())}</section>` });

// ── 검색어 쪽
const body = p => p.map(x => x.startsWith('#') ? `<h2>${x.slice(1)}</h2>` : `<p>${x}</p>`).join('');
for (const g of TXT.topic) { const L = g.ids.map(i => { const d = D.find(x => x.id === i); if (!d) throw new Error('없는 제품 ' + i); return d; }), u = `/t/${g.u}/`; page(u, { title: g.t, desc: g.d, cur: '/guide/', type: 'article', aff: true, ld: [art(g.t, g.d, u), crumb([['어디꺼', '/'], [g.n, u]])], body: `<section class="w sec"><h1>${esc(g.t)}</h1><p class="in">${g.p[0]}</p>${grid(L, 1)}</section><article class="art">${body(g.p.slice(1))}<p class="src">제품마다 단 본인 영상·인터뷰 출처를 바탕으로 정리했습니다. 이름이 나온 사람이 제품을 광고하거나 권한다는 뜻이 아닙니다.</p></article>${hot(u)}` }); }

// ── 분류·목록
for (const [k, n] of KINDS) {
  const L = D.filter(d => kind(d) === k).reverse(); if (!L.length) continue; const T = TXT.kind[k];
  page(`/c/${k}/`, { title: T ? T.t : `스타가 직접 밝힌 ${n}`, desc: T ? T.d : `스타 본인이 영상과 인터뷰에서 직접 밝힌 ${n} ${L.length}개.`, index: !!T, aff: true, cur: L[0].cat === 'beauty' ? '/beauty/' : '/fashion/', ld: crumb([['어디꺼', '/'], [n, `/c/${k}/`]]), body: `<section class="w sec"><h1>스타가 직접 밝힌 ${n}<small>${L.length}개</small></h1>${T ? `<p class="in">${T.p[0]}</p>` : ''}${grid(L)}</section>${T ? `<article class="art">${T.p.slice(1).map(x => x.startsWith('#') ? `<h2>${x.slice(1)}</h2>` : `<p>${x}</p>`).join('')}</article>` : ''}` });
}
const KO = ['outer', 'bag', 'scent', 'shoes', 'makeup', 'lip', 'body', 'skin', 'oral', 'etc'];   // 2026-12 구글 트렌드 검색량 순
const kinds = L => `<ul class="kinds">${[...KINDS].sort((a, b) => KO.indexOf(a[0]) - KO.indexOf(b[0])).map(k => [k, L.filter(d => kind(d) === k[0]).length]).filter(x => x[1]).map(([k, n]) => `<li><a href="/c/${k[0]}/">${ico(k[0])}<b>${k[1]}</b><small>${n}</small></a></li>`).join('')}</ul>`;
for (const [c, n] of [['beauty', '뷰티'], ['fashion', '패션']]) { const L = D.filter(d => d.cat === c).reverse(), T = TXT[c]; page(`/${c}/`, { title: T.t, desc: T.d, aff: true, body: `<section class="w sec"><h1>${n}<small>${L.length}개</small></h1>${T.p.map(x => `<p class="in">${x}</p>`).join('')}${kinds(L)}${grid(L)}</section>` }); }
page('/all/', { title: '전체 제품과 검색', desc: `스타 본인이 직접 밝힌 제품 ${D.length}개를 이름, 브랜드, 품목으로 찾습니다.`, index: false, aff: true, body: `<section class="w sec"><h1 id="ah">전체 제품<small>${D.length}개</small></h1><div class="chips" id="chips"><button type="button" aria-pressed="true" data-k="">전체</button>${KINDS.map(k => `<button type="button" aria-pressed="false" data-k="${k[0]}">${k[1]}</button>`).join('')}</div>${grid([...D].reverse())}<p id="none" class="in" hidden>찾는 제품이 아직 없습니다. 브랜드나 스타 이름만 넣어 보세요. <a href="/contact/">궁금한 제품 알려 주기</a></p></section>` });
page('/like/', { title: '찜한 제품', desc: '이 기기에 찜해 둔 제품입니다.', index: false, aff: true, body: `<section class="w sec" id="liked"><h1>찜한 제품</h1>${grid(D)}<p id="none" class="in" hidden>아직 찜한 제품이 없습니다. 제품 카드의 하트를 누르면 여기에 모입니다. <a href="/all/">제품 보러 가기</a></p></section>` });
page('/star/', { title: `스타별로 찾기: 직접 밝힌 화장품과 옷 ${STARS.length}명`, desc: `${STARS.slice(0, 6).map(x => x[0]).join(', ')} 등 ${STARS.length}명이 직접 밝힌 제품을 이름으로 찾습니다.`, index: false, body: `<section class="w sec"><h1>스타별로 찾기<small>${STARS.length}명</small></h1><ul class="stars">${STARS.map(([w, L]) => `<li><a href="${surl(w)}"><b>${esc(w)}</b><small>${L.length}개</small></a></li>`).join('')}</ul></section>` });
for (const [w, L] of STARS) { const T = TXT.star[w]; page(surl(w), { title: T ? T.t : `${w}, 직접 밝힌 제품 ${L.length}개`, desc: T ? T.d : `${josa(w, '이', '가')} 본인 영상과 인터뷰에서 직접 밝힌 ${[...new Set(L.map(d => d.what))].slice(0, 4).join(', ')} 정보.`, index: !!T, aff: true, cur: '/star/', body: `<section class="w sec"><h1>${esc(w)}<small>직접 밝힌 제품 ${L.length}개</small></h1>${T ? T.p.map(x => `<p class="in">${x}</p>`).join('') : ''}${grid([...L].reverse())}</section>${hot(surl(w))}` }); }
page('/guide/', { title: '비교 가이드', desc: '스타 본인이 말한 이유와 쓰는 방법으로 같은 품목을 나란히 비교한 글입니다.', index: false, body: `<section class="w sec"><h1>비교 가이드</h1><p class="in">같은 품목을 쓰는 여러 사람의 말을 나란히 놓으면 내게 맞는 기준이 보입니다.</p>${gcards()}</section><section class="w sec"><h2>사람별·상황별 모음</h2><ul class="gl">${TXT.topic.map(g => `<li><a href="/t/${g.u}/"><span>${g.n}</span><b>${esc(g.t)}</b><small>제품 ${g.ids.length}개</small></a></li>`).join('')}</ul></section>` });
for (const [k, u] of [['about', '/about/'], ['contact', '/contact/'], ['privacy', '/privacy/'], ['terms', '/terms/']]) page(u, { title: TXT[k].t, desc: TXT[k].d, body: `<article class="art"><h1>${TXT[k].t}</h1>${TXT[k].p.map(x => x.startsWith('#') ? `<h2>${x.slice(1)}</h2>` : `<p>${x.replace(/\{MAIL\}/g, `<a href="mailto:${MAIL}">${MAIL}</a>`).replace(/\{N\}/g, D.length)}</p>`).join('')}</article>` });
page('/404.html', { title: '없는 쪽입니다', desc: '찾는 쪽이 없습니다.', index: false, body: `<section class="w sec"><h1>찾는 쪽이 없습니다</h1><p class="in">주소가 바뀌었거나 지워졌습니다. 위 검색창에 스타나 브랜드 이름을 넣어 보세요.</p><p><a class="btn" href="/">첫 화면으로</a></p></section>` });

// ── 첫 화면
const pick = (n, per) => { const o = [], a = {}, b = {}; for (const d of [...D].reverse()) { const k = kind(d); if ((a[d.who] || 0) < 1 && (b[k] || 0) < per) { o.push(d); a[d.who] = 1; b[k] = (b[k] || 0) + 1; } if (o.length === n) break; } return o; };
const HOTID = ['clinique-cheek-pop-nude-pop', 'bbia-overglaze', 'nivea-night-protect', 'chanel-n5-body-lotion', 'miss-dior-hair-mist', 'borotalco-crema-vellutante', 'aou-bodle-cream-blusher-06', 'dentiste-plus-white-pro', 'missha-cotton-blusher-lavender-perfume', 'fortre-hand-cream-nouveau', 'nars-blush-sex-appeal', 'tislo-peony-peach-rainbow-body-cream', 'amuse-dew-tint-13-water-peach', 'larosee-repair-hand-cream', 'yusimol-breath-mint-ball'].map(i => D.find(d => d.id === i));
const TOP = [...HOTID.filter(deal), ...pick(20, 2).filter(d => !HOTID.includes(d))].slice(0, 15), H = [['b1', 'lt', '그 가방, 어디꺼?', '스타가 본인 입으로 밝힌 가방과 신발만 모았습니다', '/fashion/', '패션 보기'], ['b2', 'dk', '그 립, 어디꺼?', '영상에서 직접 꺼내 보인 립 제품과 색 이름까지', '/c/lip/', '립 보기'], ['b3', 'lt', '겨울에 바르는 향', '향수 대신 핸드크림과 바디로션을 고른 사람들', '/c/body/', '핸드·바디 보기']];
page('/', { title: '어디꺼 | 스타가 직접 밝힌 화장품과 옷, 정확한 제품 이름', desc: `스타 ${STARS.length}명이 영상과 인터뷰에서 직접 밝힌 화장품·가방·신발·향수 ${D.length}개. 추측 없이 출처와 정확한 제품 이름을 알려 드립니다.`, aff: true, ld: { '@context': 'https://schema.org', '@type': 'WebSite', name: '어디꺼', url: BASE + '/', potentialAction: { '@type': 'SearchAction', target: BASE + '/all/?q={q}', 'query-input': 'required name=q' } }, body: `<div class="hero" id="hero">${H.map(([g, c, t, p, u, b], i) => `<a class="sl ${c}" href="${u}"><img src="/img/${g}.jpg" alt="" width="1600" height="900"${i ? ' loading="lazy"' : ' fetchpriority="high"'}><span class="tx"><strong>${t}</strong><span>${p}</span><em>${b}</em></span><i>AI 가상 모델</i></a>`).join('')}</div><div class="w hn" id="hn"><button type="button" aria-label="이전">‹</button><span>1 / 3</span><button type="button" aria-label="다음">›</button></div>
<section class="w sec first"><h1 class="vh">어디꺼, 스타가 직접 밝힌 화장품과 옷</h1>${kinds(D)}</section>
${hot('')}
<section class="w sec"><div class="hd"><h2>지금 쿠팡 가격을 확인한 제품</h2><a href="/all/">전체 ${D.length}개</a></div>${grid(TOP, 1)}</section>
<section class="rule"><div class="w"><h2>사진 보고 짐작하지 않습니다</h2><p>본인이 영상이나 인터뷰에서 직접 말한 제품만 올립니다. 협찬 영상과 그 브랜드 모델의 말은 뺍니다.</p><a href="/about/">올리는 기준 보기</a></div></section>
<section class="w sec"><div class="hd"><h2>스타별로 찾기</h2><a href="/star/">전체 ${STARS.length}명</a></div><ul class="stars">${STARS.slice(0, 12).map(([w, L]) => `<li><a href="${surl(w)}"><b>${esc(w)}</b><small>${L.length}개</small></a></li>`).join('')}</ul></section>
<section class="w sec"><div class="hd"><h2>나란히 놓고 고르기</h2><a href="/guide/">비교 가이드</a></div>${gcards()}</section>
<section class="w sec"><div class="hd"><h2>무대에서 입은 옷</h2><a href="/looks/">전체 ${LOOKS.length}벌</a></div>${lcards([...LOOKS].reverse().slice(0, 6))}</section>` });

// ── 부속 파일
fs.copyFileSync(path.join(SRC, 'style.css'), path.join(OUT, 'style.css')); fs.copyFileSync(path.join(SRC, 'app.js'), path.join(OUT, 'app.js'));
fs.writeFileSync(path.join(OUT, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12"/><path d="M20 24a12 12 0 1 1 16 11c-3 1.200-4 3-4 6v2" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="53" r="4.500" fill="#ff4800"/></svg>');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${MAP.map(u => `<url><loc>${BASE + u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${BASE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>어디꺼</title><link>${BASE}/</link><description>스타가 직접 밝힌 화장품과 옷</description>${[...D].reverse().slice(0, 30).map(d => `<item><title>${esc(d.who + ' ' + d.what + ', ' + short(d) + ' ' + d.name)}</title><link>${BASE}/p/${d.id}/</link><guid>${BASE}/p/${d.id}/</guid><description>${esc(d.why || '')}</description></item>`).join('')}</channel></rss>`);
fs.writeFileSync(path.join(OUT, 'CNAME'), HOST + '\n'); fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
const ix = REP.filter(r => r[1]).sort((a, b) => a[2] - b[2]); console.log('쪽', REP.length, '검색에 여는 쪽', ix.length, '가장 짧은 쪽', ix.slice(0, 5).map(r => r[0] + ' ' + r[2]).join(', ')); const tt = {}; REP.forEach(r => tt[r[3]] = (tt[r[3]] || 0) + 1); console.log('같은 제목', Object.entries(tt).filter(x => x[1] > 1).map(x => x[0]));
