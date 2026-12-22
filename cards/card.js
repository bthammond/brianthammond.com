/* Greeting cards. Personal details come from the link and stay in the browser:
   /cards/birthday/#name=Sam     /cards/anniversary/#name=Sam&years=5
   Whatever follows # is never sent to the server. Do not store names or dates in this repo. */
{
const $ = s => document.querySelector(s), stage = $('#stage'), go = $('#go'), inside = $('.in');

const q = new URLSearchParams(location.hash.slice(1));
// Letters, spaces, apostrophes, periods and hyphens only, so a link cannot put other text on the card.
const raw = (q.get('name') || '').trim();
const name = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]{0,23}$/u.test(raw) ? raw : '';
const years = /^[1-9]\d?$/.test(q.get('years') || '') ? +q.get('years') : 0;
const words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

$('.hi').textContent = name ? name + ',' : 'Hello,';
const line = $('#years-line');
if (line && years) {
  line.textContent = years === 1
    ? 'Today marks one year with BLE Training. Thank you for all of it.'
    : `Today marks ${words[years] || years} years with BLE Training. Thank you for every one of them.`;
  $('#big').textContent = years;
  $('#unit').textContent = years === 1 ? 'year with BLE' : 'years with BLE';
}

const piece = (cls, html) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  e.setAttribute('viewBox', '0 0 500 600');
  e.setAttribute('class', 'env ' + cls);
  e.setAttribute('aria-hidden', 'true');
  e.innerHTML = html;
  stage.append(e);
  return e;
};
piece('back', '<rect width="500" height="600" rx="10" fill="#741322"/>');
const pocket = piece('pocket', '<path d="M0 10 250 330 500 10V590a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10Z" fill="#b4273a"/><path d="M0 10 232 307 0 594Z" fill="#a52234"/><path d="M500 10 268 307 500 594Z" fill="#9b1e30"/><path d="M4 598 232 316q18-18 36 0L496 598Z" fill="#c23247"/><text x="250" y="535" fill="#fbf4e6"></text>');
const label = pocket.querySelector('text');
label.textContent = name ? 'For ' + name : 'For you';
label.setAttribute('font-size', name.length > 12 ? 24 : 36);
piece('flap', '<path d="M4 0H496Q502 6 494 16L268 338Q250 358 232 338L6 16Q-2 6 4 0Z" fill="#8d1a2b"/><path d="M4 0H496Q500 4 494 10L268 328Q250 348 232 328L6 10Q0 4 4 0Z" fill="#c93a4f"/><g class="seal"><circle cx="250" cy="318" r="43" fill="#d9c79c"/><circle cx="250" cy="315" r="43" fill="#fbf4e6"/><image href="/cards/ble-logo.webp" x="213" y="278" width="74" height="74"/></g>');

const colors = ['#b4273a', '#fbf4e6', '#f2b33d', '#2a8c94', '#ef8a6b'];
$('#confetti').innerHTML = [...Array(32)].map((_, i) => {
  const w = 7 + i % 3 * 3, d = 10 + i % 7 * 2;
  return `<i style="left:${i * 61 % 100}%;width:${w}px;height:${w * 1.6}px;background:${colors[i % 5]};--y:${i * 37 % 100}%;animation-duration:${d}s;animation-delay:${-(i * 1.7 % d)}s"></i>`;
}).join('');

const wait = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1;
let busy = false, open = false;
inside.setAttribute('aria-hidden', 'true');
const next = () => {
  if (busy) return;
  if (open) {
    const f = stage.classList.toggle('flip');
    inside.setAttribute('aria-hidden', String(!f));
    go.textContent = f ? 'Back to the front' : 'Read the message';
    return;
  }
  busy = true;
  stage.className = 's1';
  setTimeout(() => { stage.className = 's2'; }, 750 * wait);
  setTimeout(() => {
    stage.className = 's3';
    open = true; busy = false;
    go.textContent = 'Read the message';
  }, 2000 * wait);
};
go.onclick = next;
stage.onclick = next;
// Opening another person's link in the same tab changes only the part after #.
addEventListener('hashchange', () => location.reload());
}
