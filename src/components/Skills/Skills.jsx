import { LuMonitor, LuServer, LuDatabase, LuWrench } from 'react-icons/lu';
import { TechIcon } from '../../data/tech';
import './Skills.css';

const SKILLS = [
  { category: 'Frontend', icon: LuMonitor, color: '#3B82F6', items: [
    'React', 'TypeScript', 'JavaScript', 'React Native', 'HTML / CSS', 'Bootstrap',
  ]},
  { category: 'Backend & API', icon: LuServer, color: '#22C55E', items: [
    'Node.js / Express', 'API REST / JWT', 'PHP / Symfony', 'Java', 'Spring Boot',
  ]},
  { category: 'Bases de données & data', icon: LuDatabase, color: '#F59E0B', items: [
    'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'SQL', 'Power BI',
  ]},
  { category: 'Outils & pratiques', icon: LuWrench, color: '#EC4899', items: [
    'Git / GitHub', 'Docker', 'PWA / Service Worker', 'CI/CD', 'Agile / Scrum', 'Figma', 'Trello',
  ]},
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-eyebrow">Compétences</p>
          <h2 className="section-title">Stack technique</h2>
          <p className="section-sub">Les technologies utilisées en entreprise et en projet.</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map(({ category, icon: CatIcon, color, items }) => (
            <div key={category} className="card skill-card reveal">
              <div className="skill-cat-header">
                <span className="icon-box" style={{ '--icon-color': color }}><CatIcon size={18} /></span>
                <h3>{category}</h3>
                <span className="skill-count">{items.length}</span>
              </div>
              <ul className="skill-items">
                {items.map(name => (
                  <li key={name} className="skill-item">
                    <TechIcon name={name} size={17} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
