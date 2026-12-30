// Anchor demo. A replay of real terminal output from Anchor's own sample job postings.
// Nothing runs here: the text below was recorded, with repeated rule hits trimmed where marked.
const LINE = '────────────────────────────────────────────';
const RUNS = [
  { k: 'infra', name: 'Wrong skills', cmd: 'anchor screen samples/kill-infra.txt', out: [
    ['', 'ANCHOR · screen'], ['d', LINE], ['', 'company  Northwind Robotics'], ['', 'role     Machine Learning Platform Engineer'], ['', 'source   samples/kill-infra.txt'], ['d', LINE], ['', ''],
    ['k', ' KILLED  — deterministic checks, no model call'], ['', ''],
    ['x', 'infra-stack  CUDA appears as a stated requirement.'], ['q', '"- Profile and optimize distributed training jobs using CUDA and NCCL"'],
    ['x', 'infra-stack  Kubernetes appears as a stated requirement.'], ['q', '"- Production experience running Kubernetes at scale is required"'],
    ['x', 'infra-stack  Terraform appears as a stated requirement.'], ['q', '"- Maintain Terraform modules for all cluster infrastructure"'],
    ['d', '  [4 more hits trimmed for this replay]'], ['', ''], ['', '  7 rule(s) fired. Cost: $0.00.'], ['d', LINE], ['d', '  archived → archive/northwind-robotics-2026-12-30'] ],
    why: 'The posting asks for skills the profile doesn’t have, so Anchor stops before it spends anything on AI.' },
  { k: 'years', name: 'Too senior', cmd: 'anchor screen samples/kill-years.txt', out: [
    ['', 'ANCHOR · screen'], ['d', LINE], ['', 'company  Halcyon Data'], ['', 'role     Senior Solutions Engineer'], ['', 'source   samples/kill-years.txt'], ['d', LINE], ['', ''],
    ['k', ' KILLED  — deterministic checks, no model call'], ['', ''],
    ['x', 'years-gate  Hard gate of 7+ years (> 4) with no "or related/equivalent" softener.'], ['q', '"- Minimum 7 years of professional experience in a customer-facing technical role"'],
    ['', ''], ['', '  1 rule(s) fired. Cost: $0.00.'], ['d', LINE], ['d', '  archived → archive/halcyon-data-2026-12-30'] ],
    why: 'A hard “minimum 7 years” is a rule, not a judgment call, so plain code decides it.' },
  { k: 'sales', name: 'Bad offer', cmd: 'anchor screen samples/kill-sales.txt', out: [
    ['', 'ANCHOR · screen'], ['d', LINE], ['', 'company  Brightline Group'], ['', 'role     Account Executive, Mid-Market'], ['', 'source   samples/kill-sales.txt'], ['d', LINE], ['', ''],
    ['k', ' KILLED  — deterministic checks, no model call'], ['', ''],
    ['x', 'commission-only  Compensation is commission-only or has no base.'], ['q', '"This is a commission-only role with uncapped earning potential"'],
    ['x', 'no-build-component  8 sales/marketing signals and 0 build signals — this is a pure GTM seat.'], ['q', '"- Own quota and drive pipeline generation from scratch"'],
    ['', ''], ['', '  2 rule(s) fired. Cost: $0.00.'], ['d', LINE], ['d', '  archived → archive/brightline-group-2026-12-30'] ],
    why: 'Commission only, and nothing to build. Not worth an afternoon of résumé edits.' },
  { k: 'guard', name: 'No facts, no answer', cmd: 'anchor screen samples/survives.txt', out: [
    ['k', 'anchor: Missing data/profile.md. Anchor cannot screen without it.'] ],
    why: 'This posting passes every rule. But with no real history on file, Anchor refuses to guess.' },
];
const CSS = `:host{all:initial}*{box-sizing:border-box;margin:0}
.p{min-height:100%;background:#FF6B3D;color:#1A0D07;padding:clamp(16px,3vw,40px);font:16px/1.5 Plex,ui-monospace,Menlo,monospace}
.in{max-width:1000px;margin:0 auto}h3{font-size:clamp(20px,2.6vw,28px);line-height:1.25;letter-spacing:-.03em;margin-bottom:16px}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
button{font:600 15px/1.2 Plex,ui-monospace,monospace;min-height:46px;padding:0 16px;border:2px solid #1A0D07;background:none;color:#1A0D07;cursor:pointer}
button[aria-pressed=true]{background:#1A0D07;color:#fff}:focus-visible{outline:3px solid #fff;outline-offset:2px}
pre{background:#120B08;color:#F4EDE9;padding:clamp(14px,2.4vw,28px);font:400 clamp(12.5px,1.5vw,15px)/1.65 Plex,ui-monospace,Menlo,monospace;white-space:pre-wrap;overflow-wrap:anywhere;min-height:440px}
pre div{min-height:1.65em}.d{color:#A8978F;overflow:hidden;white-space:pre;text-overflow:clip}.k{color:#FF9A78;font-weight:600}.q{color:#C9BBB4;padding-left:4ch}.x::before{content:"✗ ";color:#FF9A78}.x{padding-left:2ch;margin-top:.5em}
.c b{color:#fff}.cur::after{content:"";display:inline-block;width:.6em;height:1.1em;background:#FF9A78;vertical-align:-.2em}
.why{margin-top:16px;font-size:17px;font-weight:600;min-height:3em}`;

export function mount(host) {
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${CSS}</style><div class="p"><div class="in"><h3>Pick a job posting. Anchor decides if it’s worth your time.</h3>
    <div class="tabs">${RUNS.map((r) => `<button data-k="${r.k}" aria-pressed="false">${r.name}</button>`).join('')}</div><pre aria-live="off"></pre><p class="why" role="status"></p></div></div>`;
  const pre = root.querySelector('pre'), why = root.querySelector('.why');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let timer = 0;
  const line = (cls, text) => { const d = document.createElement('div'); d.className = cls; d.textContent = text; pre.appendChild(d); return d; };
  function play(run) {
    clearTimeout(timer);
    root.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === run.k));
    pre.textContent = ''; why.textContent = '';
    const cmd = line('c cur', '$ ');
    const b = document.createElement('b'); cmd.appendChild(b);
    const done = () => { why.textContent = run.why; };
    if (still) { b.textContent = run.cmd; cmd.className = 'c'; run.out.forEach((o) => line(o[0], o[1])); done(); return; }
    let i = 0, n = 0;
    (function type() {
      if (i < run.cmd.length) { b.textContent += run.cmd[i++]; timer = setTimeout(type, 22); return; }
      cmd.className = 'c';
      if (n < run.out.length) { line(run.out[n][0], run.out[n][1]); n++; timer = setTimeout(type, 70); return; }
      done();
    })();
  }
  root.querySelector('.tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) play(RUNS.find((r) => r.k === b.dataset.k)); };
  play(RUNS[0]);
  return () => clearTimeout(timer);
}
