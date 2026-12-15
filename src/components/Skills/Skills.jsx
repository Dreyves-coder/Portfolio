import { LuMonitor, LuServer, LuDatabase, LuWrench, LuChartColumn, LuRefreshCw } from 'react-icons/lu';
import {
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiBootstrap,
  SiNodedotjs, SiJsonwebtokens, SiSymfony, SiSpringboot,
  SiPostgresql, SiMysql, SiSqlite,
  SiGit, SiDocker, SiPwa, SiGithubactions, SiFigma, SiTrello,
} from 'react-icons/si';
import './Skills.css';

const SKILLS = [
  { category: 'Frontend', icon: LuMonitor, items: [
    { name: 'React', icon: SiReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'React Native', icon: SiReact },
    { name: 'HTML / CSS', icon: SiHtml5 },
    { name: 'Bootstrap', icon: SiBootstrap },
  ]},
  { category: 'Backend & API', icon: LuServer, items: [
    { name: 'Node.js / Express', icon: SiNodedotjs },
    { name: 'API REST / JWT', icon: SiJsonwebtokens },
    { name: 'PHP / Symfony', icon: SiSymfony },
    { name: 'Spring Boot', icon: SiSpringboot },
  ]},
  { category: 'Bases de données & data', icon: LuDatabase, items: [
    { name: 'PostgreSQL', icon: SiPostgresql },
    { name: 'MySQL', icon: SiMysql },
    { name: 'SQLite', icon: SiSqlite },
    { name: 'SQL', icon: LuDatabase },
    { name: 'Power BI', icon: LuChartColumn },
  ]},
  { category: 'Outils & pratiques', icon: LuWrench, items: [
    { name: 'Git / GitHub', icon: SiGit },
    { name: 'Docker', icon: SiDocker },
    { name: 'PWA / Service Worker', icon: SiPwa },
    { name: 'CI/CD', icon: SiGithubactions },
    { name: 'Agile / Scrum', icon: LuRefreshCw },
    { name: 'Figma', icon: SiFigma },
    { name: 'Trello', icon: SiTrello },
  ]},
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-head">
          <p className="section-eyebrow">Compétences</p>
          <h2 className="section-title">Stack technique</h2>
          <p className="section-sub">Les technologies utilisées en entreprise et en projet.</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map(({ category, icon: CatIcon, items }) => (
            <div key={category} className="card skill-card">
              <div className="skill-cat-header">
                <span className="icon-box"><CatIcon size={18} /></span>
                <h3>{category}</h3>
              </div>
              <ul className="skill-items">
                {items.map(({ name, icon: Icon }) => (
                  <li key={name} className="skill-item">
                    <Icon size={16} aria-hidden="true" />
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
