import './Projects.css';

const PROJECTS = [
  {
    title: 'Mahana Connect',
    emoji: '🏕️',
    desc: "Application interne de gestion opérationnelle du Camping Mahana ★★★★ (ménage, maintenance, piscine, animation). Prototype HTML transformé en PWA installable et hors ligne, avec backend Node.js / Express / PostgreSQL, API REST, JWT et gestion des rôles. En production pour 15 utilisateurs et plus de 50 hébergements.",
    tags: ['Node.js', 'Express', 'PostgreSQL', 'PWA', 'Service Worker', 'JWT', 'API REST'],
    github: null,
    demo: null,
    highlight: true,
    badge: '🚀 En production · 2026',
    note: 'Projet en entreprise',
  },
  {
    title: 'C15 TOUR – Gestion de convois',
    emoji: '🚚',
    desc: "Plateforme web de planification et de suivi de convois, menée en équipe sur toute l'année scolaire, de la conception à la livraison à un client réel. Interfaces React/TypeScript, itinéraires et historique des convois, backend Spring Boot et PostgreSQL.",
    tags: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker', 'API REST'],
    github: null,
    demo: null,
    highlight: true,
    badge: '🎓 Sup de Vinci · 2025 – 2026',
    note: 'Projet client – Sup de Vinci',
  },
  {
    title: 'Carbon Trackers – Hackathon',
    emoji: '🌱',
    desc: "Application de suivi d'empreinte carbone développée en équipe lors d'un hackathon. Projet conçu et livré en conditions réelles de compétition, de l'idée au déploiement.",
    tags: ['React', 'Next.js', 'JavaScript', 'Hackathon', 'Équipe'],
    github: null,
    demo: null,
    highlight: false,
    badge: '🏆 Hackathon 2026',
    note: 'Projet hackathon',
  },
  {
    title: 'Gestion de tâches – Cabinet d\'avocat',
    emoji: '⚖️',
    desc: "Application web de gestion des tâches d'une agence d'avocats, développée en groupe de 4 à Nantes Université. Conception complète : modélisation UML, MCD, base PostgreSQL et backend Symfony.",
    tags: ['PHP', 'Symfony', 'PostgreSQL', 'UML', 'PlantUML', 'Looping MCD'],
    github: null,
    demo: null,
    highlight: false,
    badge: '🎓 Projet académique 2025',
    note: 'Projet académique',
  },
  {
    title: 'TaskBoard',
    emoji: '📋',
    desc: "Application Kanban full stack avec drag & drop, authentification JWT et gestion complète des tâches. Chaque utilisateur gère ses propres tâches en temps réel.",
    tags: ['React', 'Node.js', 'MySQL', 'JWT', 'Express'],
    github: 'https://github.com/Dreyves-coder/taskboard',
    demo: null,
    highlight: false,
    badge: null,
  },
  {
    title: 'Plateforme Kinlii',
    emoji: '🏥',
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
    emoji: '📊',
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
    emoji: '📈',
    desc: "Dashboards analytiques pour 3 services (RH, Production, Achats) à partir de données Microsoft Dynamics. Indicateurs clés pour la prise de décision.",
    tags: ['Power BI', 'Microsoft Dynamics', 'SQL', 'Data'],
    github: null,
    demo: null,
    highlight: false,
    badge: null,
    note: 'Projet en entreprise',
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="section-tag">// projets</p>
        <h2 className="section-title">Mes <span>Réalisations</span></h2>
        <p className="section-sub">Ce que j'ai construit en entreprise, en école et en personnel</p>

        <div className="projects-grid">
          {PROJECTS.map(p => (
            <div key={p.title} className={`card project-card ${p.highlight ? 'highlight' : ''}`}>
              {p.badge && <div className="project-badge">{p.badge}</div>}
              <div className="project-emoji">{p.emoji}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <div className="project-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                    GitHub →
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="project-link demo">
                    Demo →
                  </a>
                )}
                {!p.github && !p.demo && (
                  <span className="project-link disabled">{p.note || 'Projet en entreprise'}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
