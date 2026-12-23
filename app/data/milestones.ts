import ferticommImage from '~/assets/images/captures/ferticomm-commande.webp'
import fertimobileImage from '~/assets/images/captures/fertimobile-carte.webp'
import snakeImage from '~/assets/images/captures/snake.webp'
import type { IMilestone } from '~/types/content'

export const MILESTONES: IMilestone[] = [
    { image: snakeImage, imageAlt: 'Le jeu Snake dans un terminal, dessiné avec des caractères', lesson: 'Découper un problème, écrire une version, la tester, puis passer à la suivante.', title: 'Snake, en langage C', year: '2024' },
    { lesson: 'Modéliser avant de coder : 13 tables et leurs règles, puis une première chaîne Docker.', title: 'Bases de données et conteneurs', year: '2025' },
    { image: ferticommImage, imageAlt: 'Écran de commande de Ferticomm avec des données fictives', lesson: 'Vue, Nuxt et Laravel en situation réelle, avec des collègues qui relisent chaque ligne.', title: 'Alternance chez Cooperl, puis Ferticomm', year: '2025' },
    { lesson: 'Lire une base DB2 historique et réunir deux générations de commandes dans une requête.', title: 'API Java et SQL', year: '2026' },
    { image: fertimobileImage, imageAlt: 'Fiche d’un article dans Fertimobile, avec sa progression et des données fictives', lesson: 'Porter une application de la spécification au guide de l’opérateur.', title: 'Fertimobile', year: '2026' },
    { lesson: 'Écrire moins de code moi-même, et en contrôler davantage.', title: 'Développer avec l’IA', year: '2026' }
]
