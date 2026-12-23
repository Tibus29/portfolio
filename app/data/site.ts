import type { ICareerStep } from '~/types/content'

export const SITE = {
    description: 'Portfolio de compétences de Thélio Bleuzen, étudiant en BUT 3 Informatique à Lannion et développeur en alternance chez Cooperl.',
    email: 'thelio.bleuzen@gmail.com',
    firstName: 'Thélio',
    githubUrl: 'https://github.com/Tibus29',
    lastName: 'Bleuzen',
    // Nom du CV placé dans public ; tant qu'il manque, « Mon CV » affiche une notification
    resumeFile: undefined as string | undefined
} as const

// De la plus récente à la plus ancienne : une formation se place au-dessus de l'année où elle a eu lieu
export const CAREER_STEPS: ICareerStep[] = [
    { period: 'Nov. 2026', text: 'Trois jours de formation, puis une méthode de travail écrite pour garder la main sur le code.', title: 'Développement assisté par l’IA' },
    { period: '2026 – 2027', text: 'Parcours A, réalisation d’applications, à l’IUT de Lannion. En alternance chez Cooperl.', title: 'BUT 3 Informatique' },
    { period: 'Oct. 2025', text: 'Une semaine pour apprendre les outils des interfaces web de l’entreprise.', title: 'Formations Vue 3 et Nuxt 4' },
    { period: '2025 – 2026', text: 'Trois semaines en entreprise, trois semaines en cours. Je découvre Vue, Nuxt, Laravel, Java et DB2.', title: 'BUT 2 et début de l’alternance' },
    { period: '2024 – 2025', text: 'Langage C, bases de données, Docker et premiers projets en équipe.', title: 'BUT 1 Informatique, Lannion' },
    { period: '2024', text: 'Spécialités mathématiques et NSI, au lycée de l’Elorn, à Landerneau.', title: 'Baccalauréat général' }
]
