(function () {
  var root = document.documentElement, look = document.getElementById('look'), menu = document.getElementById('menu');
  var chips = [].slice.call(document.querySelectorAll('.chip')), meta = document.querySelector('meta[name=theme-color]');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var bar = { color: '#FFC93C', paper: '#F1EBDD', night: '#101012', glass: '#DEEBF8', matrix: '#000000' };

  function open(on) { menu.hidden = !on; look.setAttribute('aria-expanded', on); }
  function paint() {
    var m = root.getAttribute('data-mode');
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-set') === m); });
    meta.setAttribute('content', bar[m]);
    rain(m === 'matrix' && !still.matches);
  }
  function set(m) {
    function go() { root.setAttribute('data-mode', m); paint(); }
    if (document.startViewTransition && !still.matches) document.startViewTransition(go); else go();
    try { localStorage.setItem('gc-mode', m); } catch (e) {}
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { set(c.getAttribute('data-set')); }); });
  look.addEventListener('click', function () { open(menu.hidden); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.look')) open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { open(false); look.focus(); } });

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
  addEventListener('resize', size);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(cv.parentNode);
  if (still.addEventListener) still.addEventListener('change', paint);
  paint();
})();
