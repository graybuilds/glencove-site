// Ballpark demo. The questions, rates, condition factors, price range and lead text
// come from the working widget in the Ballpark project. Nothing here is saved or sent.
const PROJECTS = [
  { k: 'ext', name: 'Exterior paint', sms: 'Exterior repaint', base: 2.1, unit: 'sq ft', min: 400, max: 5000, step: 100, start: 1800,
    icon: '<path d="M3 12 12 4l9 8M5.5 10v10h13V10M10 20v-6h4v6"/>' },
  { k: 'int', name: 'Interior paint', sms: 'Interior repaint', base: 1.7, unit: 'sq ft', min: 400, max: 5000, step: 100, start: 1800,
    icon: '<path d="M4 4h13v5H4zM17 6.5h3v5h-9V15M9.5 15h3v6h-3z"/>' },
  { k: 'fence', name: 'Fence install', sms: 'Fence install', base: 32, unit: 'linear ft', min: 50, max: 600, step: 10, start: 180,
    icon: '<path d="M4 20V7l2-2.5L8 7v13M10 20V7l2-2.5L14 7v13M16 20V7l2-2.5L20 7v13M2.5 11h19M2.5 16h19"/>' },
  { k: 'roof', name: 'Roof replacement', sms: 'Roof replacement', base: 5.4, unit: 'sq ft', min: 400, max: 5000, step: 100, start: 1800,
    icon: '<path d="M2.5 14 12 5l9.5 9M6 17l6-5.5 6 5.5M9 20l3-3 3 3"/>' },
];
const CONDITIONS = [
  { k: 'good', name: 'Good shape', short: 'Good', mult: 1 },
  { k: 'fair', name: 'Fair, some wear', short: 'Fair', mult: 1.18 },
  { k: 'rough', name: 'Rough, needs prep', short: 'Rough', mult: 1.42 },
];
const LOW = 0.88, HIGH = 1.16;
const PHOTOS = [
  '<rect width="60" height="44" fill="#BFD9E6"/><path d="M0 14h60M0 21h60M0 28h60M0 35h60" stroke="#8FB3C4"/><path d="M8 14l5 4-3 5 6 3M40 28l6 2-2 5" stroke="#6B5B4A" stroke-width="2" fill="none"/>',
  '<rect width="60" height="44" fill="#E6D5B8"/><rect x="15" y="7" width="30" height="30" fill="#7FA8C9" stroke="#fff" stroke-width="4"/><path d="M30 7v30M15 22h30" stroke="#fff" stroke-width="3"/>',
  '<rect width="60" height="44" fill="#CFE3C4"/><rect x="20" y="8" width="20" height="36" fill="#A4532F"/><rect x="24" y="13" width="12" height="11" fill="#C9764F"/><circle cx="36" cy="28" r="1.8" fill="#F2D27A"/>',
];
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
const thumb = (i) => `<svg viewBox="0 0 60 44" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PHOTOS[i]}</svg>`;

