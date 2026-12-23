import { CompetenceEnum, OriginEnum, ProjectEnum } from '~/types/content'
import type { IProject } from '~/types/content'

export const PROJECTS: IProject[] = [
    { description: 'Chargement des camions par scan de codes-barres', key: ProjectEnum.FERTIMOBILE, name: 'Fertimobile', origin: OriginEnum.COOPERL, period: '2026' },
    { description: 'Commandes, clients et stock des commerciaux', key: ProjectEnum.FERTICOMM, name: 'Ferticomm', origin: OriginEnum.COOPERL, period: '2025 – 2026' },
    { description: 'Services web entre la base DB2 et les applications', key: ProjectEnum.API_JAVA, name: 'API Java', origin: OriginEnum.COOPERL, period: '2025 – 2026' },
    { description: 'Compteur de points pour téléphone, avec l’IA', key: ProjectEnum.SKYPOINT, name: 'Skypoint', origin: OriginEnum.PERSONAL, period: '2026', url: 'https://tibus29.github.io/skypoint/' },
    { description: 'Tableau de données transformé en PDF, en binôme', key: ProjectEnum.DOCKER, name: 'Chaîne Docker', origin: OriginEnum.IUT, period: '2024 – 2025', startingPointOf: CompetenceEnum.ADMINISTRER },
    { description: 'Modélisation de championnats de football', key: ProjectEnum.DATABASE, name: 'Base de tournois', origin: OriginEnum.IUT, period: '2024 – 2025', startingPointOf: CompetenceEnum.GERER },
    { description: 'Algorithme de classement, en équipe', key: ProjectEnum.KNN, name: 'Plus proches voisins', origin: OriginEnum.IUT, period: '2024 – 2025', startingPointOf: CompetenceEnum.OPTIMISER },
    { description: 'Jeu en langage C, en quatre versions', key: ProjectEnum.SNAKE, name: 'Snake', origin: OriginEnum.IUT, period: '2024', startingPointOf: CompetenceEnum.REALISER, url: 'https://github.com/Tibus29/Snake' }
]
