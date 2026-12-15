import { LuGithub, LuLinkedin, LuMail } from 'react-icons/lu';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <p className="footer-name">Dreyves Doukanda Mamboueni</p>
          <p className="footer-text">Développeur Full Stack · Nantes · Recherche de stage ou d'alternance</p>
        </div>
        <div className="footer-links">
          <a href="https://github.com/Dreyves-coder" target="_blank" rel="noreferrer" aria-label="GitHub"><LuGithub size={18} className="c-github" /></a>
          <a href="https://linkedin.com/in/dreyves-doukanda" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LuLinkedin size={18} className="c-linkedin" /></a>
          <a href="mailto:mambouenidreyves@gmail.com" aria-label="Email"><LuMail size={18} className="c-gmail" /></a>
        </div>
      </div>
      <div className="container">
        <p className="footer-copy">© 2026 Dreyves Doukanda Mamboueni</p>
      </div>
    </footer>
  );
}
