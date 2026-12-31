// "Put your name on it": shows a visitor's business in six ready-made looks.
// Everything happens in the page. What they type is never saved or sent.
(function () {
  var TRADES = {
    paint: { n: 'Painting', h: 'A fresh coat changes everything.', p: 'Interior and exterior painting, with crisp lines and a clean house when we leave.', s: ['Interiors', 'Exteriors', 'Cabinets'], c: 'Get an estimate',
      a: '<rect class="m2" x="18" y="86" width="104" height="96"/><rect class="m1" x="12" y="30" width="130" height="50" rx="8"/><path class="l" d="M142 55h32v44h-62v22"/><rect class="m3" x="102" y="118" width="20" height="64" rx="8"/>' },
    yard: { n: 'Landscaping', h: 'Come home to a better yard.', p: 'Mowing, planting and cleanups, on a schedule you don’t have to think about.', s: ['Lawn care', 'Planting', 'Cleanups'], c: 'Get a quote',
      a: '<circle class="m2" cx="150" cy="58" r="30"/><rect class="m3" x="59" y="70" width="11" height="86"/><circle class="m1" cx="64" cy="52" r="38"/><circle class="m1" cx="42" cy="74" r="25"/><circle class="m1" cx="87" cy="76" r="27"/><path class="m3" d="M0 152q54-38 108-12t92-10v70H0z"/><path class="m1" d="M0 176q70-30 126-8t74-6v38H0z"/>' },
    clean: { n: 'Cleaning', h: 'Walk in to clean.', p: 'Homes and offices, cleaned the way you’d do it if you had the time.', s: ['Homes', 'Offices', 'Move-outs'], c: 'Book a cleaning',
      a: '<rect class="m3" x="26" y="22" width="148" height="156" rx="6"/><path class="m2" d="M38 34h58v62H38zM104 34h58v62h-58zM38 104h58v62H38zM104 104h58v62h-58z"/><path class="m1" d="M134 44l7 23 23 7-23 7-7 23-7-23-23-7 23-7zM66 112l5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/>' },
    fix: { n: 'Plumbing and HVAC', h: 'Something leaking? We’re on it.', p: 'Plumbing, heating and air, explained in plain English before any work starts.', s: ['Repairs', 'Installs', 'Tune-ups'], c: 'Call us',
      a: '<path class="m1" d="M22 74h74V52H72V34h66v18h-24v22h20q44 0 44 44v10h-38v-8q0-10-10-10H22z"/><rect class="m3" x="10" y="62" width="18" height="60" rx="4"/><path class="m2" d="M159 142q20 26 20 38a20 20 0 0 1-40 0q0-12 20-38z"/>' },
    food: { n: 'Restaurant or café', h: 'Come hungry.', p: 'Good food, made here, by people who’ll remember your order.', s: ['The menu', 'Catering', 'Find us'], c: 'See the menu',
      a: '<path class="l" d="M72 72q-14-14 0-28t0-28M104 72q-14-14 0-28t0-28M136 72q-14-14 0-28t0-28"/><path class="m1" d="M18 92h164q0 62-52 78H70Q18 154 18 92z"/><path class="m2" d="M18 92h164l-3 20H21z"/><rect class="m3" x="58" y="172" width="84" height="12" rx="6"/>' },
    hair: { n: 'Salon or barber', h: 'Leave looking like you, only better.', p: 'Cuts and color from someone who listens first.', s: ['Cuts', 'Color', 'Appointments'], c: 'Book a chair',
      a: '<rect class="m3" x="70" y="14" width="60" height="20" rx="10"/><rect class="m2" x="76" y="38" width="48" height="124"/><path class="m1" d="M76 62l48-24v26l-48 24zM76 112l48-24v26l-48 24zM76 162l48-24v24z"/><rect class="m3" x="70" y="166" width="60" height="20" rx="10"/>' },
    shop: { n: 'Shop', h: 'Things you’ll actually keep.', p: 'A small shop with a good eye. Come in and look around.', s: ['New in', 'Gifts', 'Visit us'], c: 'Come see us',
      a: '<rect class="m3" x="28" y="80" width="144" height="102"/><rect class="m2" x="42" y="98" width="64" height="56"/><rect class="m2" x="120" y="98" width="38" height="84"/><path class="m1" d="M20 30h160l12 44q-16 20-32 0-15 20-30 0-15 20-30 0-15 20-30 0-15 20-30 0-16 20-32 0z"/>' },
    other: { n: 'Something else', h: 'Good work, close to home.', p: 'What you do, who it’s for and how to reach you, all in one place.', s: ['What we do', 'Who we help', 'Get in touch'], c: 'Get in touch',
      a: '<path class="m1" d="M20 182V100a40 40 0 0 1 80 0v82z"/><circle class="m2" cx="142" cy="60" r="40"/><path class="m3" d="M108 182l36-68 36 68z"/>' }
  };
  var LOOKS = [['heritage', 'Heritage'], ['poster', 'Poster'], ['breeze', 'Breeze'], ['studio', 'Studio'], ['velvet', 'Velvet'], ['lantern', 'Lantern']];
  var $ = function (id) { return document.getElementById(id); };
  var form = $('you-form'), input = $('you-name'), trade = $('you-trade'), sign = $('you-sign'), box = $('yours'), page = $('yw'), at = 0, opener = null;

  function name() { return input.value.replace(/\s+/g, ' ').trim(); }
  function initials(s) {
    var w = s.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(function (x) { return x && !/^(the|and|of|co|llc|inc)$/i.test(x); });
    if (!w.length) return s.charAt(0).toUpperCase();
    return (w[0].charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase();
  }
  // Shrinks one line of text until it fits its box
  function fit(el, max, min) {
    var size = max; el.style.fontSize = size + 'px';
    while (el.scrollWidth > el.clientWidth + 1 && size > min) { size -= 2; el.style.fontSize = size + 'px'; }
  }
  function signs() {
    var n = name() || 'Your business';
    sign.setAttribute('data-look', LOOKS[at][0]);
    sign.querySelector('.mk').textContent = initials(n);
    var t = sign.querySelector('.nm'); t.textContent = n; fit(t, 58, 18);
    sign.querySelector('svg').innerHTML = TRADES[trade.value].a;
  }
  function draw() {
    var n = name() || 'Your business', t = TRADES[trade.value], k = LOOKS[at];
    page.setAttribute('data-look', k[0]);
    page.querySelector('.mk').textContent = initials(n);
    page.querySelector('.nm').textContent = n;
    page.querySelector('h2').textContent = t.h;
    page.querySelector('.tx p').textContent = t.p;
    page.querySelectorAll('.c').forEach(function (c) { c.textContent = t.c; });
    page.querySelectorAll('.sv li').forEach(function (li, i) { li.textContent = t.s[i]; });
    page.querySelector('.art').innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true">' + t.a + '</svg>';
    page.classList.remove('in'); void page.offsetWidth; page.classList.add('in');
    page.scrollTop = 0;
    fit(page.querySelector('.nm'), innerWidth < 700 ? 26 : 34, 14);
    $('yn').textContent = k[1];
    box.querySelectorAll('.dots button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === at); });
    $('ywant').href = 'mailto:gray@theglencovegroup.com?subject=' + encodeURIComponent('A site for ' + n) + '&body=' +
      encodeURIComponent('Hi Gray,\n\nI run ' + n + ' (' + t.n.toLowerCase() + '). I tried the preview on your site and liked the ' + k[1] + ' look.\n\nWhat I need most is ');
    signs();
  }
  function go(i) { at = (i + LOOKS.length) % LOOKS.length; draw(); }

  Object.keys(TRADES).forEach(function (k) { trade.add(new Option(TRADES[k].n, k)); });
  box.querySelector('.dots').innerHTML = LOOKS.map(function (l) { return '<button type="button" data-look="' + l[0] + '" aria-label="' + l[1] + ' look" aria-pressed="false"></button>'; }).join('');
  box.querySelector('.dots').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) go([].indexOf.call(b.parentNode.children, b));
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!name()) { input.focus(); $('you-err').hidden = false; return; }
    opener = document.activeElement;
    box.showModal(); document.documentElement.classList.add('locked'); draw(); $('ynext').focus();
  });
  input.addEventListener('input', function () { $('you-err').hidden = true; signs(); });
  trade.addEventListener('change', signs);
  $('you-flip').addEventListener('click', function () { at = (at + 1) % LOOKS.length; signs(); });
  $('ynext').addEventListener('click', function () { go(at + 1); });
  $('yclose').addEventListener('click', function () { box.close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
  });
  box.addEventListener('close', function () { document.documentElement.classList.remove('locked'); if (opener) opener.focus({ preventScroll: true }); });
  addEventListener('resize', function () { if (box.open) fit(page.querySelector('.nm'), innerWidth < 700 ? 26 : 34, 14); signs(); });
  signs();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(signs);

  // Live means live: the dot only pulses after this visitor's browser gets an answer from the site.
  function check(el) {
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch(el.getAttribute('data-check'), { mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctl && ctl.signal }).then(function () {
      clearTimeout(t); el.classList.add('up'); el.querySelector('span').textContent = 'Live, checked just now';
    }).catch(function () { clearTimeout(t); });
  }
  var lives = [].slice.call(document.querySelectorAll('.st[data-check]'));
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); check(e.target); } }); });
    lives.forEach(function (el) { io.observe(el); });
  }
})();
