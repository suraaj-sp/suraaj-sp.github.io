const $ = s => document.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};

/* ---------- content ---------- */
DATA.projects.forEach(p => {
  const d = el('article', 'project'), h = el('h3');
  if (p.link) {
    const a = el('a', '', p.name);
    a.href = p.link; a.target = '_blank'; a.rel = 'noopener';
    h.append(a);
  } else h.textContent = p.name;
  d.append(h, el('p', '', p.text), el('p', 'tags', p.tags.join(', ')));
  $('#project-list').append(d);
});
function pairs(target, items, detail) {
  items.forEach(i => {
    const row = el('div');
    row.append(el('dt', '', i.title), el('dd', '', i[detail]));
    $(target).append(row);
  });
}
pairs('#focus-list', DATA.expertise, 'text');
pairs('#education-list', DATA.education, 'sub');
const ICONS = {
  Python: 'devicon-python-plain', C: 'devicon-c-plain', Java: 'devicon-java-plain',
  JavaScript: 'devicon-javascript-plain', HTML: 'devicon-html5-plain', CSS: 'devicon-css3-plain',
  FastAPI: 'devicon-fastapi-plain', Flask: 'devicon-flask-original', NumPy: 'devicon-numpy-plain',
  Pandas: 'devicon-pandas-plain', Matplotlib: 'devicon-matplotlib-plain', SQL: 'fa-solid fa-database',
  Seaborn: 'fa-solid fa-chart-line', Requests: 'fa-solid fa-globe', PyCryptodome: 'fa-solid fa-key'
};
Object.entries(DATA.tools).forEach(([group, list]) => {
  const ul = el('ul', 'tools');
  list.forEach(name => {
    const li = el('li', '', name), icon = el('i', ICONS[name] || 'fa-solid fa-code');
    icon.setAttribute('aria-hidden', 'true');
    li.prepend(icon);
    ul.append(li);
  });
  $('#tool-list').append(el('h3', '', group), ul);
});

/* ---------- the chain ---------- */
const DIFFICULTY = '00';
const message = $('#message');
const original = message.textContent;
const blocks = [...document.querySelectorAll('.block')].map((section, i) => {
  const head = el('div', 'head');
  section.prepend(head);
  const link = el('a');
  link.href = '#' + section.id;
  link.title = section.dataset.name;
  link.setAttribute('aria-label', section.dataset.name);
  const item = el('li');
  item.append(link);
  $('#chain').append(item);
  // the data that gets hashed: the block's own words
  const fixed = section.id === 'projects' ? JSON.stringify(DATA.projects) : section.textContent.trim();
  return { i, section, head, item, data: () => i === 0 ? message.textContent : fixed, nonce: 0, prev: '', hash: '' };
});

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const digest = b => sha256(`${b.i}|${b.prev}|${b.nonce}|${b.data()}`);

async function mine() {
  let prev = '0'.repeat(64);
  for (const b of blocks) {
    b.prev = prev;
    b.nonce = 0;
    while (!(b.hash = await digest(b)).startsWith(DIFFICULTY)) b.nonce++;
    prev = b.hash;
  }
}

let run = 0;
async function check() {
  const mine_ = ++run;
  const hashes = await Promise.all(blocks.map(digest));
  if (mine_ !== run) return; // a newer edit is already being checked
  let broken = -1;
  blocks.forEach((b, i) => {
    const ok = broken < 0 && hashes[i] === b.hash;
    if (!ok && broken < 0) broken = i;
    b.section.classList.toggle('bad', !ok);
    b.item.classList.toggle('bad', !ok);
    b.head.replaceChildren(
      el('span', '', `Block ${i}, nonce ${b.nonce}`),
      el('span', '', `previous ${b.prev.slice(0, 10)}`),
      el('b', '', `hash ${hashes[i].slice(0, 10)} ${ok ? 'valid' : 'broken'}`));
  });
  $('#state').textContent = broken < 0
    ? `The chain is valid: ${blocks.length} blocks, each linked to the one before.`
    : `You changed block ${broken}. ${blocks.length - broken} blocks are now invalid.`;
  $('#state').classList.toggle('bad', broken >= 0);
  $('#mine').hidden = broken < 0;
  $('#undo').hidden = message.textContent === original;
}

message.addEventListener('input', check);
$('#mine').onclick = async () => {
  $('#mine').disabled = true;
  $('#state').textContent = 'Mining…';
  await mine();
  $('#mine').disabled = false;
  check();
};
$('#undo').onclick = async () => { message.textContent = original; await mine(); check(); };

if (window.crypto && crypto.subtle) mine().then(check);
else $('#state').textContent = 'Hashing needs a secure (https) page.';

/* ---------- theme (light unless chosen) ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#theme').textContent = dark ? 'Light mode' : 'Dark mode';
}
setTheme(store.get('theme') === 'dark');
$('#theme').onclick = () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  store.set('theme', dark ? 'dark' : 'light');
};

/* ---------- public repositories ---------- */
function showRepos(repos) {
  $('#repo-status').textContent = repos.length ? '' : 'No public repositories yet.';
  $('#repos').replaceChildren(...repos.map(r => {
    const li = el('li'), a = el('a', '', r.name);
    a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener';
    li.append(a);
    return li;
  }));
}
let cached = null;
try { cached = JSON.parse(store.get('repos')); if (cached) showRepos(cached); } catch (e) { cached = null; }
fetch('https://api.github.com/users/suraaj-sp/repos?sort=created&per_page=6')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(repos => { showRepos(repos); store.set('repos', JSON.stringify(repos)); })
  .catch(() => { if (!cached) $('#repo-status').textContent = 'Could not load repositories. Use the GitHub link under Contact.'; });

/* ---------- contact ---------- */
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#email').textContent);
    $('#status').textContent = 'Email copied.';
  } catch (e) {
    $('#status').textContent = 'Could not copy. Select the address and copy it.';
  }
};
$('#form').onsubmit = e => {
  e.preventDefault();
  const subject = encodeURIComponent('Portfolio message from ' + $('#name').value);
  location.href = `mailto:${$('#email').textContent}?subject=${subject}&body=${encodeURIComponent($('#note').value)}`;
  $('#status').textContent = 'If your email app did not open, copy the address above.';
};
$('#year').textContent = new Date().getFullYear();
