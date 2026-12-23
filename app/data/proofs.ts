import { CompetenceEnum, MethodEnum, ProjectEnum, ProofFigureEnum } from '~/types/content'
import type { IProof } from '~/types/content'

export const PROOFS: IProof[] = [
    {
        competence: CompetenceEnum.REALISER,
        contribution: 'Développeur principal de l’application : l’écran, le serveur et le service web Java. La lecture des codes-barres par le terminal est l’œuvre d’un collègue.',
        figure: ProofFigureEnum.LOADING,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.GERER],
        period: 'Octobre 2026',
        project: ProjectEnum.FERTIMOBILE,
        reflection: 'Je n’ai pas écrit de test automatique pour ces calculs. Les cas limites, comme un même lot chargé en deux fois, méritent des tests plutôt qu’une vérification à la main.',
        slug: 'une-commande-plusieurs-chargements',
        star: {
            action: 'J’ai fait le changement de bout en bout. Dans l’API Java, une requête SQL additionne les quantités déjà chargées pour chaque ligne et calcule le reste. Dans l’application, chaque article affiche ce qui est déjà parti, la barre de progression compte les deux, et un article terminé est grisé. Quand tout est chargé, le bouton propose directement de valider avec le bon de livraison.',
            result: 'La première version est née en une matinée, de l’API à l’écran, puis je l’ai complétée les jours suivants. Elle est sortie dans la version 0.1.0, le 21 octobre 2026.',
            situation: 'Les opérateurs de Fertival, la marque d’engrais de Cooperl, chargent les camions avec Fertimobile. Ce sont eux qui ont demandé à pouvoir charger un camion en plusieurs fois. Ce cas est rare, mais une grosse commande est très souvent divisée en plusieurs chargements. Or l’écran affichait toujours la quantité commandée au départ.',
            task: 'Montrer à l’opérateur ce qu’il lui reste réellement à charger, article par article.'
        },
        summary: 'Afficher ce qui reste vraiment à charger, de la requête SQL jusqu’à l’écran de l’opérateur.',
        title: 'Une commande, plusieurs chargements',
        tools: ['Nuxt', 'TypeScript', 'Laravel', 'Java Spring', 'SQL DB2']
    },
    {
        competence: CompetenceEnum.REALISER,
        contribution: 'J’ai conçu et écrit l’écran. Un collègue a réalisé le service de prix et l’enregistrement côté serveur.',
        figure: ProofFigureEnum.ORDER_FORM,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.CONDUIRE],
        period: 'Janvier à juillet 2026',
        project: ProjectEnum.FERTICOMM,
        reflection: 'J’aurais gagné du temps en faisant valider une maquette de la quantité gratuite avant de coder. J’ai appris à poser plus de questions au départ.',
        slug: 'un-ecran-de-commande-qui-suit-les-demandes',
        star: {
            action: 'J’ai livré une première version en janvier : le client, les lignes, le total. J’ai ensuite ajouté par étapes le client facturé, le poids des produits en vrac, les brouillons, le mode de livraison et un récapitulatif avant l’envoi. La quantité gratuite a changé plusieurs fois : d’abord des boutons plus et moins, puis un motif obligatoire, enfin une saisie au clavier avec des limites claires.',
            result: 'Un commercial peut préparer sa commande, la garder en brouillon, la vérifier, puis l’envoyer à l’administration des ventes. Sur les 356 lignes du fichier central de l’écran, 351 sont de moi.',
            situation: 'Jusque-là, un commercial allait voir l’éleveur, notait ses besoins, puis appelait l’administration des ventes, qui saisissait la commande à la main dans l’IBM i, le système historique de l’entreprise. Dans Ferticomm, le bouton « Nouvelle commande » existait, mais il ne menait encore nulle part.',
            task: 'Permettre au commercial de saisir lui-même sa commande, puis faire évoluer l’écran au rythme des demandes, sans jamais fausser le calcul des prix.'
        },
        summary: 'Construire la saisie de commande de Ferticomm, puis l’adapter à des demandes qui changent.',
        title: 'Un écran de commande qui suit les demandes',
        tools: ['Nuxt', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Laravel']
    },
    {
        competence: CompetenceEnum.OPTIMISER,
        contribution: 'J’avais écrit la première version, trop gourmande, et j’ai écrit la correction.',
        figure: ProofFigureEnum.PRICE_REQUESTS,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.REALISER],
        period: 'Mars 2026',
        project: ProjectEnum.FERTICOMM,
        reflection: 'J’ai repéré le problème parce que l’écran ralentissait. Aujourd’hui, je regarderais l’onglet réseau dès la première version, avant que la lenteur se voie.',
        slug: '65-demandes-de-prix-ramenees-a-10',
        star: {
            action: 'J’ai cherché à quels moments un prix peut vraiment changer : quand on ajoute un produit, et quand on change de client. J’ai retiré le recalcul général à chaque ajout, et je l’ai gardé uniquement pour le changement de client.',
            result: 'Pour une commande de 10 produits, l’écran envoie 10 demandes au lieu de 65. Le nombre de demandes ne grandit plus avec le carré du nombre de produits, mais au même rythme que lui.',
            situation: 'Dans Ferticomm, créer une commande ralentissait l’application. L’onglet réseau du navigateur montrait un grand nombre d’appels : chaque produit ajouté redemandait au serveur le prix de toutes les lignes déjà présentes.',
            task: 'Garder des prix justes tout en supprimant les demandes inutiles.'
        },
        summary: 'Repérer un calcul qui explose avec la taille de la commande, et le rendre proportionnel.',
        title: '65 demandes de prix ramenées à 10',
        tools: ['Vue 3', 'TypeScript', 'Onglet réseau du navigateur']
    },
    {
        competence: CompetenceEnum.OPTIMISER,
        contribution: 'J’ai développé le service et ses requêtes. Je ne l’ai pas conçu : les trois modes étaient décrits dans le ticket Jira. Un collègue l’a ensuite rangé dans la nouvelle organisation du projet et a écrit les tests.',
        figure: ProofFigureEnum.DELTA,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.GERER],
        period: 'Octobre 2026',
        project: ProjectEnum.API_JAVA,
        reflection: 'Le gain n’est pas encore chiffré : il faudrait comparer un envoi complet et un envoi par différence. Il reste aussi à prévoir le cas d’un article modifié pendant l’appel.',
        slug: 'n-envoyer-que-ce-qui-a-change',
        star: {
            action: 'À partir du ticket, j’ai développé un service web avec trois modes : un seul article, tous les articles, ou seulement les différences. Le service retient la date du dernier appel, ne sélectionne que les articles modifiés depuis, puis enregistre le nouvel appel. Les valeurs reçues sont transmises à part du texte SQL, avec des requêtes préparées.',
            result: 'Le partenaire utilise le service. Il peut ajouter et modifier par différence ce qu’il a déjà en base, au lieu de tout remplacer. Les trois modes ont été livrés en deux jours, fin octobre 2026.',
            situation: 'Un partenaire extérieur récupère la liste des articles de la coopérative. Tout renvoyer à chaque appel l’obligeait à annuler et remplacer l’ensemble, même quand seuls quelques articles avaient changé.',
            task: 'Lui permettre de ne recevoir que les articles ajoutés ou modifiés depuis son dernier appel.'
        },
        summary: 'Remplacer un envoi complet par un envoi des seules différences.',
        title: 'N’envoyer que ce qui a changé',
        tools: ['Java Spring', 'SQL DB2', 'Requêtes préparées']
    },
    {
        competence: CompetenceEnum.ADMINISTRER,
        contribution: 'Conception des droits, configuration et interface, avec l’aide d’un assistant IA. Keycloak, les serveurs et la chaîne de livraison sont gérés par l’équipe DevOps.',
        figure: ProofFigureEnum.ACCESS_RIGHTS,
        method: MethodEnum.ASSISTED,
        otherCompetences: [CompetenceEnum.CONDUIRE],
        period: 'Novembre et décembre 2026',
        project: ProjectEnum.FERTICOMM,
        reflection: 'Ma première solution remplaçait une classe de la bibliothèque interne. Le lendemain, j’ai préféré une version plus récente qui fait la même chose avec un simple réglage : moins de code à maintenir.',
        slug: 'des-droits-d-acces-page-par-page',
        star: {
            action: 'J’ai créé un rôle par page, un rôle pour la prise de commande et un rôle tableau de bord, puis un rôle gestionnaire composé de tous les autres. Le menu, les raccourcis et les pages s’adaptent à ces rôles. J’ai enfin proposé à l’équipe DevOps le réglage qui donne les bons droits à chaque nouveau compte, d’abord en recette, puis en production.',
            result: 'Les six demandes du métier sur les droits ont été livrées en quatre versions, entre le 24 novembre et le 15 décembre 2026. Elles sont en production.',
            situation: 'Ferticomm ne distinguait que quelques profils généraux. Le métier a demandé un droit par page, des libellés plus clairs et un profil gestionnaire qui regroupe tout.',
            task: 'Concevoir ces droits dans Keycloak, l’outil de connexion de l’entreprise, et y adapter l’application.'
        },
        summary: 'Concevoir des droits fins dans Keycloak et les suivre jusqu’au déploiement.',
        title: 'Des droits d’accès page par page',
        tools: ['Keycloak', 'Docker', 'Nuxt', 'Laravel']
    },
    {
        competence: CompetenceEnum.GERER,
        contribution: 'J’ai écrit la requête et le service. Un collègue a ensuite déplacé les filtres et ajouté le calcul de l’étape d’avancement.',
        figure: ProofFigureEnum.MERGED_ORDERS,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.REALISER],
        period: 'Mars et avril 2026',
        project: ProjectEnum.API_JAVA,
        reflection: 'Dans ma première version, le client livré et le client facturé étaient inversés pour les anciennes commandes : un UNION associe les colonnes par leur position, pas par leur nom. Je l’ai corrigé un mois plus tard. Une requête peut s’exécuter sans erreur et donner un résultat faux.',
        slug: 'deux-generations-de-commandes-une-seule-liste',
        star: {
            action: 'J’ai écrit une requête en deux parties réunies par un UNION, chacune traduite vers un modèle commun. J’ai converti les dates stockées comme des nombres en vraies dates, remplacé les fausses valeurs par une absence de valeur, et calculé le prix selon le conditionnement.',
            result: 'Ferticomm affiche les deux générations de commandes dans un seul tableau, avec un seul appel.',
            situation: 'Les commandes d’engrais vivent à deux endroits : les anciennes dans une table historique de la base DB2, les nouvelles dans les tables de Ferticomm. Ni les colonnes, ni les statuts, ni même les dates n’ont la même forme.',
            task: 'Renvoyer toutes les commandes en une seule liste, avec les mêmes filtres par client, par commercial et par date.'
        },
        summary: 'Réunir dans une requête SQL deux mondes qui ne parlent pas la même langue.',
        title: 'Deux générations de commandes, une seule liste',
        tools: ['SQL DB2', 'Java Spring', 'Swagger']
    },
    {
        competence: CompetenceEnum.CONDUIRE,
        contribution: 'Présentation de Ferticomm, suivi des demandes, développement avec l’aide d’un assistant IA, mise à disposition des versions. L’assistant a rédigé les guides, sous ma supervision.',
        figure: ProofFigureEnum.FEEDBACK,
        method: MethodEnum.ASSISTED,
        otherCompetences: [CompetenceEnum.REALISER, CompetenceEnum.COLLABORER],
        period: 'Novembre et décembre 2026',
        project: ProjectEnum.FERTICOMM,
        reflection: 'Je n’ai pas noté qui demandait quoi, ni fait valider chaque livraison par écrit. C’est ce que j’ajouterais à ma liste la prochaine fois.',
        slug: '20-retours-de-presentation-livres',
        star: {
            action: 'J’ai tenu la liste à jour, regroupé les demandes en petits lots et publié une version après presque chaque lot. Le 24 novembre, six retours ont été développés dans la même journée. Deux guides illustrés complètent les applications, un pour les gestionnaires et un pour les opérateurs : je les ai fait rédiger par un assistant IA, en supervisant son travail et en vérifiant les informations.',
            result: '20 demandes livrées entre le 24 novembre et le 17 décembre 2026. Les autres restent notées, pour ne pas les perdre.',
            situation: 'J’ai présenté Ferticomm à des commerciaux, au responsable qualité de l’usine et à deux directeurs commerciaux. Pour Fertimobile, nous sommes allés montrer l’application aux personnes qui chargent les camions, pour avoir leurs retours directement. Il en est sorti une longue liste : colonnes manquantes, règle de stock à revoir, droits par page, statistiques, guide d’utilisation.',
            task: 'Comprendre chaque demande, la traduire en modification précise, la livrer, et garder une trace de ce qui reste à faire.'
        },
        summary: 'Transformer une liste de remarques en versions livrées, lot par lot.',
        title: '20 retours de présentation livrés',
        tools: ['Jira', 'GitLab', 'Jenkins', 'Nuxt', 'Laravel']
    },
    {
        competence: CompetenceEnum.COLLABORER,
        contribution: 'L’intégration et le nettoyage. La lecture par le terminal est de mon collègue, et le lecteur par caméra venait d’une autre application de l’entreprise.',
        figure: ProofFigureEnum.BRANCHES,
        method: MethodEnum.ASSISTED,
        otherCompetences: [CompetenceEnum.REALISER, CompetenceEnum.CONDUIRE],
        period: 'Novembre 2026',
        project: ProjectEnum.FERTIMOBILE,
        reflection: 'J’ai retiré la caméra avant de récupérer la branche principale. Dans l’ordre inverse, il n’y aurait pas eu de conflit : mieux vaut se mettre à jour d’abord, et modifier ensuite.',
        slug: 'integrer-le-travail-des-autres',
        star: {
            action: 'Un collègue a développé la lecture par le terminal, livrée dans la version 0.2.0. Dans ma branche, j’ai retiré tout ce qui concernait la caméra : composants, réglages et bibliothèque. Quand j’ai récupéré son travail, Git a signalé un conflit : il avait ajouté les réglages du lecteur à l’endroit même où je supprimais ceux de la caméra. J’ai gardé son ajout et ma suppression, et laissé la saisie manuelle en secours.',
            result: 'Un écran plus simple et une bibliothèque de moins à installer. Le tout est livré dans la version 0.2.1, le 24 novembre 2026.',
            situation: 'Je savais que la lecture des codes-barres se ferait un jour avec un terminal dédié. Mais au départ, nous n’avions que des téléphones classiques, et Fertimobile utilisait donc leur caméra. Puis nous avons reçu des terminaux équipés d’un lecteur.',
            task: 'Passer à ce nouveau matériel sans bloquer les autres évolutions, alors que nous étions deux à modifier les mêmes fichiers.'
        },
        summary: 'Relier mon travail à celui d’un collègue, sans perdre celui de l’un ni de l’autre.',
        title: 'Intégrer le travail des autres',
        tools: ['Git', 'GitLab', 'Nuxt']
    },
    {
        competence: CompetenceEnum.COLLABORER,
        contribution: 'Auteur du code et des corrections. Les remarques venaient de mes collègues.',
        figure: ProofFigureEnum.REVIEW,
        method: MethodEnum.HAND_MADE,
        otherCompetences: [CompetenceEnum.OPTIMISER],
        period: 'Novembre 2025 à février 2026',
        project: ProjectEnum.FERTICOMM,
        reflection: 'En simplifiant un filtre, j’avais perdu la gestion des majuscules, et le défaut est resté plusieurs mois. Depuis, je relis aussi ce que je retire.',
        slug: '24-corrections-apres-relecture',
        star: {
            action: 'J’ai répondu à chaque relecture par des commits dédiés : code répété à regrouper, condition inutile à retirer, conventions à suivre. Plus tard, sur Fertimobile, j’ai écrit ces règles dans le projet pour que tout le monde parte des mêmes.',
            result: '24 commits de correction entre novembre 2025 et février 2026. Fertimobile, lancé en juillet 2026, a eu ses conventions écrites dès sa première semaine.',
            situation: 'À mes débuts sur Ferticomm et sur l’API Java, mes collègues relisaient mes demandes de fusion et y laissaient des remarques.',
            task: 'Traiter chaque remarque, comprendre la convention derrière, et ne pas refaire la même erreur.'
        },
        summary: 'Recevoir des remarques, corriger, puis en tirer des règles partagées.',
        title: '24 corrections après relecture',
        tools: ['GitLab', 'Gitea', 'ESLint']
    }
]
