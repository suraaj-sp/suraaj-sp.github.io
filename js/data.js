// Edit this file to change what the page shows.
// A project's "Live demo" button appears once its demo: '' holds a web address.
const DATA = {
  typing: ['Python modules and projects', 'Artificial Intelligence', 'Machine Learning', 'Web Development', 'Linux', 'Data Science'],
  projects: [
    { name: 'PyChain', icon: 'fa-solid fa-cubes', demo: '', type: 'Personal', tags: ['Python', 'Flask', 'REST API', 'RSA', 'JavaScript'], link: 'https://github.com/suraaj-sp/PyChain',
      text: 'A blockchain built in Python to understand how the technology works. It signs transactions with RSA keys, mines blocks using proof-of-work, and keeps multiple nodes in sync over HTTP, with a web dashboard for everyday use.' },
    { name: 'ExamEase', icon: 'fa-solid fa-clipboard-list', demo: '', type: 'Team', tags: ['Java', 'HTML', 'CSS', 'JavaScript'], link: 'https://github.com/suraaj-sp/ExamEase',
      text: 'A team project that manages exam hall allocation and invigilation. It plans seating by hall capacity, keeps students of the same branch apart, and shares out invigilation duties fairly.' },
    { name: 'This portfolio', icon: 'fa-solid fa-globe', demo: 'https://suraaj-sp.github.io/', type: 'Personal', tags: ['HTML', 'CSS', 'JavaScript'], link: 'https://github.com/suraaj-sp/suraaj-sp.github.io',
      text: 'A tabbed portfolio with dark mode, search and filters, using no framework.' }
  ],
  experience: [
    { title: 'PyChain', sub: 'Personal project · Python blockchain', text: 'Designed and built wallets and transaction signing, a Flask REST API, a browser dashboard, and peer nodes that broadcast blocks and adopt the longest valid chain.' },
    { title: 'ExamEase', sub: 'Team of five, Experiential Learning Phase 1', text: 'Worked in a team of five on a system for exam hall seating and invigilation duty allocation.' }
  ],
  expertise: [
    { title: 'Full stack development', text: 'Building complete web applications with HTML, CSS, JavaScript and Python back ends using FastAPI and Flask.' },
    { title: 'Core AI/ML', text: 'Learning the fundamentals of machine learning, and practising data work with NumPy, Pandas, Matplotlib and Seaborn.' },
    { title: 'DSA', text: 'Practising data structures and algorithms to improve problem solving.' }
  ],
  education: [
    { title: 'The National Institute of Engineering', link: 'https://nie.ac.in', sub: 'BE, 2nd year · Mysuru' },
    { title: 'Learners Pre University', link: 'https://learnerspuc.com/', sub: 'Pre-university · Mysuru' },
    { title: 'Sadvidya High School', link: 'https://sadvidyamysuru.ac.in', sub: 'High school · Mysuru' }
  ],
  tools: {
    'Languages': ['Python', 'C', 'Java', 'JavaScript', 'SQL'],
    'Web': ['HTML', 'CSS', 'FastAPI', 'Flask'],
    'Data': ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    'Used in PyChain': ['Requests', 'PyCryptodome']
  }
};
