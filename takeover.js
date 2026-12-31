// Point at (or tap) a brand tile and the whole page puts that brand on.
(function () {
  var root = document.documentElement, tiles = document.getElementById('tiles'), show = document.getElementById('show');
  var data = JSON.parse(document.getElementById('brands').textContent), meta = document.querySelector('meta[name=theme-color]');
  var now = '', timer = 0, touch = false, was = '';
  if (matchMedia('(hover:none)').matches) document.querySelector('.hov').textContent = 'Tap one';

  function wear(a) {
    clearTimeout(timer);
    var k = a.getAttribute('data-b');
    if (k === now) return;
    if (now) root.classList.remove('w-' + now); else was = meta.content;
    [].forEach.call(tiles.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
    now = k; a.classList.add('on');
    root.classList.add('w-' + k); root.setAttribute('data-brand', k);
    show.querySelector('.s').innerHTML = data[k][0];
    if ((window.sitesUp || {})[k]) show.querySelector('.st').classList.add('up');
    show.querySelector('h2').textContent = data[k][1];
    show.querySelector('p').textContent = data[k][2];
    show.querySelector('.to').href = '#p-' + k;
    var m = show.querySelector('.mark'), art = a.querySelector('svg,img');
    m.textContent = art ? '' : '$_';
    if (art) m.appendChild(art.cloneNode(true));
    show.classList.remove('in'); void show.offsetWidth; show.classList.add('in');
    meta.content = getComputedStyle(root).getPropertyValue('--b').trim();
  }
  function off() {
    clearTimeout(timer);
    if (!now) return;
    root.classList.remove('w-' + now); root.removeAttribute('data-brand'); now = '';
    [].forEach.call(tiles.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
    meta.content = was;
  }
  function soon(fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); }

  tiles.addEventListener('pointerover', function (e) {
    var a = e.target.closest('a');
    if (a && e.pointerType === 'mouse') soon(function () { wear(a); }, now ? 40 : 90);
  });
  tiles.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') soon(off, 260); });
  tiles.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; });
  tiles.addEventListener('focusin', function (e) { if (!touch && e.target.matches(':focus-visible')) wear(e.target); });
  tiles.addEventListener('focusout', function () { if (!touch) soon(off, 120); });
  tiles.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (touch && a.getAttribute('data-b') !== now) { e.preventDefault(); wear(a); } else off();
  });
  show.querySelector('.to').addEventListener('click', function () { setTimeout(off, 0); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') off(); });
  [].forEach.call(document.querySelectorAll('.chip'), function (c) { c.addEventListener('click', off, true); });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { if (!es[0].isIntersecting) off(); }).observe(tiles);
})();
