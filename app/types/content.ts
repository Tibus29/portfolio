export enum CompetenceEnum {
    ADMINISTRER = 'administrer',
    COLLABORER = 'collaborer',
    CONDUIRE = 'conduire',
    GERER = 'gerer',
    OPTIMISER = 'optimiser',
    REALISER = 'realiser'
}

export enum ProjectEnum {
    API_JAVA = 'api-java',
    DATABASE = 'base-tournois',
    DOCKER = 'chaine-docker',
    FERTICOMM = 'ferticomm',
    FERTIMOBILE = 'fertimobile',
    KNN = 'plus-proches-voisins',
    SKYPOINT = 'skypoint',
    SNAKE = 'snake'
}

export enum OriginEnum {
    COOPERL = 'Cooperl',
    IUT = 'IUT',
    PERSONAL = 'Projet personnel'
}

export enum MethodEnum {
    ASSISTED = 'Avec l’IA',
    HAND_MADE = 'À la main'
}

export enum ProofFigureEnum {
    ACCESS_RIGHTS = 'access-rights',
    BRANCHES = 'branches',
    DELTA = 'delta',
    FEEDBACK = 'feedback',
    LOADING = 'loading',
    MERGED_ORDERS = 'merged-orders',
    ORDER_FORM = 'order-form',
    PRICE_REQUESTS = 'price-requests',
    REVIEW = 'review'
}

export interface IStar {
    action: string
    result: string
    situation: string
    task: string
}

export interface IProof {
    competence: CompetenceEnum
    contribution: string
    figure: ProofFigureEnum
    method: MethodEnum
    otherCompetences: CompetenceEnum[]
    period: string
    project: ProjectEnum
    reflection: string
    slug: string
    star: IStar
    summary: string
    title: string
    tools: string[]
}

export interface IAbility {
    label: string
    // Vrai quand la page « À la main, avec l’IA » en parle
    isAboutMethods?: boolean
    proofSlug?: string
}

export interface ITrace {
    origin: OriginEnum
    text: string
    title: string
}

export interface IProgressionStep {
    stage: string
    text: string
    title: string
}

export interface ICompetence {
    abilities: IAbility[]
    isTrack: boolean
    key: CompetenceEnum
    nextStep: string
    otherTraces: ITrace[]
    progression: IProgressionStep[]
    promise: string
    summary: string
    verb: string
}

export interface IProject {
    description: string
    key: ProjectEnum
    name: string
    origin: OriginEnum
    period: string
    startingPointOf?: CompetenceEnum
    url?: string
}

export interface ICareerStep {
    period: string
    text: string
    title: string
}

export interface IMilestone {
    image?: string
    imageAlt?: string
    lesson: string
    title: string
    year: string
}
