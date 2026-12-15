import { LuTent, LuTruck, LuLeaf, LuScale, LuSquareKanban, LuHeartPulse, LuFolderKanban, LuChartColumn, LuLock, LuGithub, LuArrowUpRight } from 'react-icons/lu';
import { TechTag } from '../../data/tech';
import './Projects.css';

const PROJECTS = [
  {
    title: 'Mahana Connect',
    icon: LuTent, color: '#16A34A',
    desc: "Application interne de gestion opérationnelle du Camping Mahana ★★★★ (ménage, maintenance, piscine, animation). Prototype HTML transformé en PWA installable et hors ligne, avec backend Node.js / Express / PostgreSQL, API REST, JWT et gestion des rôles. En production pour 15 utilisateurs et plus de 50 hébergements.",
    tags: ['Node.js', 'Express', 'PostgreSQL', 'PWA', 'Service Worker', 'JWT', 'API REST'],
    github: null,
    demo: null,
    highlight: true,
    badge: 'En production · 2026',
    note: 'Code confidentiel', confidential: true,
    featured: true,
    context: 'Stage · Camping Mahana ★★★★',
    metrics: [
      { value: '15', label: 'utilisateurs' },
      { value: '50+', label: 'hébergements' },
      { value: 'PWA', label: 'installable, hors ligne' },
    ],
  },
  {
    title: 'C15 TOUR – Gestion de convois',
    icon: LuTruck, color: '#F97316',
    desc: "Plateforme web de planification et de suivi de convois, menée en équipe sur toute l'année scolaire, de la conception à la livraison à un client réel. Interfaces React/TypeScript, itinéraires et historique des convois, backend Spring Boot et PostgreSQL.",
    tags: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker', 'API REST'],
    github: null,
    demo: null,
    highlight: true,
    badge: 'Sup de Vinci · 2025 – 2026',
    note: 'Code confidentiel', confidential: true,
    featured: true,
    context: "Projet d'étude · Client réel",
    metrics: [
      { value: '10', label: "mois de projet" },
      { value: 'Équipe', label: 'de la conception à la livraison' },
      { value: 'Client', label: 'réel, projet livré' },
    ],
  },
  {
    title: 'Carbon Trackers – Hackathon',
    icon: LuLeaf, color: '#22C55E',
    desc: "Application de suivi d'empreinte carbone développée en équipe lors d'un hackathon. Projet conçu et livré en conditions réelles de compétition, de l'idée au déploiement.",
    tags: ['React', 'Next.js', 'JavaScript', 'Hackathon', 'Équipe'],
    github: null,
    demo: null,
    highlight: false,
    badge: 'Hackathon 2026',
    note: 'Projet hackathon',
  },
  {
    title: 'Gestion de tâches – Cabinet d\'avocat',
    icon: LuScale, color: '#CA8A04',
    desc: "Application web de gestion des tâches d'une agence d'avocats, développée en groupe de 4 à Nantes Université. Conception complète : modélisation UML, MCD, base PostgreSQL et backend Symfony.",
    tags: ['PHP', 'Symfony', 'PostgreSQL', 'UML', 'PlantUML', 'Looping MCD'],
    github: null,
    demo: null,
    highlight: false,
    badge: 'Projet académique 2025',
    note: 'Projet académique',
  },
  {
    title: 'TaskBoard',
    icon: LuSquareKanban, color: '#3B82F6',
    desc: "Application Kanban full stack avec drag & drop, authentification JWT et gestion complète des tâches. Chaque utilisateur gère ses propres tâches en temps réel.",
    tags: ['React', 'Node.js', 'MySQL', 'JWT', 'Express'],
    github: 'https://github.com/Dreyves-coder/taskboard',
    demo: null,
    highlight: false,
    badge: null,
  },
  {
    title: 'Plateforme Kinlii',
    icon: LuHeartPulse, color: '#EF4444',
    desc: "Site WordPress pour une plateforme santé & parentalité, réalisé de l'architecture des pages à la livraison. Intégration avec Elementor et Astra, optimisation SEO et tests fonctionnels.",
    tags: ['WordPress', 'Elementor', 'SEO', 'PHP'],
    github: null,
    demo: null,
    highlight: false,
    badge: null,
    note: 'Projet en entreprise',
  },
  {
    title: 'App de suivi de projets',
    icon: LuFolderKanban, color: '#8B5CF6',
    desc: "Application interne développée de A à Z pour l'Agence DEBORD. Gestion des tâches, utilisateurs et échéances avec base de données relationnelle ; outil adopté en interne.",
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    github: null,
    demo: null,
    highlight: false,
    badge: null,
    note: 'Projet en entreprise',
  },
  {
    title: 'Tableaux de bord Power BI',
    icon: LuChartColumn, color: '#EAB308',
    desc: "Dashboards analytiques pour 3 services (RH, Production, Achats) à partir de données Microsoft Dynamics. Indicateurs clés pour la prise de décision.",
    tags: ['Power BI', 'Microsoft Dynamics', 'SQL', 'Data'],
    github: null,
    demo: null,
    highlight: false,
    badge: null,
    note: 'Projet en entreprise',
  },
];

function ProjectFooter({ p }) {
  return (
    <div className="project-links">
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
          <LuGithub size={15} className="c-github" /> Code source
        </a>
      )}
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className="project-link">
          <LuArrowUpRight size={15} style={{ color: '#22C55E' }} /> Démo
        </a>
      )}
      {!p.github && !p.demo && (
        <span className="project-link disabled">
          {p.confidential && <LuLock size={14} style={{ color: '#F59E0B' }} />}
          {p.note || 'Projet en entreprise'}
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter(p => p.featured);
  const others = PROJECTS.filter(p => !p.featured);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-eyebrow">Projets</p>
          <h2 className="section-title">Réalisations</h2>
          <p className="section-sub">Applications conçues en entreprise, en école et à titre personnel.</p>
        </div>

        <div className="featured-grid">
          {featured.map(({ icon: Icon, ...p }) => (
            <article key={p.title} className="card project-card featured reveal">
              <div className="featured-head">
                <span className="icon-box icon-box-lg" style={{ '--icon-color': p.color }}><Icon size={24} /></span>
                <div>
                  <p className="featured-context">{p.context}</p>
                  <h3 className="project-title">{p.title}</h3>
                </div>
                <span className="project-badge">{p.badge}</span>
              </div>
              <p className="project-desc">{p.desc}</p>
              <dl className="metrics">
                {p.metrics.map(m => (
                  <div key={m.label} className="metric">
                    <dt>{m.value}</dt>
                    <dd>{m.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="tag-list">
                {p.tags.map(t => <TechTag key={t} name={t} />)}
              </div>
              <ProjectFooter p={p} />
            </article>
          ))}
        </div>

        <h3 className="others-title reveal">Autres projets</h3>
        <div className="projects-grid">
          {others.map(({ icon: Icon, ...p }) => (
            <article key={p.title} className="card project-card reveal">
              <div className="project-top">
                <span className="icon-box" style={{ '--icon-color': p.color }}><Icon size={20} /></span>
                {p.badge && <span className="project-badge">{p.badge}</span>}
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="tag-list">
                {p.tags.map(t => <TechTag key={t} name={t} />)}
              </div>
              <ProjectFooter p={p} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
