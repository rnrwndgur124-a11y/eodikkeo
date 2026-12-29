(function () {
  var K = 'ed_like', L = []; try { L = JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { }
  var $ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }, em = document.querySelector('.like em');
  function draw() { $('[data-id]').forEach(function (b) { var on = L.indexOf(b.dataset.id) >= 0; b.setAttribute('aria-pressed', on); if (b.classList.contains('hb2')) b.textContent = on ? '찜했어요' : '찜하기'; }); em.hidden = !L.length; em.textContent = L.length; var q = document.getElementById('liked'); if (q) { var n = 0; $('#liked .p').forEach(function (p) { var on = L.indexOf(p.querySelector('.hb').dataset.id) >= 0; p.hidden = !on; n += on; }); document.getElementById('none').hidden = n > 0; } }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (!b) return; var i = L.indexOf(b.dataset.id); if (i < 0) L.push(b.dataset.id); else L.splice(i, 1); try { localStorage.setItem(K, JSON.stringify(L)); } catch (x) { } draw(); }); draw();
  var ch = document.getElementById('chips'); if (ch) {
    var P = new URLSearchParams(location.search), v = (P.get('q') || '').trim(), k = '', inp = document.querySelector('header input'); inp.value = v;
    var run = function () { var w = v.toLowerCase().split(/\s+/).filter(Boolean), n = 0; $('.grid .p').forEach(function (p) { var on = (!k || p.dataset.k === k) && w.every(function (x) { return p.dataset.s.indexOf(x) >= 0; }); p.hidden = !on; n += on; }); document.getElementById('none').hidden = n > 0; var h = document.getElementById('ah'), s = document.createElement('small'); s.textContent = n + '개'; h.textContent = v ? '“' + v + '” 찾은 제품' : '전체 제품'; h.appendChild(s); };
    ch.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; k = b.dataset.k; $('#chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); run(); });
    inp.addEventListener('input', function () { v = inp.value.trim(); run(); }); inp.form.addEventListener('submit', function (e) { e.preventDefault(); inp.blur(); }); run();
  }
  var sr = document.querySelector('.srt'); if (sr) {
    var g = sr.parentNode.querySelector('.grid'), org = Array.prototype.slice.call(g.children);
    sr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var o = b.dataset.o; $('.srt button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      (o ? org.slice().sort(function (x, y) { var a = +x.dataset.p, c = +y.dataset.p; return !a - !c || (o === 'a' ? a - c : c - a); }) : org).forEach(function (x) { g.appendChild(x); }); });
  }
  var H = document.getElementById('hero'); if (H) {
    var N = document.getElementById('hn'), B = N.querySelectorAll('button'), T = N.querySelector('span'), c = H.children.length, at = function () { return Math.round(H.scrollLeft / H.clientWidth); };
    var go = function (i) { H.scrollTo({ left: H.clientWidth * ((i + c) % c) }); }, tm = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : setInterval(function () { if (!document.hidden) go(at() + 1); }, 6000);
    B[0].onclick = function () { clearInterval(tm); go(at() - 1); }; B[1].onclick = function () { clearInterval(tm); go(at() + 1); }; H.addEventListener('pointerdown', function () { clearInterval(tm); }); H.addEventListener('scroll', function () { T.textContent = at() + 1 + ' / ' + c; }, { passive: true });
  }
})();
