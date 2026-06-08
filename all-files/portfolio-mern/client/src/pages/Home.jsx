import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { Projects, Certs, Skills, Visitor, GitHub, Contact } from '../api/endpoints.js';
import toast from 'react-hot-toast';

// ===== Fallback data (used when backend is unreachable) =====
const fallbackProjects = [
  { _id: 'p1', title: 'Online Astrology Matchmaking Form', year: '2025', emoji: '🔮',
    description: 'Responsive Tamil-language astrology matchmaking app with intuitive form interface and PDF export.',
    techStack: ['HTML','CSS','JavaScript','html2pdf.js'], category: 'web', featured: true,
    githubUrl: 'https://github.com/jothyshalini10', liveUrl: '' },
  { _id: 'p2', title: 'React Dashboard UI', year: '2025', emoji: '📊',
    description: 'Dashboard interface built during Wiztech internship using reusable React components.',
    techStack: ['React.js','JavaScript','CSS'], category: 'web', featured: true,
    githubUrl: 'https://github.com/jothyshalini10', liveUrl: '' },
  { _id: 'p3', title: 'Portfolio Website', year: '2025', emoji: '✨',
    description: 'This portfolio — MERN stack with glassmorphism, dark/light theme, smooth animations.',
    techStack: ['React.js','Node.js','Express','MongoDB'], category: 'web', featured: false,
    githubUrl: 'https://github.com/jothyshalini10', liveUrl: '' },
];
const fallbackCerts = [
  { _id: 'c1', title: 'React Frontend Developer Internship', issuer: 'Wiztech Automation Solutions', year: '2025', badge: '🏆' },
  { _id: 'c2', title: 'Introduction to Front-End Development', issuer: 'Simplilearn SkillUp',        year: '2024', badge: '📘' },
  { _id: 'c3', title: 'C Programming (O Grade)',              issuer: 'Aru. Sankar Industrial School', year: '2024', badge: '💻' },
  { _id: 'c4', title: 'C++ Programming (O Grade)',            issuer: 'Aru. Sankar Industrial School', year: '2024', badge: '⚙️' },
];
const fallbackSkills = [
  { _id:'s1', name:'JavaScript', category:'language', level:85 },
  { _id:'s2', name:'Python',     category:'language', level:80 },
  { _id:'s3', name:'C++',        category:'language', level:75 },
  { _id:'s4', name:'C',          category:'language', level:75 },
  { _id:'s5', name:'React.js',   category:'web',      level:80 },
  { _id:'s6', name:'HTML5',      category:'web',      level:92 },
  { _id:'s7', name:'CSS3',       category:'web',      level:88 },
  { _id:'s8', name:'Responsive Design', category:'web', level:85 },
  { _id:'s9', name:'VS Code',    category:'tool',     level:95 },
  { _id:'sa', name:'Git',        category:'tool',     level:80 },
  { _id:'sb', name:'GitHub',     category:'tool',     level:80 },
  { _id:'sc', name:'html2pdf.js',category:'tool',     level:78 },
  { _id:'sd', name:'Teamwork',          category:'soft', level:90 },
  { _id:'se', name:'Communication',     category:'soft', level:90 },
  { _id:'sf', name:'Problem Solving',   category:'soft', level:85 },
];

const categoryMeta = {
  language: { title: '💻 Languages', kind: 'bar' },
  web:      { title: '🌐 Web',       kind: 'bar' },
  tool:     { title: '🛠 Tools',     kind: 'bar' },
  soft:     { title: '🤝 Soft Skills', kind: 'pill' },
};

