// Opens a project demo in a dialog. Each demo file loads only when someone opens it.
(function () {
  var box = document.getElementById('demo'), stage = box.querySelector('.stage'), title = box.querySelector('h2'), stop = null, opener = null;
  function close() { box.close(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-demo],[data-src]');
    if (!b) return;
    opener = b;
    title.textContent = b.getAttribute('data-name');
    stage.innerHTML = '<p class="load">Loading the demo…</p>';
    box.showModal();
    document.documentElement.classList.add('locked');
    var src = b.getAttribute('data-src');
    if (src) {
      var f = document.createElement('iframe');
      f.title = b.getAttribute('data-name') + ' demo';
      f.src = src;
      f.onload = function () { var l = stage.querySelector('.load'); if (l) l.remove(); };
      stage.appendChild(f);
      return;
    }
    import('./demos/' + b.getAttribute('data-demo') + '.js').then(function (m) {
      if (!box.open) return;
      stage.innerHTML = '';
      var host = document.createElement('div');
      host.className = 'host';
      stage.appendChild(host);
      stop = m.mount(host);
    }).catch(function () {
      stage.innerHTML = '<p class="load">The demo didn’t load. Close this and try again.</p>';
    });
  });
  box.querySelector('.x').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  box.addEventListener('close', function () {
    if (stop) stop();
    stop = null; stage.innerHTML = '';
    document.documentElement.classList.remove('locked');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
