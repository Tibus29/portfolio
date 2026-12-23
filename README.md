# Portfolio de Thélio Bleuzen

Portfolio de compétences du BUT Informatique (parcours A), en ligne sur <https://tibus29.github.io/portfolio/>.

Une page par compétence, puis une page par illustration, racontée avec la méthode STAR.

## Lancer le site

Il faut Node 24 (`nvm use` lit la version dans `.nvmrc`).

```bash
npm install
npm run dev
```

Le site s'ouvre sur <http://localhost:3000/portfolio/>.

## Modifier le contenu

Tous les textes sont dans `app/data`, sans toucher aux composants.

| Fichier | Contenu |
| --- | --- |
| `proofs.ts` | Les illustrations : situation, tâche, action, résultat, recul |
| `competences.ts` | Les six compétences, leurs traces et leur progression |
| `projects.ts` | Le tableau des projets |
| `milestones.ts` | La frise de l'accueil |
| `methods.ts` | La page « À la main, avec l'IA » |
| `site.ts` | Contact, CV et étapes du parcours |

Le CV est indisponible pour le moment : « Mon CV » affiche une notification. Pour le proposer, déposer le fichier dans `public` et indiquer son nom dans `resumeFile`, dans `site.ts` : le téléchargement revient tout seul.

La couleur d'accent est définie par `--color-accent` dans `app/assets/css/main.css`, et par `SCENE_COLORS` dans `app/components/home/hero/index.vue` pour l'effet du portrait.

## Vérifier et publier

```bash
npm run lint
npm run typecheck
npm run test:content
npm run build
npm run test:e2e
```

Chaque envoi sur `main` lance ces contrôles, puis publie le site sur GitHub Pages. Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions ».

## Outils

Nuxt 4, Vue 3, TypeScript, Tailwind CSS 4, GSAP, Lenis et WebGL 2. Polices Mona Sans et Gloock.
