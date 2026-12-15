import { LuBriefcase, LuGraduationCap } from 'react-icons/lu';
import { TechTag } from '../../data/tech';
import './Experience.css';

const EXPERIENCES = [
  {
    company: 'Camping Mahana ★★★★ – Vendée-Océan',
    role: 'Développeur Web Full Stack – Stage',
    period: 'Avril 2026 – Juillet 2026',
    tasks: [
      "Conception et développement de Mahana Connect, application interne de gestion opérationnelle (ménage, maintenance, piscine, animation)",
      "Transformation d'un prototype HTML en Progressive Web App installable et utilisable hors ligne",
      "Backend Node.js / Express / PostgreSQL : API REST, authentification JWT et gestion des rôles",
      "Mise en production avant la haute saison pour 15 utilisateurs et plus de 50 hébergements",
    ],
    tags: ['Node.js', 'Express', 'PostgreSQL', 'PWA', 'JWT', 'API REST'],
  },
  {
    company: 'Kinlii – Plateforme santé & parentalité',
    role: 'Développeur Web – Stage',
    period: 'Avril 2025 – Juin 2025',
    tasks: [
      "Conception et réalisation complète d'un site WordPress (Elementor, Astra), de l'architecture des pages à la livraison",
      "Intégration des contenus, configuration des plugins et amélioration de l'ergonomie",
      "Optimisation SEO, tests fonctionnels, diagnostic et correction des anomalies",
    ],
    tags: ['WordPress', 'Elementor', 'SEO', 'PHP'],
  },
  {
    company: 'Agence DEBORD',
    role: 'Développeur Web – Stage',
    period: 'Avril 2024 – Juin 2024',
    tasks: [
      "Conception et développement complet d'une application web interne de suivi de projets",
      "Gestion des tâches, utilisateurs et échéances ; conception d'une base de données relationnelle",
      "Maintenance, correction de bugs et validation ; outil adopté en interne",
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
  },
  {
    company: 'Atelier Perrault',
    role: 'Assistant Data Analyst – Stage',
    period: 'Juillet 2023 – Sept 2023',
    tasks: [
      "Tableaux de bord Power BI pour 3 services (RH, Production, Achats)",
      "Connexion et traitement de données depuis Microsoft Dynamics",
      "Mise en place d'indicateurs de performance pour la direction",
    ],
    tags: ['Power BI', 'Microsoft Dynamics', 'SQL', 'Data'],
  },
];

const FORMATIONS = [
  { school: 'Sup de Vinci', degree: 'Master Développement Full Stack', period: '2025 – 2027' },
  { school: 'Nantes Université – FST', degree: 'Licence 3 MIAGE (Méthodes Informatiques Appliquées à la Gestion des Entreprises)', period: '2023 – 2025' },
  { school: 'Université Libre du Congo', degree: 'BTS Informatique de Gestion (IG)', period: '2021 – 2023' },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-eyebrow">Parcours</p>
          <h2 className="section-title">Expériences et formation</h2>
          <p className="section-sub">Stages en entreprise et cursus universitaire.</p>
        </div>

        <div className="exp-layout">
          <div>
            <h3 className="col-title"><LuBriefcase size={18} style={{ color: '#F59E0B' }} /> Expériences professionnelles</h3>
            <div className="timeline">
              {EXPERIENCES.map(e => (
                <article key={e.company} className="timeline-item reveal">
                  <span className="timeline-dot" />
                  <div className="exp-header">
                    <div>
                      <h4>{e.company}</h4>
                      <p className="exp-role">{e.role}</p>
                    </div>
                    <span className="exp-period">{e.period}</span>
                  </div>
                  <ul className="exp-tasks">
                    {e.tasks.map(t => <li key={t}>{t}</li>)}
                  </ul>
                  <div className="tag-list">
                    {e.tags.map(t => <TechTag key={t} name={t} />)}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="col-title"><LuGraduationCap size={18} style={{ color: '#3B82F6' }} /> Formation</h3>
            <div className="formations">
              {FORMATIONS.map(f => (
                <div key={f.school} className="card form-card reveal">
                  <p className="form-period">{f.period}</p>
                  <h4>{f.school}</h4>
                  <p className="form-degree">{f.degree}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
