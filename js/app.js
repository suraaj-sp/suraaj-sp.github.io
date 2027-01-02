const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const out = (url, text) => {
  const a = el('a', '', text);
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  return a;
};
const row = (title, ...lines) => {
  const d = el('article');
  d.append(el('h3', '', title), ...lines);
  return d;
};

/* content */
DATA.projects.forEach(p => {
  const a = el('article');
  a.append(el('h3', '', p.name), el('p', 'small', p.role));
  if (p.image) {
    const img = el('img', 'shot');
    img.src = p.image; img.alt = p.name + ' screenshot';
    a.append(img);
  }
  a.append(el('p', '', p.text));
  const points = el('ul', 'points');
  p.points.forEach(x => points.append(el('li', '', x)));
  const line = el('p', 'small', p.tags.join(', ') + '. ');
  line.append(out(p.link, 'Code on GitHub'));
  if (p.demo) line.append(' ', out(p.demo, 'Live demo'));
  a.append(points, line);
  $('#project-list').append(a);
});
DATA.expertise.forEach(i => {
  const p = el('p', 'line');
  p.append(el('strong', '', i.title + ': '), i.text);
  $('#focus-list').append(p);
});
Object.entries(DATA.tools).forEach(([name, list]) => {
  const p = el('p', 'line');
  p.append(el('strong', '', name + ': '), list.join(', '));
  $('#tool-list').append(p);
});
DATA.education.forEach(i => {
  const a = el('article'), h = el('h3');
  h.append(out(i.link, i.title));
  a.append(h, el('p', '', i.sub));
  $('#education-list').append(a);
});

/* pages, chosen by the #link */
function show() {
  const want = location.hash.slice(1);
  if (want === 'main') return;
  const page = $$('main section').find(s => s.id === want) || $('#about');
  $$('main section').forEach(s => { s.hidden = s !== page; });
  $$('nav > a').forEach(a => {
    if (a.hash === '#' + page.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  scrollTo(0, 0);
}
addEventListener('hashchange', show);
show();

/* the three-dot menu */
function menu(open) {
  $('#menu').hidden = !open;
  $('#more').setAttribute('aria-expanded', open);
}
$('#more').onclick = () => menu($('#menu').hidden);
addEventListener('click', e => { if (!e.target.closest('#more, #menu')) menu(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#menu').hidden) { menu(false); $('#more').focus(); }
});

/* theme: dark unless the visitor picks something else */
const system = matchMedia('(prefers-color-scheme: dark)');
let mode = 'dark';
try { mode = localStorage.getItem('mode') || 'dark'; } catch (e) {}
function apply() {
  document.body.classList.toggle('dark', mode === 'dark' || (mode === 'system' && system.matches));
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
}
$$('[data-mode]').forEach(b => b.onclick = () => {
  mode = b.dataset.mode;
  try { localStorage.setItem('mode', mode); } catch (e) {}
  apply();
});
system.addEventListener('change', apply);
apply();

/* contact */
$('#email').href = 'mailto:' + $('#email').textContent.trim();
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#email').textContent.trim());
    $('#status').textContent = 'Email copied';
  } catch (e) {
    $('#status').textContent = 'Could not copy. Select the address and copy it.';
  }
};
