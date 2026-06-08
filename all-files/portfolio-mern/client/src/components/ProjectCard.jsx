import { motion } from 'framer-motion';

export default function ProjectCard({ project, idx = 0 }) {
  const p = project;
  return (
    <motion.article
      className="proj-card glass"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .5, delay: idx * .05 }}
    >
      <div className="proj-banner">
        {p.featured && <span className="featured">★ Featured</span>}
        {p.image
          ? <img src={p.image} alt={p.title} loading="lazy" />
          : <span className="emoji">{p.emoji || '🚀'}</span>}
      </div>
      <div className="proj-body">
        <div className="proj-meta">{p.year || ''} · {p.category || 'web'}</div>
        <h4>{p.title}</h4>
        <p>{p.description}</p>
        {!!(p.techStack || []).length && (
          <div className="proj-stack">
            {p.techStack.map(t => <span key={t}>{t}</span>)}
          </div>
        )}
        <div className="proj-actions">
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener">⌥ Code</a>}
          {p.liveUrl   && <a href={p.liveUrl}   target="_blank" rel="noopener" className="live">↗ Live</a>}
        </div>
      </div>
    </motion.article>
  );
}
