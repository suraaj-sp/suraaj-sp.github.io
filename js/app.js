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
    if (icons && icons[x]) li.prepend(icon(icons[x]));
    ul.append(li);
  });
  return ul;
};
const TOOL_ICONS = { Python:'file-py', C:'file-c', Java:'coffee', JavaScript:'file-js', SQL:'database',
  HTML:'file-html', CSS:'file-css', FastAPI:'lightning', Flask:'flask', NumPy:'grid-four', Pandas:'table',
  Matplotlib:'chart-line-up', Seaborn:'chart-scatter', Requests:'arrows-left-right', PyCryptodome:'lock-key' };

DATA.projects.forEach(p => {
  const points = el('ul', 'points');
  p.points.forEach((x, i) => {
    const li = el('li');
    li.append(icon(p.pointIcons[i] || 'check'), el('span', '', x));
    points.append(li);
  });
  const links = el('p', 'links');
  [[p.demo, 'Live demo'], [p.link, 'Code']].forEach(([url, label]) => {
    if (!url) return;
    const l = external(url, label, p.name + ': ' + label);
    l.className = 'btn ghost';
    links.append(l);
  });
  const c = card(p.icon, p.name, el('p', 'small', p.role), el('p', '', p.text), points, chips(p.tags), links);
  c.className = 'project';
  const shot = el('img');
  shot.src = p.image; shot.alt = p.name + ' screenshot';
  c.prepend(shot);
  $('#project-list').append(c);
});
DATA.expertise.forEach(i => $('#focus-list').append(card(i.icon, i.title, el('p', '', i.text))));
Object.entries(DATA.tools).forEach(([name, list]) => {
  const g = el('div', 'group');
  const gh = el('h3');
  gh.append(icon({ Languages: 'code', Web: 'globe', Data: 'database' }[name] || 'check'), name);
  g.append(gh, chips(list, TOOL_ICONS));
  $('#tool-list').append(g);
});
DATA.education.forEach(i => {
  const links = el('p', 'links');
  links.append(external(i.link, 'Official website', i.title + ' official website'));
  $('#education-list').append(card(i.icon, i.title, el('p', '', i.sub), links));
});


const address = $('#mail').getAttribute('href').replace('mailto:', '');
$$('[data-icon]').forEach(s => { s.innerHTML = ICONS[s.dataset.icon] || ''; });
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(address);
    $('#status').textContent = 'Email copied';
  } catch (e) {
    $('#status').textContent = 'Could not copy. Select the address and copy it.';
  }
};