const CSS = `
:host{all:initial}
*{box-sizing:border-box;margin:0}
.page{--bg:#101114;--card:#16181c;--card2:#1c1f24;--line:rgba(255,255,255,.12);--txt:#f5f5f7;--mut:#b4b4bc;--acc:#30d158;
  min-height:100%;background:#D9F2E1;color:#0F2A1B;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;
  padding:clamp(16px,3vw,44px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(20px,3.5vw,52px);align-items:start;max-width:1120px;margin:0 auto}
h2{font-size:18px;line-height:1.3;margin-bottom:10px;font-weight:650}
.widget{background:var(--card);color:var(--txt);border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(10,50,28,.28)}
.head{display:flex;align-items:center;gap:10px;padding:14px 20px;background:var(--card2);border-bottom:1px solid var(--line);font-weight:600;font-size:15px}
.head i{width:22px;height:22px;border-radius:7px;background:#4a6cf7}
.body{padding:22px 20px 18px;min-height:436px;display:flex;flex-direction:column}
.q{font-size:18px;font-weight:650;margin-bottom:12px;letter-spacing:-.01em;outline:0;color:var(--txt)}
.q small,.val small{font-weight:400;color:var(--mut);font-size:14px}
.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.opts.one{grid-template-columns:1fr}
button{font:inherit;cursor:pointer;color:inherit}
.opt{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 14px;border-radius:14px;background:var(--bg);border:1.5px solid var(--line);text-align:left;font-size:15px;font-weight:500;color:var(--txt)}
.opt svg{width:26px;height:26px;flex:none;fill:none;stroke:var(--acc);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.opt:hover{border-color:rgba(255,255,255,.32)}
.opt[aria-pressed=true]{border-color:var(--acc);background:rgba(48,209,88,.14)}
.val{font-size:32px;font-weight:700;letter-spacing:-.02em;line-height:1.2}
input[type=range]{width:100%;height:44px;accent-color:var(--acc);margin:2px 0 14px;display:block}
.foot{margin-top:auto;padding-top:20px;display:flex;gap:10px}
.btn{flex:1;min-height:48px;border:0;border-radius:99px;font-weight:650;background:var(--acc);color:#04220e;padding:0 18px}
.btn.g{background:rgba(255,255,255,.12);color:var(--txt)}
.btn:disabled{opacity:.42;cursor:not-allowed}
:focus-visible{outline:3px solid #7CC4FF;outline-offset:2px}
.photos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.photo{padding:0;border:2px solid transparent;border-radius:14px;overflow:hidden;background:none;aspect-ratio:60/44;position:relative;opacity:.62}
.photo svg{width:100%;height:100%;display:block}
.photo[aria-pressed=true]{border-color:var(--acc);opacity:1}
.photo[aria-pressed=true]::after{content:"";position:absolute;right:7px;top:7px;width:20px;height:20px;border-radius:50%;background:var(--acc)}
.photo[aria-pressed=true]::before{content:"";position:absolute;z-index:1;right:14px;top:10px;width:5px;height:9px;border:solid #04220e;border-width:0 2px 2px 0;transform:rotate(42deg)}
.note{font-size:14px;color:var(--mut);margin-top:14px}
.mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:16px}
.ring{width:56px;height:56px;border-radius:50%;border:3px solid rgba(255,255,255,.16);border-top-color:var(--acc);animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.range{font-size:clamp(32px,6vw,44px);font-weight:700;letter-spacing:-.035em;color:var(--acc);line-height:1.1;text-align:center;margin:6px 0 10px}
.c{text-align:center}
label{display:block;font-size:14px;color:var(--mut);margin-top:12px}
label input{display:block;width:100%;min-height:48px;margin-top:5px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--txt);font:inherit;padding:0 14px}
.dots{display:flex;gap:6px;justify-content:center;padding-bottom:18px}
.dots i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.24)}.dots i.on{background:var(--acc);width:20px}
.phone{background:#0b0c0e;border-radius:34px;padding:12px;max-width:350px}
.screen{background:#15171b;border-radius:24px;padding:16px 14px 20px;min-height:236px;color:var(--txt)}
.from{text-align:center;font-size:13px;color:var(--mut);margin-bottom:12px}
.sms{background:#24272d;border-radius:18px 18px 18px 6px;padding:14px;font-size:15px;line-height:1.55}
.sms b{color:var(--acc)}
.sms div{display:flex;gap:6px;margin-top:10px}.sms svg{flex:1;height:46px;border-radius:8px;min-width:0}
.wait{color:var(--mut);font-size:15px;text-align:center;padding:52px 18px}
.math{margin-top:26px;padding-top:20px;border-top:1.5px solid rgba(15,42,27,.24)}
.math p{color:#234433}
.math table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.math td{padding:7px 0;border-bottom:1px solid rgba(15,42,27,.16)}.math td:last-child{text-align:right;font-weight:650}
.cap{font-size:14px;color:#234433;margin:10px 0 0;max-width:350px}
@media(max-width:760px){.page{grid-template-columns:minmax(0,1fr)}.body{min-height:420px;padding-inline:16px}.phone,.cap{max-width:none}.opt{padding-inline:12px;gap:9px}}
@media(prefers-reduced-motion:reduce){.ring{animation:none}}
`;

