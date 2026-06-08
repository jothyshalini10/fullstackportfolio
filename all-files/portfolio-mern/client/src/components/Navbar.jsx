import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '#about',      label: 'About' },
  { to: '#skills',     label: 'Skills' },
  { to: '#experience', label: 'Experience' },
  { to: '#projects',   label: 'Projects' },
  { to: '#certs',      label: 'Certs' },
  { to: '#resume',     label: 'Resume' },
  { to: '#contact',    label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav glass">
      <Link to="/" className="brand" onClick={close}>
        <span className="brand-mark">SA</span>
        <span className="brand-name">Shalini<i>.</i>dev</span>
      </Link>
      <nav className={`nav-links${open ? ' open' : ''}`}>
        <NavLink to="/" onClick={close} end>Home</NavLink>
        {links.map(l => (
          <a key={l.to} href={l.to} onClick={close}>{l.label}</a>
        ))}
        <NavLink to="/admin/login" onClick={close}>Admin</NavLink>
      </nav>
      <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </header>
  );
}
