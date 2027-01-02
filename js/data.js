// Edit this file to change what the page shows.
// A project's "Live demo" link appears once its demo: '' holds a web address.
const DATA = {
  projects: [
    { name: 'PyChain', image: 'assets/pychain.jpg', role: 'Personal project',
      points: ['Wallets and RSA transaction signing', 'Flask REST API with a browser dashboard', 'Peer nodes that broadcast blocks and adopt the longest valid chain'], demo: '', type: 'Personal', tags: ['Python', 'Flask', 'REST API', 'RSA', 'JavaScript', 'PyCryptodome', 'Requests'], link: 'https://github.com/suraaj-sp/PyChain',
      text: 'A proof-of-work blockchain built from the ground up in Python to understand how signed transactions, mining and connected nodes work.' },
    { name: 'ExamEase', image: 'assets/examease.jpg', role: 'Team of five, Experiential Learning Phase 1',
      points: ['Seating planned by hall capacity', 'Students of the same branch kept apart', 'Invigilation duties shared out fairly'], demo: '', type: 'Team', tags: ['Java', 'HTML', 'CSS', 'JavaScript'], link: 'https://github.com/suraaj-sp/ExamEase',
      text: 'A system that manages exam hall allocation and invigilation duties.' }
  ],
  expertise: [
    { title: 'Full stack development', text: 'Building complete web applications with HTML, CSS, JavaScript and Python back ends using FastAPI and Flask.' },
    { title: 'Core AI/ML', text: 'Learning the fundamentals of machine learning, and practising data work with NumPy, Pandas, Matplotlib and Seaborn.' },
    { title: 'Data structures and algorithms', text: 'Practising data structures and algorithms to improve problem solving.' }
  ],
  education: [
    { title: 'The National Institute of Engineering', link: 'https://nie.ac.in', sub: 'BE, 2nd year, Mysuru' },
    { title: 'Learners Pre University', link: 'https://learnerspuc.com/', sub: 'Pre-university, Mysuru' },
    { title: 'Sadvidya High School', link: 'https://sadvidyamysuru.ac.in', sub: 'High school, Mysuru' }
  ],
  tools: {
    'Languages': ['Python', 'C', 'Java', 'JavaScript', 'SQL'],
    'Web': ['HTML', 'CSS', 'FastAPI', 'Flask'],
    'Data': ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn']
  }
};
