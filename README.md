# 🚀 Portfolio – Dreyves Doukanda Mamboueni

Portfolio personnel développé en React, présentant mon parcours, mes compétences et mes projets.
Je recherche un **stage ou une alternance** en développement Full Stack.

## ✨ Sections

- **Hero** – Présentation, informations clés, stack principale et téléchargement du CV
- **Compétences** – Stack technique avec les logos des technologies dans leurs couleurs officielles
- **Projets** – Projets phares (Mahana Connect, C15 TOUR) avec chiffres clés, puis autres réalisations
- **Expériences** – Timeline des stages et formations
- **Contact** – Coordonnées et formulaire de contact

## 🧩 Fonctionnalités

- **Thème clair / sombre** – Bascule dans la navigation, mémorisée dans le navigateur et basée par défaut sur la préférence du système (sans flash au chargement)
- **Téléchargement du CV** – PDF servi depuis `public/CV_Dreyves_Doukanda.pdf`
- **Apparition au défilement** – Animations discrètes, désactivées si l'utilisateur préfère réduire les mouvements
- **Navigation active** – Le lien de la section visible est mis en évidence
- **Responsive** – Mise en page adaptée au mobile (boutons pleine largeur, chiffres clés en liste)
- **Icônes en couleur** – Logos des technologies et des marques (LinkedIn, Gmail, GitHub) dans leurs couleurs officielles ; chaque icône de projet, d'information et de catégorie a sa propre couleur, avec une pastille teintée assortie
- **Couleurs adaptées au thème** – Les logos sombres (GitHub, Express, Symfony, Next.js) suivent la couleur du texte, et le logo MySQL s'éclaircit en thème sombre pour rester lisible
- **Logos centralisés** – Correspondance technologie → logo + couleur dans `src/data/tech.js`

## 💼 Compétences présentées

| Catégorie | Technologies |
| --- | --- |
| **Frontend** | React, TypeScript, JavaScript, React Native, HTML / CSS, Bootstrap |
| **Backend & API** | Node.js / Express, API REST / JWT, PHP / Symfony, Java, Spring Boot |
| **Bases de données & data** | PostgreSQL, MySQL, SQLite, MongoDB, SQL, Power BI |
| **Outils & pratiques** | Git / GitHub, Docker, PWA / Service Worker, CI/CD, Agile / Scrum, Figma, Trello |

## 📂 Projets présentés

| Projet | Contexte | Stack |
| --- | --- | --- |
| **Mahana Connect** | Stage Camping Mahana ★★★★ (2026) – application de gestion opérationnelle en production (15 utilisateurs, 50+ hébergements) | Node.js, Express, PostgreSQL, PWA, JWT, API REST |
| **C15 TOUR** | Projet d'étude Sup de Vinci (2025 – 2026) – plateforme de gestion de convois livrée à un client réel | React, TypeScript, Spring Boot, PostgreSQL, Docker |
| **Carbon Trackers** | Hackathon 2026 – suivi d'empreinte carbone | React, Next.js, JavaScript |
| **Gestion de tâches – Cabinet d'avocat** | Projet académique Nantes Université (2025) | PHP, Symfony, PostgreSQL, UML |
| **TaskBoard** | Projet personnel – Kanban full stack ([GitHub](https://github.com/Dreyves-coder/taskboard)) | React, Node.js, Express, MySQL, JWT |
| **Plateforme Kinlii** | Stage Kinlii (2025) – site santé & parentalité | WordPress, Elementor, SEO |
| **App de suivi de projets** | Stage Agence DEBORD (2024) – outil interne | PHP, MySQL, JavaScript, Bootstrap |
| **Tableaux de bord Power BI** | Stage Atelier Perrault (2023) – dashboards RH, Production, Achats | Power BI, Microsoft Dynamics, SQL |

> Le code de Mahana Connect et de C15 TOUR est confidentiel (projets entreprise / client).

## 🛠️ Technologies

- React 18
- CSS3 (animations, grid, flexbox)
- react-icons (Lucide, Simple Icons)
- Google Fonts (Inter)

## ✏️ Mettre à jour le contenu

- **CV** : remplacer `public/CV_Dreyves_Doukanda.pdf` (garder le même nom)
- **Projets** : tableau `PROJECTS` dans `src/components/Projects/Projects.jsx` (`featured: true` pour un projet phare)
- **Expériences / formations** : `src/components/Experience/Experience.jsx`
- **Compétences** : `src/components/Skills/Skills.jsx`
- **Nouvelle technologie** : ajouter son logo et sa couleur dans `src/data/tech.js`
- **Couleur d'une icône** : champ `color` de l'élément (projets, informations clés, catégories, liens de contact) ; la pastille prend automatiquement une teinte assortie

## 🚀 Lancer le projet

```bash
npm install
npm start
```

## 📦 Build pour la production

```bash
npm run build
```

## 🌐 Déploiement (Vercel)

```bash
npm install -g vercel
vercel
```

## 🌍 En ligne

[portfolio-rfzr.vercel.app](https://portfolio-rfzr.vercel.app)

## 👤 Contact

- **GitHub** : [@Dreyves-coder](https://github.com/Dreyves-coder)
- **LinkedIn** : [dreyves-doukanda](https://linkedin.com/in/dreyves-doukanda)
- **Email** : [mambouenidreyves@gmail.com](mailto:mambouenidreyves@gmail.com)
