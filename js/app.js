const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};

/* ---------- content ---------- */
function timeline(target, items) {
  items.forEach(i => {
    const d = el('div', 'entry');
    d.append(el('h3', '', i.title), el('p', 'muted', i.sub));
    if (i.link) {
      const site = el('a', 'site', 'Official website');
      site.href = i.link; site.target = '_blank'; site.rel = 'noopener';
      site.setAttribute('aria-label', i.title + ' official website');
      d.append(site);
    }
    if (i.text) d.append(el('p', '', i.text));
    $(target).append(d);
  });
}
const ICONS = {
  Python: 'devicon-python-plain', C: 'devicon-c-plain', Java: 'devicon-java-plain',
  JavaScript: 'devicon-javascript-plain', HTML: 'devicon-html5-plain', CSS: 'devicon-css3-plain',
  FastAPI: 'devicon-fastapi-plain', Flask: 'devicon-flask-original', NumPy: 'devicon-numpy-plain', Pandas: 'devicon-pandas-plain',
  Matplotlib: 'devicon-matplotlib-plain', SQL: 'fa-solid fa-database', Seaborn: 'fa-solid fa-chart-line',
  Requests: 'fa-solid fa-globe', PyCryptodome: 'fa-solid fa-lock'
};
function chips(target, groups) {
  Object.entries(groups).forEach(([name, list]) => {
    const ul = el('ul', 'chips');
    list.forEach(x => {
      const li = el('li', '', x);
      if (ICONS[x]) {
        const icon = el('i', ICONS[x]);
        icon.setAttribute('aria-hidden', 'true');
        li.prepend(icon);
      }
      ul.append(li);
    });
    $(target).append(el('h3', '', name), ul);
  });
}
timeline('#experience-list', DATA.experience);
timeline('#education-list', DATA.education);
chips('#tool-list', DATA.tools);
DATA.expertise.forEach(i => {
  const a = el('article');
  a.append(el('h3', '', i.title), el('p', '', i.text));
  $('#expertise-list').append(a);
});

/* ---------- projects: search and filter ---------- */
let filter = 'All';
function showProjects() {
  const q = $('#search').value.trim().toLowerCase();
  const list = DATA.projects.filter(p =>
    (filter === 'All' || p.type === filter) &&
    [p.name, p.text, ...p.tags].join(' ').toLowerCase().includes(q));
  $('#project-list').replaceChildren(...list.map(p => {
    const a = el('article');
    a.append(el('h3', '', p.name), el('p', '', p.text), el('p', 'muted', p.tags.join(' · ')));
    const more = el('button', 'more', 'Details');
    more.type = 'button';
    more.onclick = () => {
      const [title, text, tags] = $('#details').querySelectorAll('h2, p');
      title.textContent = p.name; text.textContent = p.text;
      tags.textContent = p.type + ' project · ' + p.tags.join(' · ');
      $('#details').showModal();
    };
    a.append(more);
    if (p.link) {
      const link = el('a', '', 'View code');
      link.href = p.link; link.target = '_blank'; link.rel = 'noopener';
      a.append(link);
    }
    return a;
  }));
  $('#empty').hidden = list.length > 0;
}
['All', ...new Set(DATA.projects.map(p => p.type))].forEach(type => {
  const b = el('button', type === filter ? 'on' : '', type);
  b.type = 'button';
  b.onclick = () => {
    filter = type;
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    showProjects();
  };
  $('#filters').append(b);
});
$('#search').addEventListener('input', showProjects);
showProjects();

/* ---------- tabs (click, arrow keys, #links) ---------- */
const tabs = $$('[role=tab]');
function openTab(id) {
  if (!tabs.some(t => t.dataset.tab === id)) id = 'welcome';
  tabs.forEach(t => {
    const on = t.dataset.tab === id;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
  });
  const active = $(`[data-tab=${id}]`);
  $('#tabs').scrollTo({ left: active.offsetLeft - $('#tabs').offsetLeft - 40, behavior: 'smooth' });
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === id));
}
tabs.forEach((t, i) => {
  t.onclick = () => { history.replaceState(null, '', '#' + t.dataset.tab); openTab(t.dataset.tab); };
  t.onkeydown = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next.focus(); next.click();
  };
});
addEventListener('hashchange', () => openTab(location.hash.slice(1)));
openTab(location.hash.slice(1));

