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
const icon = name => {
  const s = el('span', 'icon');
  s.innerHTML = ICONS[name] || '';   // our own markup from icons.js
  return s;
};
const card = (name, title, ...rest) => {
  const a = el('article');
  const h = el('h3');
  h.append(icon(name), title);
  a.append(h, ...rest);
  return a;
};
const external = (url, text, label) => {
  const a = out(url, text);
  a.append(icon('arrow-up-right'));
  a.setAttribute('aria-label', label);
  return a;
};
const chips = (list, icons) => {
  const ul = el('ul', 'chips');
  list.forEach(x => {
    const li = el('li', '', x);
    if (LOGOS[x]) {
      const img = el('img', 'logo-mark');
      img.src = 'assets/logos/' + LOGOS[x] + '.svg'; img.alt = '';
      li.prepend(img);
    } else if (icons && icons[x]) li.prepend(icon(icons[x]));
    ul.append(li);
  });
  return ul;
};
// official technology logos from Devicon (MIT); the rest keep line icons
const LOGOS = { Python:'python', C:'c', Java:'java', JavaScript:'javascript', HTML:'html5', CSS:'css3',
  FastAPI:'fastapi', Flask:'flask', NumPy:'numpy', Pandas:'pandas', Matplotlib:'matplotlib' };
const TOOL_ICONS = { Python:'file-py', C:'file-c', Java:'coffee', JavaScript:'file-js', SQL:'database',
  HTML:'file-html', CSS:'file-css', FastAPI:'lightning', Flask:'flask', NumPy:'grid-four', Pandas:'table',
  Matplotlib:'chart-line-up', Seaborn:'chart-scatter', Requests:'arrows-left-right', PyCryptodome:'lock-key' };

// each project picks a layout in data.js: 'split', 'tiles' or 'row'
DATA.projects.forEach(p => {
  const points = el('ul', 'points');
  (p.points || []).forEach((x, i) => {
    const li = el('li');
    li.append(icon((p.pointIcons || [])[i] || 'check'), el('strong', '', (p.pointTitles || [])[i]), el('span', '', x));
    points.append(li);
  });
  const links = el('p', 'links');
  [[p.link, 'Code'], [p.demo, 'Live demo']].forEach(([url, label]) => {
    if (url) links.append(external(url, label, p.name + ': ' + label));
  });
  const layout = p.layout || 'row';
  const a = card(p.icon, p.name);
  a.className = 'project ' + layout;
  const title = a.firstChild;
  const role = el('p', 'small', p.role), text = el('p', '', p.text);
  if (layout === 'split') {
    const main = el('div');
    main.append(title, role, text, chips(p.tags), links);
    a.append(main, points);
  } else if (layout === 'tiles') {
    a.append(title, role, text, el('h4', 'label', 'Key Features'), points, el('h4', 'label', 'Technologies'), chips(p.tags), links);
  } else {
    const main = el('div');
    main.append(title, role, text, chips(p.tags));
    a.append(main, links);
  }
  if (p.image) {
    const shot = el('img', 'shot');
    shot.src = p.image; shot.alt = p.name + ' screenshot';
    a.querySelector('.small').after(shot);
  }
  $('#project-list').append(a);
});
DATA.expertise.forEach(i => $('#focus-list').append(card(i.icon, i.title, el('p', '', i.text))));
Object.entries(DATA.tools).forEach(([name, list]) => {
  const g = el('div', 'group');
  g.append(el('h3', '', name), chips(list, TOOL_ICONS));
  $('#tool-list').append(g);
});
DATA.education.forEach(i => {
  const links = el('p', 'links');
  links.append(external(i.link, 'Official website', i.title + ' official website'));
  $('#education-list').append(card(i.icon, i.title, el('p', '', i.sub), links));
});

/* fade each block in as it comes into view */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = 'IntersectionObserver' in window && !still && new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--delay', i * 0.1 + 's');
    e.target.classList.replace('wait', 'go');
    seen.unobserve(e.target);
  });
});
const BLOCKS = ':scope > :not(div):not(ul), :scope > div > *, .facts li';
function reveal(page) {
  if (!seen) return;
  seen.disconnect();
  page.querySelectorAll(BLOCKS).forEach(b => {
    b.classList.remove('go');
    b.classList.add('wait');
    seen.observe(b);
  });
}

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
  reveal(page);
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
