import { CompetenceEnum, OriginEnum } from '~/types/content'
import type { ICompetence } from '~/types/content'

export const COMPETENCES: ICompetence[] = [
    {
        abilities: [
            { label: 'Partir d’un besoin métier et en faire un écran', proofSlug: 'un-ecran-de-commande-qui-suit-les-demandes' },
            { label: 'Relier l’écran, le serveur et la base de données', proofSlug: 'une-commande-plusieurs-chargements' },
            { label: 'Adapter une application à son support : ordinateur, téléphone, terminal', proofSlug: 'integrer-le-travail-des-autres' },
            { label: 'Réorganiser un code devenu trop long' }
        ],
        isTrack: true,
        key: CompetenceEnum.REALISER,
        nextStep: 'Écrire les tests automatiques en même temps que le code, et non après.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'Le fichier qui gère le scan de Fertimobile est passé de 561 à 226 lignes en une semaine, en octobre 2026, sans changer ce que voit l’opérateur.', title: 'Un module de scan allégé' },
            { origin: OriginEnum.PERSONAL, text: 'Un compteur de points pour le jeu Skyjo, installable sur téléphone et utilisable sans réseau. Développé avec un assistant IA en septembre 2026.', title: 'Skypoint' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'Quatre versions d’un jeu en langage C, chacune avec son cahier de tests.', title: 'Snake' },
            { stage: 'BUT 2', text: 'Ma première application web professionnelle, commencée deux semaines après avoir découvert Vue et Nuxt.', title: 'Ferticomm' },
            { stage: 'BUT 3', text: 'L’écran, le serveur et l’API Java : je relie toutes les couches moi-même.', title: 'Fertimobile' }
        ],
        promise: 'Construire une application, du besoin à l’écran.',
        summary: 'Je développe des applications web et mobiles avec Vue, Nuxt, Laravel et Java. Chez Cooperl, j’ai pris deux applications destinées aux équipes de Fertival dès leur premier jour, et je les fais évoluer depuis.',
        verb: 'Réaliser'
    },
    {
        abilities: [
            { label: 'Repérer un traitement dont le coût explose avec la quantité de données', proofSlug: '65-demandes-de-prix-ramenees-a-10' },
            { label: 'Ne traiter et n’envoyer que ce qui a changé', proofSlug: 'n-envoyer-que-ce-qui-a-change' },
            { label: 'Compter avant de corriger, puis compter à nouveau', proofSlug: '65-demandes-de-prix-ramenees-a-10' },
            { isAboutMethods: true, label: 'Améliorer ma propre façon de travailler' }
        ],
        isTrack: true,
        key: CompetenceEnum.OPTIMISER,
        nextStep: 'Mesurer les temps de réponse en conditions réelles, avant et après chaque optimisation.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'Dans Fertimobile, chaque scan est sauvegardé en arrière-plan : en mode rafale, l’opérateur n’attend plus la réponse du serveur.', title: 'Une sauvegarde qui ne ralentit pas' },
            { origin: OriginEnum.COOPERL, text: 'Pour les gestionnaires, c’est la base de données qui additionne les chiffres mois par mois, plutôt que l’application qui charge toutes les factures. Réalisé avec un assistant IA.', title: 'Des totaux calculés au bon endroit' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'Je programme un algorithme de classement et je compare trois façons de mesurer une distance, sans encore évaluer la qualité du résultat.', title: 'Plus proches voisins' },
            { stage: 'BUT 2', text: 'Je compte les demandes envoyées au serveur et je supprime celles qui ne servent à rien.', title: 'Ferticomm' },
            { stage: 'BUT 3', text: 'Je développe un service qui ne transmet que ce qui a changé depuis le dernier appel.', title: 'API Java' }
        ],
        promise: 'Compter, comprendre, puis alléger.',
        summary: 'Avant d’accélérer quoi que ce soit, je cherche ce qui coûte cher et pourquoi. Les gains les plus nets viennent souvent d’un travail inutile qu’on arrête de faire.',
        verb: 'Optimiser'
    },
    {
        abilities: [
            { label: 'Concevoir des droits d’accès clairs pour ceux qui les attribuent', proofSlug: 'des-droits-d-acces-page-par-page' },
            { label: 'Passer un réglage en recette avant la production', proofSlug: 'des-droits-d-acces-page-par-page' },
            { label: 'Publier une version et suivre le résultat' }
        ],
        isTrack: false,
        key: CompetenceEnum.ADMINISTRER,
        nextStep: 'Construire moi-même une chaîne de livraison complète, au lieu d’utiliser celle de l’entreprise.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'J’ai lancé 26 des 32 versions de Ferticomm avec Jenkins, l’outil de livraison de l’entreprise.', title: 'Des versions publiées régulièrement' },
            { origin: OriginEnum.COOPERL, text: 'Montée de version des bibliothèques de connexion d’un portail client, en trois étapes séparées. Réalisée avec un assistant IA en décembre 2026.', title: 'Une mise à niveau sans surprise' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'À deux, une chaîne Docker qui transforme un tableau de données en document PDF.', title: 'SAÉ 1.03' },
            { stage: 'BUT 2', text: 'J’utilise au quotidien l’environnement Docker et la chaîne de livraison de l’entreprise.', title: 'Premières versions' },
            { stage: 'BUT 3', text: 'Je conçois des droits d’accès et je les suis jusqu’à leur mise en place.', title: 'Rôles de Ferticomm' }
        ],
        promise: 'Mettre à disposition, protéger, livrer.',
        summary: 'Je ne gère pas les serveurs de l’entreprise, mais je prépare ce qui permet à mes applications d’y vivre : des droits d’accès, des réglages et des versions.',
        verb: 'Administrer'
    },
    {
        abilities: [
            { label: 'Réunir des données qui n’ont pas la même forme', proofSlug: 'deux-generations-de-commandes-une-seule-liste' },
            { label: 'Écrire des requêtes SQL justes sur une base ancienne', proofSlug: 'deux-generations-de-commandes-une-seule-liste' },
            { label: 'Garder une base cohérente quand une étape échoue' }
        ],
        isTrack: false,
        key: CompetenceEnum.GERER,
        nextStep: 'Concevoir la structure d’une base utilisée en entreprise, et pas seulement l’interroger.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'Pour chaque client et chaque article, retrouver dans tout l’historique le dernier tarif déjà applicable. Ma première requête en oubliait, je l’ai corrigée avant la mise à disposition.', title: 'Le bon tarif à la bonne date' },
            { origin: OriginEnum.COOPERL, text: 'Dans Fertimobile, les quantités sont écrites en une seule fois. Si le logiciel de gestion refuse la commande, elles sont retirées et l’opérateur peut réessayer.', title: 'Valider sans laisser de données fausses' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'Modéliser des championnats : 13 tables, et des règles qui empêchent les incohérences.', title: 'Tournois de football' },
            { stage: 'BUT 2', text: 'Mes premières requêtes sur la base DB2 de l’entreprise, avec ses formats d’une autre époque.', title: 'API Java' },
            { stage: 'BUT 3', text: 'Quantités restantes, extractions par différence : la requête répond à une vraie question de terrain.', title: 'Fertimobile' }
        ],
        promise: 'Faire parler des données qui ne se ressemblent pas.',
        summary: 'La plupart des écrans que je développe reposent sur une base DB2 historique. J’ai appris à la lire, à la relier et à en tirer des réponses fiables.',
        verb: 'Gérer'
    },
    {
        abilities: [
            { label: 'Présenter une application, recueillir les retours et les découper', proofSlug: '20-retours-de-presentation-livres' },
            { label: 'M’adapter quand le besoin change', proofSlug: 'un-ecran-de-commande-qui-suit-les-demandes' },
            { label: 'Décrire une application avant de la coder' }
        ],
        isTrack: false,
        key: CompetenceEnum.CONDUIRE,
        nextStep: 'Faire valider chaque livraison par la personne qui l’a demandée, et en garder la trace.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'Pour Fertimobile, une spécification de 124 lignes a précédé les premiers écrans de chargement. Un guide pas à pas pour l’opérateur, rédigé avec un assistant IA et vérifié par moi, ferme la boucle.', title: 'De la spécification au guide' },
            { origin: OriginEnum.COOPERL, text: 'Que faire si l’opérateur charge plus que la commande ? D’abord bloqué, le dépassement est devenu un simple avertissement dans la même journée.', title: 'Bloquer ou avertir' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'Un projet découpé en quatre versions datées, testées l’une après l’autre.', title: 'Snake' },
            { stage: 'BUT 2', text: 'J’avance par tickets et par petites demandes de fusion.', title: 'Ferticomm' },
            { stage: 'BUT 3', text: 'Je présente mes applications, je recueille les retours, je découpe et je livre.', title: 'Retours de présentation' }
        ],
        promise: 'Écouter, découper, livrer.',
        summary: 'Un besoin arrive rarement complet. Je note, je découpe en petits lots, je livre et je recommence, parce que la demande change en voyant le résultat.',
        verb: 'Conduire'
    },
    {
        abilities: [
            { label: 'Intégrer le code d’un collègue et résoudre un conflit', proofSlug: 'integrer-le-travail-des-autres' },
            { label: 'Recevoir une remarque et en tirer une règle', proofSlug: '24-corrections-apres-relecture' },
            { label: 'Travailler par tickets, branches et demandes de fusion', proofSlug: '24-corrections-apres-relecture' },
            { isAboutMethods: true, label: 'Me former et faire évoluer ma méthode' }
        ],
        isTrack: true,
        key: CompetenceEnum.COLLABORER,
        nextStep: 'Relire à mon tour le code des autres, et présenter ma veille à l’équipe.',
        otherTraces: [
            { origin: OriginEnum.COOPERL, text: 'En août 2026, j’ai rejoint deux jours une autre équipe pour calculer les places restantes dans un camion, où une truie compte pour deux porcs.', title: 'Un renfort de deux jours' },
            { origin: OriginEnum.COOPERL, text: 'Depuis décembre 2026, mes modifications des API passent d’abord par l’environnement de test, puis par la branche principale.', title: 'La recette d’abord' }
        ],
        progression: [
            { stage: 'BUT 1', text: 'Des projets en binôme et en groupe, sans vraie méthode pour partager le code.', title: 'Premiers projets d’équipe' },
            { stage: 'BUT 2', text: 'Mes demandes de fusion sont relues, et je corrige.', title: 'Ferticomm et API Java' },
            { stage: 'BUT 3', text: 'J’écris les conventions d’un projet et j’intègre le travail des autres.', title: 'Fertimobile' }
        ],
        promise: 'Avancer à plusieurs sans se gêner.',
        summary: 'Mes projets se font à plusieurs : des collègues relisent mon code, écrivent une partie du serveur ou développent une pièce dont j’ai besoin. J’ai appris à en faire une force.',
        verb: 'Collaborer'
    }
]