/* ---------- theme ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#theme').textContent = dark ? 'Light mode' : 'Dark mode';
}
const saved = store.get('theme');
setTheme(saved === 'dark'); // light unless the visitor chose dark
$('#theme').onclick = () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  store.set('theme', dark ? 'dark' : 'light');
};

/* ---------- rotating focus words ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let word = 0;
  setInterval(() => {
    const t = $('#typed');
    t.classList.add('out');               // slide the old word up
    setTimeout(() => {
      word = (word + 1) % DATA.typing.length;
      t.textContent = DATA.typing[word];
      t.classList.replace('out', 'in');   // place the new word below
      void t.offsetWidth;
      t.classList.remove('in');           // and slide it into place
    }, 350);
  }, 2600);
}

/* ---------- contact ---------- */
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#email').textContent);
    $('#status').textContent = '';
    toast('Email copied');
  } catch (e) {
    $('#status').textContent = 'Could not copy. Select the address and copy it.';
  }
};
$('#form').onsubmit = e => {
  e.preventDefault();
  const subject = encodeURIComponent('Portfolio message from ' + $('#name').value);
  const body = encodeURIComponent($('#message').value);
  location.href = `mailto:${$('#email').textContent}?subject=${subject}&body=${body}`;
  $('#status').textContent = 'If your email app did not open, copy the address above.';
};

/* ---------- extras ---------- */
// uses photo.jpg in assets/ if you add one
const photo = new Image();
photo.onload = () => { $('#avatar').src = photo.src; $('#avatar').alt = 'Suraj S P'; $('#avatar').classList.add('photo'); };
photo.src = 'assets/photo.jpg';

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  $('#top').hidden = scrollY < 300;
});
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$('#print').onclick = () => print();
$('.skip').onclick = e => { e.preventDefault(); $('[role=tab][aria-selected=true]').focus(); };
$('#share').onclick = async () => {
  const url = 'https://suraaj-sp.github.io/';
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else { await navigator.clipboard.writeText(url); toast('Link copied'); }
  } catch (e) {
    if (e.name !== 'AbortError') toast('Could not share. Copy the address bar link.');
  }
};
$('#year').textContent = new Date().getFullYear();

function toast(message) {
  const t = $('#toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(t.timer);
  t.timer = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- counts, taken from data.js ---------- */
const toolCount = Object.values(DATA.tools).flat().length;
[[DATA.projects.length, 'projects', 'projects'], [toolCount, 'tools', 'tools']].forEach(([n, label, tab]) => {
  const b = el('button');
  b.type = 'button';
  b.append(el('strong', '', String(n)), el('span', '', label));
  b.onclick = () => $(`[data-tab=${tab}]`).click();
  $('#stats').append(b);
});

/* ---------- accent colour ---------- */
const accents = ['amber', 'blue', 'green', 'rose'];
let accent = accents.indexOf(store.get('accent'));
if (accent < 0) accent = 0;
document.body.dataset.accent = accents[accent];
$('#accent').onclick = () => {
  accent = (accent + 1) % accents.length;
  document.body.dataset.accent = accents[accent];
  store.set('accent', accents[accent]);
  toast('Colour: ' + accents[accent]);
};

/* ---------- quick search (Ctrl + K) ---------- */
const commands = [
  ...tabs.map(t => ({ name: 'Go to ' + t.textContent, run: () => t.click() })),
  { name: 'Switch light / dark mode', run: () => $('#theme').click() },
  { name: 'Change colour', run: () => $('#accent').click() },
  { name: 'Copy email', run: () => $('#copy').click() },
  { name: 'Download résumé', run: () => $('#resume').click() },
  { name: 'Share this page', run: () => $('#share').click() }
];
function matches() {
  const q = $('#query').value.trim().toLowerCase();
  return commands.filter(c => c.name.toLowerCase().includes(q));
}
function choose(c) { $('#palette').close(); c.run(); }
function showResults() {
  $('#results').replaceChildren(...matches().map(c => {
    const li = el('li'), b = el('button', '', c.name);
    b.type = 'button';
    b.onclick = () => choose(c);
    li.append(b);
    return li;
  }));
}
function openPalette() {
  if ($('#palette').open || $('#details').open) return;
  $('#query').value = '';
  showResults();
  $('#palette').showModal();
}
$('#find').onclick = openPalette;
$('#query').oninput = showResults;
$('#query').onkeydown = e => {
  if (e.key === 'Enter' && matches()[0]) { e.preventDefault(); choose(matches()[0]); }
};
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
});
$('#palette').onclick = e => { if (e.target === $('#palette')) $('#palette').close(); };

/* ---------- public repositories from GitHub ---------- */
function showRepos(repos) {
  $('#repo-status').textContent = repos.length ? '' : 'No public repositories yet.';
  $('#repos').replaceChildren(...repos.map(r => {
    const a = el('article');
    const link = el('a', '', r.name);
    link.href = r.html_url; link.target = '_blank'; link.rel = 'noopener';
    const h = el('h3'); h.append(link);
    a.append(h, el('p', '', r.description || 'No description.'), el('p', 'muted', r.language || ''));
    return a;
  }));
}
// show the saved list at once, then replace it with the latest one
let cached = null;
try { cached = JSON.parse(store.get('repos')); if (cached) showRepos(cached); } catch (e) { cached = null; }
fetch('https://api.github.com/users/suraaj-sp/repos?sort=created&per_page=6')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(repos => { showRepos(repos); store.set('repos', JSON.stringify(repos)); })
  .catch(() => {
    if (!cached) $('#repo-status').textContent = 'Could not load repositories. Use the GitHub link under Contact.';
  });