export function mount(host) {
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${CSS}</style><div class="page">
    <section class="widget" aria-label="Estimate widget"><div class="head"><i></i>Pelican Lane Home Co.</div><div class="body"></div><div class="dots" aria-hidden="true"></div></section>
    <section class="side"><h2>What the contractor gets</h2><div class="phone"><div class="screen" aria-live="polite"></div></div>
    <p class="cap">A mock-up of the lead text. No message is sent.</p><div class="math"></div></section></div>`;
  const $ = (s) => root.querySelector(s), all = (s) => [...root.querySelectorAll(s)];
  const body = $('.body'), screen = $('.screen'), math = $('.math');
  let s, timer = 0;

  const project = () => PROJECTS.find((p) => p.k === s.project);
  const condition = () => CONDITIONS.find((c) => c.k === s.condition);
  const mid = () => s.size * project().base * condition().mult;
  const press = (sel, on) => all(sel).forEach((b) => b.setAttribute('aria-pressed', on(b)));

  function show(step, html, focus = true) {
    s.step = step;
    body.innerHTML = html;
    $('.dots').innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i === Math.min(step, 3) ? 'on' : ''}"></i>`).join('');
    if (focus) { const q = $('.q'); if (q) q.focus({ preventScroll: true }); }
  }
  const click = (sel, fn) => { $(sel).onclick = fn; };

  function pick(focus) {
    show(0, `<h3 class="q" tabindex="-1">What’s the project?</h3><div class="opts">${PROJECTS.map((p) =>
      `<button class="opt" data-k="${p.k}" aria-pressed="${s.project === p.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>${p.name}</button>`).join('')}</div>
      <div class="foot"><button class="btn" id="next" ${s.project ? '' : 'disabled'}>Next</button></div>`, focus);
    all('.opt').forEach((b) => { b.onclick = () => {
      if (s.project !== b.dataset.k) { s.project = b.dataset.k; s.size = project().start; }
      press('.opt', (x) => x === b); $('#next').disabled = false;
    }; });
    click('#next', size);
  }

  function size() {
    const p = project();
    show(1, `<h3 class="q" tabindex="-1">Roughly how big?</h3><div class="val"><span>${s.size.toLocaleString()}</span> <small>${p.unit}</small></div>
      <input type="range" aria-label="Size in ${p.unit}" min="${p.min}" max="${p.max}" step="${p.step}" value="${s.size}">
      <h3 class="q">Current condition?</h3><div class="opts one">${CONDITIONS.map((c) =>
      `<button class="opt" data-k="${c.k}" aria-pressed="${s.condition === c.k}">${c.name}</button>`).join('')}</div>
      <div class="foot"><button class="btn g" id="back">Back</button><button class="btn" id="next" ${s.condition ? '' : 'disabled'}>Next</button></div>`);
    $('input').oninput = (e) => { s.size = +e.target.value; $('.val span').textContent = s.size.toLocaleString(); };
    all('.opt').forEach((b) => { b.onclick = () => { s.condition = b.dataset.k; press('.opt', (x) => x === b); $('#next').disabled = false; }; });
    click('#back', () => pick(true));
    click('#next', photos);
  }

  function photos() {
    show(2, `<h3 class="q" tabindex="-1">Add photos <small>(optional)</small></h3><div class="photos">${PHOTOS.map((_, i) =>
      `<button class="photo" data-i="${i}" aria-pressed="${s.photos.includes(i)}" aria-label="Sample photo ${i + 1}">${thumb(i)}</button>`).join('')}</div>
      <p class="note">Tap the sample photos to attach them. They go to the contractor with the lead. Reading photos with AI is the planned next step, so today they don’t change the price.</p>
      <div class="foot"><button class="btn g" id="back">Back</button><button class="btn" id="go" style="flex:1.7">Get my ballpark</button></div>`);
    all('.photo').forEach((b) => { b.onclick = () => {
      const i = +b.dataset.i; s.photos = s.photos.includes(i) ? s.photos.filter((x) => x !== i) : [...s.photos, i].sort();
      b.setAttribute('aria-pressed', s.photos.includes(i));
    }; });
    click('#back', size);
    click('#go', price);
  }

  function price() {
    const lines = ['Sizing the job…', 'Applying condition factors…', 'Pricing with sample rates…'];
    show(3, `<div class="mid" role="status"><div class="ring"></div><p>${lines[0]}</p></div>`, false);
    let i = 0;
    timer = setInterval(() => {
      if (++i < lines.length) $('.mid p').textContent = lines[i];
      else { clearInterval(timer); result(); }
    }, 650);
  }

  function result() {
    const p = project(), c = condition(), m = mid();
    show(3, `<h3 class="q c" tabindex="-1">Your ballpark estimate</h3><div class="range">${money(m * LOW)} – ${money(m * HIGH)}</div>
      <p class="note c" style="margin:0">${p.name}, ${s.size.toLocaleString()} ${p.unit}, ${c.name.toLowerCase()}. Lock this range in with a firm on-site quote:</p>
      <label>Your name<input id="n" value="Dana Sample" autocomplete="off"></label><label>Phone number<input id="p" value="(555) 010-0142" inputmode="tel" autocomplete="off"></label>
      <div class="foot"><button class="btn" id="send">Lock in my estimate</button></div>`);
    math.innerHTML = `<h2>How it got that number</h2><table><tr><td>${s.size.toLocaleString()} ${p.unit} at $${p.base.toFixed(2)}</td><td>${money(s.size * p.base)}</td></tr>
      <tr><td>${c.name}</td><td>× ${c.mult.toFixed(2)}</td></tr><tr><td>Middle of the range</td><td>${money(m)}</td></tr><tr><td>Range shown</td><td>12% under to 16% over</td></tr></table>`;
    click('#send', sent);
  }

  function sent() {
    const p = project(), c = condition(), m = mid(), name = $('#n').value.trim().slice(0, 40) || 'Dana Sample', n = s.photos.length;
    show(4, `<div class="mid"><h3 class="q" tabindex="-1" style="margin:0">You’re on the schedule.</h3><p style="color:var(--mut);max-width:30ch">Pelican Lane will text you shortly to confirm your firm quote.</p>
      <p class="note" style="margin:0">This is a demo. Nothing was sent or saved.</p><button class="btn g" id="again" style="flex:none">Run it again</button></div>`);
    screen.innerHTML = `<p class="from">Text message, just now</p><div class="sms"><b>New Ballpark lead</b><br><span></span>, ${p.sms}<br>${s.size.toLocaleString()} ${p.unit}, ${c.short} condition<br>Saw range: <b>${money(m * LOW)} – ${money(m * HIGH)}</b><br>${n ? n + (n > 1 ? ' photos' : ' photo') + ' attached' : 'No photos'}${n ? `<div>${s.photos.map(thumb).join('')}</div>` : ''}</div>`;
    screen.querySelector('.sms span').textContent = name;
    click('#again', () => { start(true); host.scrollIntoView({ block: 'start' }); });
    if (matchMedia('(max-width:760px)').matches) $('.side').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }

  function start(focus) {
    clearInterval(timer);
    s = { step: 0, project: null, size: 1800, condition: null, photos: [] };
    screen.innerHTML = '<p class="wait">Finish the estimate and the lead shows up here.</p>';
    math.innerHTML = '<h2>How it prices a job</h2><p>Size times the contractor’s rate, adjusted for condition, then shown as a range. The rates here are samples.</p>';
    pick(focus);
  }
  start(false);
  return () => clearInterval(timer);
}
