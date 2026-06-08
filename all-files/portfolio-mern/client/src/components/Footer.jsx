export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-inner">
        <div>
          <span className="brand-mark">SA</span>
          <p>© {new Date().getFullYear()} Shalini A · Built with React, Express & MongoDB.</p>
        </div>
        <div className="foot-links">
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
          <a href="https://github.com/jothyshalini10" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
