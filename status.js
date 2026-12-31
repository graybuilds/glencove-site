// Status icons on the project headers
(function () {
  // Live means live: the dot only pulses after this visitor's browser gets an answer from the site.
  function check(el) {
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch(el.getAttribute('data-check'), { mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctl && ctl.signal }).then(function () {
      clearTimeout(t); (window.sitesUp = window.sitesUp || {})[el.closest('.world').id.slice(2)] = true; el.classList.add('up'); el.querySelector('span').textContent = 'Live, checked just now';
    }).catch(function () { clearTimeout(t); });
  }
  var lives = [].slice.call(document.querySelectorAll('.st[data-check]'));
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); lives.forEach(check); } }); });
    io.observe(document.getElementById('tiles'));
    lives.forEach(function (el) { io.observe(el); });
  }
})();