export default function Home() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [certs,    setCerts]    = useState(fallbackCerts);
  const [skills,   setSkills]   = useState(fallbackSkills);
  const [visitor,  setVisitor]  = useState(null);
  const [github,   setGithub]   = useState(null);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');

  useEffect(() => {
    Projects.list().then(d => d.length && setProjects(d)).catch(() => {});
    Certs.list().then(d => d.length && setCerts(d)).catch(() => {});
    Skills.list().then(d => d.length && setSkills(d)).catch(() => {});
    Visitor.hit().then(setVisitor).catch(() => {});
    const ghUser = import.meta.env.VITE_GITHUB_USER || 'jothyshalini10';
    GitHub.activity(ghUser).then(setGithub).catch(() => {});
  }, []);

  const tags = Array.from(new Set(projects.flatMap(p => p.techStack || []))).slice(0, 6);
  const filtered = projects.filter(p => {
    const m = !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      (p.techStack || []).join(' ').toLowerCase().includes(search.toLowerCase());
    const f = filter === 'all' ||
      (filter === 'featured' && p.featured) ||
      (p.techStack || []).some(t => t.toLowerCase() === filter.toLowerCase());
    return m && f;
  });

  const byCat = (cat) => skills.filter(s => s.category === cat);

  return (
    <>
      <Helmet>
        <title>Shalini A — Frontend Developer Portfolio</title>
        <meta name="description" content="Aspiring Frontend Developer · React.js · B.Tech AI & DS · Tamil Nadu, India" />
      </Helmet>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-inner">
          <Reveal className="hero-left">
            <span className="glass-chip">● Available for internships &amp; freelance</span>
            <h1 className="title">
              <span className="gradient-text">Shalini A</span><br/>
              <span className="title-sub">Frontend Developer &amp; AI Student</span>
            </h1>
            <p className="lead">
              I build clean, responsive web interfaces with <b>React.js</b>, modern <b>JavaScript</b>,
              and thoughtful CSS — turning ideas into smooth, accessible user experiences.
            </p>
            <div className="hero-cta">
              <a href="#projects"          className="btn btn-primary">View Projects →</a>
              <a href="/Shalini_A_Resume.pdf" download className="btn btn-ghost">⬇ Download Resume</a>
            </div>
            <div className="hero-stats">
              <div><b>8.6</b><span>CGPA</span></div>
              <div><b>1+</b><span>Internship</span></div>
              <div><b>{certs.length}+</b><span>Certifications</span></div>
              <div><b>{projects.length}+</b><span>Projects</span></div>
            </div>
          </Reveal>
          <Reveal className="hero-right" delay={.15}>
            <div className="avatar-card glass">
              <div className="avatar">
                <div className="avatar-init">SA</div>
                <span className="status-dot"></span>
              </div>
              <div className="avatar-info">
                <h3>Shalini A</h3>
                <p>Frontend Developer</p>
                <div className="avatar-tags">
                  <span>React.js</span><span>JavaScript</span><span>UI/UX</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <Reveal className="section-head">
          <span className="kicker">01 · About</span>
          <h2>Who I am</h2>
          <p>A passionate learner shaping a career at the intersection of design and code.</p>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-text glass">
            <p>
              I'm <b>Shalini A</b>, an aspiring <b>Frontend Developer</b> currently pursuing
              <b> B.Tech in Artificial Intelligence &amp; Data Science</b> at <b>Jaya Sakthi
              Engineering College</b>. I love crafting responsive, accessible interfaces
              and learning new web technologies every week.
            </p>
            <p>
              Through my React internship at <b>Wiztech Automation Solutions</b> and several
              academic projects, I've built dashboards, multi-language forms, and reusable
              UI components — always with a focus on clean code and great UX.
            </p>
            <div className="about-meta">
              <div><span>📍 Location</span><b>Tamil Nadu, India</b></div>
              <div><span>🎓 Degree</span><b>B.Tech AI &amp; DS</b></div>
              <div><span>📅 Year</span><b>2024 – Present</b></div>
              <div><span>💼 Status</span><b>Open to work</b></div>
            </div>
          </Reveal>
          <div className="about-cards">
            {[
              { i:'🎯', h:'Mission', p:'Build digital experiences that feel effortless and look beautiful on every device.' },
              { i:'🚀', h:'Focus',   p:'React, modern JS, component architecture, accessibility, and clean design systems.' },
              { i:'🌱', h:'Learning',p:'TypeScript, Next.js, Tailwind, Node.js, and the MERN stack.' },
            ].map((c, i) => (
              <Reveal key={c.h} delay={.05 + i*.06}>
                <div className="info-card glass">
                  <div className="ic-ico">{c.i}</div>
                  <h4>{c.h}</h4><p>{c.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <Reveal className="section-head">
          <span className="kicker">02 · Skills</span>
          <h2>Tech I work with</h2>
          <p>Languages, frameworks, and tools I use to ship.</p>
        </Reveal>
        <div className="skills-grid">
          {Object.entries(categoryMeta).map(([key, meta], i) => (
            <Reveal key={key} delay={i*.05}>
              <div className="skill-cat glass">
                <h4>{meta.title}</h4>
                {meta.kind === 'bar' ? (
                  <div className="skill-bars">
                    {byCat(key).map(s => (
                      <div className="bar" key={s._id || s.name}>
                        <span>{s.name}<small>{s.level}%</small></span>
                        <div className="track"><i style={{ width: `${s.level}%` }} /></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="skill-pills">
                    {byCat(key).map(s => <span key={s._id || s.name}>{s.name}</span>)}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <Reveal className="section-head">
          <span className="kicker">03 · Experience</span>
          <h2>Where I've worked</h2>
          <p>Internships and roles that shaped my craft.</p>
        </Reveal>
        <div className="timeline">
          <Reveal>
            <div className="t-item">
              <div className="t-dot" />
              <div className="t-card glass">
                <div className="t-head">
                  <div>
                    <h3>React Frontend Developer Intern</h3>
                    <p className="t-org">Wiztech Automation Solutions</p>
                  </div>
                  <span className="t-date">Jul 2025</span>
                </div>
                <ul>
                  <li>Developed responsive UI components using <b>React.js</b>.</li>
                  <li>Assisted in building a <b>dashboard application</b> under senior guidance.</li>
                  <li>Applied <b>component-based architecture</b> and frontend best practices.</li>
                  <li>Collaborated with the team to ship user-facing features.</li>
                </ul>
                <div className="t-tags">
                  <span>React.js</span><span>JavaScript</span><span>Dashboards</span><span>Teamwork</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={.1}>
            <div className="t-item">
              <div className="t-dot" />
              <div className="t-card glass">
                <div className="t-head">
                  <div>
                    <h3>B.Tech — Artificial Intelligence &amp; Data Science</h3>
                    <p className="t-org">Jaya Sakthi Engineering College</p>
                  </div>
                  <span className="t-date">2024 – Present</span>
                </div>
                <p>Pursuing my undergraduate degree with a <b>CGPA of 8.6/10</b>, building strong fundamentals in data structures, algorithms, AI, and web development.</p>
                <div className="t-tags"><span>AI</span><span>Data Science</span><span>CGPA 8.6</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <Reveal className="section-head">
          <span className="kicker">04 · Projects</span>
          <h2>Things I've built</h2>
          <p>Search and filter by technology.</p>
        </Reveal>

        <div className="proj-toolbar glass">
          <input value={search} onChange={e => setSearch(e.target.value)} type="search" placeholder="🔍 Search projects…" />
          <div className="filters">
            {['all','featured', ...tags].map(t => (
              <button key={t}
                className={`chip${filter === t ? ' active' : ''}`}
                onClick={() => setFilter(t)}>
                {t === 'all' ? 'All' : t === 'featured' ? '★ Featured' : t}
              </button>
            ))}
          </div>
        </div>

        <div className="proj-grid">
          {filtered.map((p, i) => <ProjectCard key={p._id || i} project={p} idx={i} />)}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certs" className="section">
        <Reveal className="section-head">
          <span className="kicker">05 · Certifications</span>
          <h2>Credentials &amp; achievements</h2>
          <p>Validated learning from internships and online platforms.</p>
        </Reveal>
        <div className="cert-grid">
          {certs.map((c, i) => (
            <Reveal key={c._id} delay={i*.05}>
              <div className="cert glass">
                <div className="cert-badge">{c.badge || '🎖'}</div>
                <h4>{c.title}</h4>
                <p>{c.issuer}</p>
                {c.year && <span className="cert-year">{c.year}</span>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <section id="github" className="section">
        <Reveal className="section-head">
          <span className="kicker">06 · GitHub</span>
          <h2>Live activity</h2>
          <p>Pulled from the GitHub REST API via my backend.</p>
        </Reveal>
        {github ? (
          <div className="gh-grid">
            <div className="gh-profile glass">
              <img src={github.profile.avatar} alt={github.profile.login} />
              <h4>{github.profile.name || github.profile.login}</h4>
              <p style={{color:'var(--text-2)', fontSize:13}}>{github.profile.bio || '@' + github.profile.login}</p>
              <div className="gh-stats">
                <div><b>{github.profile.publicRepos}</b><span>Repos</span></div>
                <div><b>{github.profile.followers}</b><span>Followers</span></div>
                <div><b>{github.profile.following}</b><span>Following</span></div>
              </div>
              <a href={github.profile.url} target="_blank" rel="noopener" className="btn btn-ghost btn-sm" style={{marginTop:14}}>↗ Open GitHub</a>
            </div>
            <div className="gh-repos">
              {github.repos.map(r => (
                <a key={r.name} href={r.url} target="_blank" rel="noopener" className="gh-repo glass">
                  <h5>{r.name}</h5>
                  <p>{r.description || 'No description'}</p>
                  <div className="meta">
                    {r.language && <span>● {r.language}</span>}
                    <span>★ {r.stars}</span>
                    <span>⑂ {r.forks}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <p style={{textAlign:'center', color:'var(--text-2)'}}>GitHub activity loading… (requires backend running)</p>
        )}
      </section>

      {/* RESUME */}
      <section id="resume" className="section">
        <Reveal className="section-head">
          <span className="kicker">07 · Resume</span>
          <h2>My resume</h2>
          <p>Preview below or download a copy.</p>
        </Reveal>
        <Reveal className="resume-wrap glass">
          <div className="resume-actions">
            <a href="/Shalini_A_Resume.pdf" download className="btn btn-primary">⬇ Download PDF</a>
            <a href="/Shalini_A_Resume.pdf" target="_blank" rel="noopener" className="btn btn-ghost">↗ Open in new tab</a>
          </div>
          <iframe src="/Shalini_A_Resume.pdf#view=FitH" title="Shalini A Resume" className="resume-frame" />
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <Reveal className="section-head">
          <span className="kicker">08 · Contact</span>
          <h2>Let's build something</h2>
          <p>Internship offers, project ideas, or a friendly hello — my inbox is open.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-info glass">
            <h3>Get in touch</h3>
            <a href="mailto:shalinijothy27@gmail.com" className="ci-row">
              <span className="ci-ico">✉️</span>
              <div><b>Email</b><p>shalinijothy27@gmail.com</p></div>
            </a>
            <a href="tel:+916379054447" className="ci-row">
              <span className="ci-ico">📱</span>
              <div><b>Phone</b><p>+91 63790 54447</p></div>
            </a>
            <a href="https://github.com/jothyshalini10" target="_blank" rel="noopener" className="ci-row">
              <span className="ci-ico">🐙</span>
              <div><b>GitHub</b><p>github.com/jothyshalini10</p></div>
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener" className="ci-row">
              <span className="ci-ico">💼</span>
              <div><b>LinkedIn</b><p>Connect with me</p></div>
            </a>
            <div className="visitor glass-inset">
              <span>👀 Visitors</span>
              <b>{visitor?.count?.toLocaleString() ?? '—'}</b>
            </div>
          </Reveal>

          <ContactForm />
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [sending, setSending] = useState(false);
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error('Please fill required fields');
    try {
      setSending(true);
      await Contact.send(form);
      toast.success(`Thanks ${form.name}! I'll reply soon.`);
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send. Try again.');
    } finally { setSending(false); }
  };
  return (
    <Reveal className="contact-form glass">
      <form onSubmit={submit}>
        <div className="row">
          <label>Name<input name="name" value={form.name} onChange={change} required /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        </div>
        <label>Subject<input name="subject" value={form.subject} onChange={change} /></label>
        <label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required /></label>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? 'Sending…' : 'Send Message →'}
        </button>
      </form>
    </Reveal>
  );
}
