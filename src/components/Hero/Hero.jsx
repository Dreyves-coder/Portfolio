import { LuArrowRight, LuDownload, LuGithub, LuLinkedin, LuMail, LuMapPin, LuCalendar, LuCar, LuGraduationCap, LuBriefcase } from 'react-icons/lu';
import { TechIcon } from '../../data/tech';
import './Hero.css';

const FACTS = [
  { icon: LuGraduationCap, label: 'Formation', color: '#3B82F6', value: 'Master Développement Full Stack – Sup de Vinci' },
  { icon: LuBriefcase,     label: 'Dernière mission', color: '#F59E0B', value: 'Mahana Connect, application mise en production' },
  { icon: LuMapPin,        label: 'Localisation', color: '#EF4444', value: 'Nantes · Mobilité France' },
  { icon: LuCalendar,      label: 'Recherche', color: '#22C55E', value: 'Stage ou alternance · Disponible immédiatement' },
  { icon: LuCar,           label: 'Mobilité', color: '#06B6D4', value: 'Permis B + véhicule' },
];

const STACK = ['React', 'TypeScript', 'Node.js', 'Express', 'Spring Boot', 'PostgreSQL', 'Docker'];

const STATS = [
  { num: '4',   label: 'Stages en entreprise' },
  { num: '8',   label: 'Projets réalisés' },
  { num: '15+', label: 'Technologies' },
];

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-status">
            <span className="status-dot" />
            Recherche de stage ou d'alternance · Disponible immédiatement
          </p>

          <h1 className="hero-name">Dreyves Doukanda Mamboueni</h1>
          <p className="hero-role">Développeur Full Stack</p>

          <p className="hero-desc">
            Étudiant en Master Développement Full Stack à Sup de Vinci, avec quatre expériences en entreprise.
            J'ai conçu et livré des applications web internes, dont une solution mise en production avec
            Node.js, Express et PostgreSQL. Basé à Nantes et mobile partout en France, je recherche un stage
            ou une alternance en développement Full Stack.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Voir mes projets <LuArrowRight size={16} /></a>
            <a href="/CV_Dreyves_Doukanda.pdf" download="CV_Dreyves_Doukanda.pdf" className="btn btn-outline">
              <LuDownload size={16} /> Télécharger mon CV
            </a>
            <a href="#contact" className="btn btn-outline">Me contacter</a>
          </div>

          <div className="hero-stack">
            <p className="hero-stack-label">Stack principale</p>
            <ul>
              {STACK.map(name => (
                <li key={name} title={name}>
                  <TechIcon name={name} size={18} />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Dreyves-coder" target="_blank" rel="noreferrer" aria-label="GitHub">
              <LuGithub size={18} className="c-github" /> GitHub
            </a>
            <a href="https://linkedin.com/in/dreyves-doukanda" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LuLinkedin size={18} className="c-linkedin" /> LinkedIn
            </a>
            <a href="mailto:mambouenidreyves@gmail.com" aria-label="Email">
              <LuMail size={18} className="c-gmail" /> Email
            </a>
          </div>
        </div>

        <aside className="hero-panel card reveal">
          <ul className="facts">
            {FACTS.map(({ icon: Icon, label, value, color }) => (
              <li key={label}>
                <span className="icon-box" style={{ '--icon-color': color }}><Icon size={18} /></span>
                <div>
                  <p className="fact-label">{label}</p>
                  <p className="fact-value">{value}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="hero-stats">
            {STATS.map(s => (
              <div key={s.label} className="stat">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
