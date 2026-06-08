import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ minHeight:'70vh', display:'grid', placeItems:'center', textAlign:'center', padding:24 }}>
      <div>
        <h1 className="gradient-text" style={{ fontFamily:'var(--font-display)', fontSize:'clamp(60px,12vw,140px)' }}>404</h1>
        <p style={{ color:'var(--text-2)', marginBottom:20 }}>This page wandered off.</p>
        <Link to="/" className="btn btn-primary">← Back home</Link>
      </div>
    </div>
  );
}
