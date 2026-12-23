import type { CompetenceEnum, IProof } from '~/types/content'

export enum AppRouteEnum {
    CAREER = 'parcours',
    COMPETENCE = 'competences-competence',
    HOME = 'index',
    LEGAL = 'mentions-legales',
    METHODS = 'avec-et-sans-ia',
    PROOF = 'competences-competence-proof'
}

export const COMPETENCES_ANCHOR = '#competences'
export const CONTACT_ANCHOR = '#contact'

export const getCompetenceRoute = (competence: CompetenceEnum) => ({
    name: AppRouteEnum.COMPETENCE,
    params: { competence }
})

export const getProofRoute = ({ competence, slug }: Pick<IProof, 'competence' | 'slug'>) => ({
    name: AppRouteEnum.PROOF,
    params: { competence, proof: slug }
})
