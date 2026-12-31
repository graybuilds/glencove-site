(function () {
  var root = document.documentElement, look = document.getElementById('look'), menu = document.getElementById('menu');
  var chips = [].slice.call(document.querySelectorAll('.chip')), meta = document.querySelector('meta[name=theme-color]');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var kept = root.getAttribute('data-mode'), hero = document.querySelector('.chips'), pick = document.querySelector('.pick');
  var bar = { color: '#FFC93C', paper: '#F1EBDD', night: '#101012', glass: '#DEEBF8', matrix: '#000000' };

  function open(on) { if (!on) back(); menu.hidden = !on; look.setAttribute('aria-expanded', on); }
  function paint() {
    var m = root.getAttribute('data-mode');
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-set') === kept); });
    meta.setAttribute('content', bar[m]);
    rain(m === 'matrix' && !still.matches);
  }
  function set(m) {
    function go() { root.setAttribute('data-mode', m); paint(); }
    clearTimeout(wait); kept = m; box = null; root.style.overflowAnchor = '';
    if (root.getAttribute('data-mode') === m) paint();
    else if (document.startViewTransition && !still.matches) document.startViewTransition(go); else go();
    try { localStorage.setItem('gc-mode', m); } catch (e) {}
  }

  // Hover tries a mode on, click keeps it, moving away puts the page back.
  // Layouts differ per mode, so whatever you are pointing at or reading is held in place.
  var wait = 0, box = null, group = null, hold = null, holdY = 0, menuAt = null, px = -1, py = -1, loaded = false;
  function top(el) { return el.getBoundingClientRect().top; }
  function pin() {
    if (hold) {
      var d = top(hold) - holdY;
      if (Math.abs(d) >= 1) scrollTo({ top: scrollY + d, behavior: 'instant' });
      d = holdY - top(hold);
      if (group === hero && d >= 1) pick.style.marginTop = parseFloat(getComputedStyle(pick).marginTop) + d + 'px';
    }
    if (group === menu) {
      menu.style.transform = '';
      var r = menu.getBoundingClientRect();
      menu.style.transform = 'translate(' + (menuAt.left - r.left) + 'px,' + (menuAt.top - r.top) + 'px)';
    }
  }
  function swap(m) {
    if (hold) holdY = top(hold);
    pick.style.marginTop = '';
    root.setAttribute('data-mode', m); paint(); pin();
  }
  function tryOn(c) {
    var m = c.getAttribute('data-set');
    if (!box) {
      if (m === kept) return;
      group = c.closest('.menu') || hero; box = group.getBoundingClientRect(); menuAt = box;
      root.style.overflowAnchor = 'none';
      hold = group === hero ? hero : scrollY < 40 ? null : document.elementFromPoint(innerWidth * .3, 130);
      if (hold && (hold === root || hold === document.body)) hold = null;
    }
    if (root.getAttribute('data-mode') !== m) swap(m);
  }
  function back() {
    clearTimeout(wait);
    if (!box) return;
    if (root.getAttribute('data-mode') !== kept) swap(kept);
    menu.style.transform = ''; box = hold = null; root.style.overflowAnchor = '';
  }
  function within(r) { return px > r.left - 10 && px < r.right + 10 && py > r.top - 10 && py < r.bottom + 10; }
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.getElementById('pk').textContent = 'Same site, five designs. Point at one to try it, click to keep it.';
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || (e.clientX === px && e.clientY === py)) return;
      px = e.clientX; py = e.clientY;
      var c = e.target.closest && e.target.closest('.chip');
      if (!c && !box) { clearTimeout(wait); return; }
      if (c && !loaded && document.fonts) {
        loaded = true;
        chips.forEach(function (x) { var f = getComputedStyle(x); document.fonts.load(f.fontWeight + ' 20px ' + f.fontFamily); });
      }
      clearTimeout(wait);
      if (c) wait = setTimeout(function () { tryOn(c); }, box ? 60 : 130);
      else if (!within(group.getBoundingClientRect()) && !within(box)) wait = setTimeout(back, 160);
    });
    root.addEventListener('pointerleave', function () { px = -1; clearTimeout(wait); wait = setTimeout(back, 160); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (box) pin(); });
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { set(c.getAttribute('data-set')); }); });
  look.addEventListener('click', function () { open(menu.hidden); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.look')) open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') back();
    if (e.key === 'Escape' && !menu.hidden) { open(false); look.focus(); } });

  // Code rain, only while Matrix is on and the hero is on screen
  var cv = document.getElementById('rain'), cx = cv.getContext('2d'), timer = 0, want = false, seen = true, drops = [], S = 18;
  function size() {
    if (!want) return;
    cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; drops = [];
    for (var i = 0; i < cv.width / S; i++) drops.push(Math.random() * cv.height / S | 0);
  }
  function tick() {
    cx.fillStyle = 'rgba(0,0,0,.09)'; cx.fillRect(0, 0, cv.width, cv.height);
    cx.fillStyle = '#00FF66'; cx.font = S - 3 + 'px Plex, monospace';
    drops.forEach(function (y, i) {
      cx.fillText('GLENCOVE0123456789<>/{}=+'.charAt(Math.random() * 25 | 0), i * S, y * S);
      drops[i] = y * S > cv.height && Math.random() > .96 ? 0 : y + 1;
    });
  }
  function run() { clearInterval(timer); timer = want && seen ? setInterval(tick, 70) : 0; }
  function rain(on) { if (on !== want) { want = on; size(); if (!on) cx.clearRect(0, 0, cv.width, cv.height); } run(); }
  addEventListener('resize', function () { size(); if (!box) pick.style.marginTop = ''; });
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(cv.parentNode);
  if (still.addEventListener) still.addEventListener('change', paint);
  paint();
})();
