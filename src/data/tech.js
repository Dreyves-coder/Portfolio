import {
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiBootstrap, SiNextdotjs,
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiPhp, SiSymfony, SiSpringboot,
  SiPostgresql, SiMysql, SiSqlite, SiGit, SiDocker, SiPwa, SiGithubactions,
  SiFigma, SiTrello, SiWordpress, SiElementor, SiOpenapiinitiative, SiUml, SiMongodb,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import {
  LuDatabase, LuChartColumn, LuChartLine, LuRefreshCw, LuWifiOff, LuSearch,
  LuUsers, LuTrophy, LuNetwork, LuLayers,
} from 'react-icons/lu';

// Couleurs officielles des marques. Les logos noirs (Express, Symfony, Next.js)
// suivent la couleur du texte pour rester visibles en thème sombre comme clair.
const TEXT = 'var(--text)';
const ACCENT = 'var(--accent-2)';

export const TECH = {
  'React':              { icon: SiReact,             color: '#61DAFB' },
  'React Native':       { icon: SiReact,             color: '#61DAFB' },
  'TypeScript':         { icon: SiTypescript,        color: '#3178C6' },
  'JavaScript':         { icon: SiJavascript,        color: '#F7DF1E' },
  'HTML / CSS':         { icon: SiHtml5,             color: '#E34F26' },
  'Bootstrap':          { icon: SiBootstrap,         color: '#7952B3' },
  'Next.js':            { icon: SiNextdotjs,         color: TEXT },
  'Node.js':            { icon: SiNodedotjs,         color: '#5FA04E' },
  'Node.js / Express':  { icon: SiNodedotjs,         color: '#5FA04E' },
  'Express':            { icon: SiExpress,           color: TEXT },
  'JWT':                { icon: SiJsonwebtokens,     color: '#FB015B' },
  'API REST / JWT':     { icon: SiJsonwebtokens,     color: '#FB015B' },
  'API REST':           { icon: SiOpenapiinitiative, color: '#6BA539' },
  'PHP':                { icon: SiPhp,               color: '#777BB4' },
  'PHP / Symfony':      { icon: SiSymfony,           color: TEXT },
  'Symfony':            { icon: SiSymfony,           color: TEXT },
  'Java':               { icon: FaJava,              color: '#ED8B00' },
  'Spring Boot':        { icon: SiSpringboot,        color: '#6DB33F' },
  'PostgreSQL':         { icon: SiPostgresql,        color: '#4169E1' },
  'MySQL':              { icon: SiMysql,             color: 'var(--brand-mysql)' },
  'SQLite':             { icon: SiSqlite,            color: '#0F80CC' },
  'MongoDB':            { icon: SiMongodb,           color: '#47A248' },
  'SQL':                { icon: LuDatabase,          color: '#F29111' },
  'Power BI':           { icon: LuChartColumn,       color: '#F2C811' },
  'Microsoft Dynamics': { icon: LuLayers,            color: '#3B82F6' },
  'Data':               { icon: LuChartLine,         color: ACCENT },
  'Git / GitHub':       { icon: SiGit,               color: '#F05032' },
  'Docker':             { icon: SiDocker,            color: '#2496ED' },
  'PWA':                { icon: SiPwa,               color: '#8A4FFF' },
  'PWA / Service Worker': { icon: SiPwa,             color: '#8A4FFF' },
  'Service Worker':     { icon: LuWifiOff,           color: ACCENT },
  'CI/CD':              { icon: SiGithubactions,     color: '#2088FF' },
  'Agile / Scrum':      { icon: LuRefreshCw,         color: '#009FDA' },
  'Figma':              { icon: SiFigma,             color: '#F24E1E' },
  'Trello':             { icon: SiTrello,            color: '#2684FF' },
  'WordPress':          { icon: SiWordpress,         color: '#21759B' },
  'Elementor':          { icon: SiElementor,         color: '#D30C5C' },
  'SEO':                { icon: LuSearch,            color: '#22C55E' },
  'UML':                { icon: SiUml,               color: '#FABD14' },
  'PlantUML':           { icon: SiUml,               color: '#FABD14' },
  'Looping MCD':        { icon: LuNetwork,           color: ACCENT },
  'Hackathon':          { icon: LuTrophy,            color: '#F59E0B' },
  'Équipe':             { icon: LuUsers,             color: ACCENT },
};

export function TechIcon({ name, size = 16 }) {
  const t = TECH[name];
  if (!t) return null;
  const Icon = t.icon;
  return <Icon size={size} style={{ color: t.color }} aria-hidden="true" />;
}

export function TechTag({ name }) {
  return (
    <span className="tag">
      <TechIcon name={name} size={13} />
      {name}
    </span>
  );
}
