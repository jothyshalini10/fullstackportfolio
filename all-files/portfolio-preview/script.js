// ============== THEME ==============
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved) root.setAttribute('data-theme', saved);
themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ============== LOADER ==============
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 500);
});

// ============== NAV ==============
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// scrollspy
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(s => {
    if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
      const id = s.id;
      navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
  });
});

// ============== REVEAL ==============
const io = new IntersectionObserver((ents) => {
  ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ============== YEAR ==============
document.getElementById('yr').textContent = new Date().getFullYear();

// ============== VISITOR COUNT (local demo) ==============
const vc = parseInt(localStorage.getItem('visitorCount') || '142', 10) + 1;
localStorage.setItem('visitorCount', vc);
document.getElementById('visitorCount').textContent = vc.toLocaleString();

// ============== PROJECTS DATA ==============
const projects = [
  {
    title: 'Online Astrology Matchmaking Form',
    year: '2025',
    emoji: '🔮',
    desc: 'Responsive Tamil-language astrology matchmaking app with intuitive form interface and PDF export.',
    stack: ['HTML', 'CSS', 'JavaScript', 'html2pdf.js'],
    tags: ['javascript', 'html', 'featured'],
    featured: true,
    github: 'https://github.com/jothyshalini10',
    live: '#'
  },
  {
    title: 'React Dashboard UI',
    year: '2025',
    emoji: '📊',
    desc: 'Dashboard interface built during Wiztech internship with reusable React components and responsive layout.',
    stack: ['React.js', 'JavaScript', 'CSS'],
    tags: ['react', 'javascript', 'featured'],
    featured: true,
    github: 'https://github.com/jothyshalini10',
    live: '#'
  },
  {
    title: 'Portfolio Website',
    year: '2025',
    emoji: '✨',
    desc: 'This very portfolio — built with modern CSS, glassmorphism, dark/light theme, and smooth animations.',
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    tags: ['react', 'javascript', 'html'],
    github: 'https://github.com/jothyshalini10',
    live: '#'
  },
  {
    title: 'Responsive UI Components',
    year: '2025',
    emoji: '🧩',
    desc: 'A library of reusable React components: buttons, cards, modals, forms — fully responsive and accessible.',
    stack: ['React.js', 'CSS'],
    tags: ['react'],
    github: 'https://github.com/jothyshalini10',
    live: '#'
  },
  {
    title: 'C++ Mini Projects',
    year: '2024',
    emoji: '⚙️',
    desc: 'Collection of C and C++ programs covering OOP, data structures, and algorithm practice.',
    stack: ['C++', 'C'],
    tags: ['cpp'],
    github: 'https://github.com/jothyshalini10',
    live: '#'
  },
  {
    title: 'Landing Page Designs',
    year: '2024',
    emoji: '🎨',
    desc: 'Pixel-perfect landing pages exploring typography, layout, and modern CSS techniques.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    tags: ['html', 'javascript'],
    github: 'https://github.com/jothyshalini10',
    live: '#'
  }
];

const grid = document.getElementById('projGrid');
function renderProjects(list) {
  grid.innerHTML = list.map(p => `
    <article class="proj-card glass reveal" data-tags="${p.tags.join(' ')}">
      <div class="proj-banner">
        ${p.featured ? '<span class="featured">★ Featured</span>' : ''}
        <span class="emoji">${p.emoji}</span>
      </div>
      <div class="proj-body">
        <div class="proj-meta">${p.year}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <div class="proj-stack">${p.stack.map(s => `<span>${s}</span>`).join('')}</div>
        <div class="proj-actions">
          <a href="${p.github}" target="_blank" rel="noopener">⌥ Code</a>
          <a href="${p.live}" target="_blank" rel="noopener" class="live">↗ Live</a>
        </div>
      </div>
    </article>
  `).join('');
  // re-observe
  grid.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
renderProjects(projects);

// filters + search
let activeFilter = 'all';
let searchTerm = '';
function applyFilters() {
  const filtered = projects.filter(p => {
    const matchF = activeFilter === 'all'
      || (activeFilter === 'featured' && p.featured)
      || p.tags.includes(activeFilter);
    const matchS = !searchTerm
      || p.title.toLowerCase().includes(searchTerm)
      || p.desc.toLowerCase().includes(searchTerm)
      || p.stack.join(' ').toLowerCase().includes(searchTerm);
    return matchF && matchS;
  });
  renderProjects(filtered);
}
document.getElementById('projFilters').addEventListener('click', (e) => {
  if (e.target.classList.contains('chip')) {
    document.querySelectorAll('#projFilters .chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    activeFilter = e.target.dataset.f;
    applyFilters();
  }
});
document.getElementById('projSearch').addEventListener('input', (e) => {
  searchTerm = e.target.value.toLowerCase().trim();
  applyFilters();
});

// ============== CONTACT FORM (demo) ==============
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email || !data.message) {
    note.textContent = 'Please fill in all required fields.';
    note.className = 'form-note err';
    return;
  }
  // Persist locally as demo
  const msgs = JSON.parse(localStorage.getItem('messages') || '[]');
  msgs.push({ ...data, at: new Date().toISOString() });
  localStorage.setItem('messages', JSON.stringify(msgs));
  note.textContent = '✓ Thanks ' + data.name + '! Your message has been received. I\'ll get back to you at ' + data.email + '.';
  note.className = 'form-note ok';
  form.reset();
});
