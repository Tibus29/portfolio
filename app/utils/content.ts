import { COMPETENCES } from '~/data/competences'
import { PROJECTS } from '~/data/projects'
import { PROOFS } from '~/data/proofs'
import type { CompetenceEnum, ICompetence, IProject, IProof, ProjectEnum } from '~/types/content'

export const findCompetence = (key: string): ICompetence | undefined => COMPETENCES.find((competence) => competence.key === key)

export const findProof = (slug: string): IProof | undefined => PROOFS.find((proof) => proof.slug === slug)

export const findProject = (key: ProjectEnum): IProject | undefined => PROJECTS.find((project) => project.key === key)

export const getVerb = (key: CompetenceEnum): string => findCompetence(key)?.verb ?? key

export const getProofsOfCompetence = (key: CompetenceEnum): IProof[] => PROOFS.filter((proof) => proof.competence === key)

export const getProofsOfProject = (key: ProjectEnum): IProof[] => PROOFS.filter((proof) => proof.project === key)

// La liste boucle : après la dernière compétence, on revient à la première
export const getNextCompetence = (key: CompetenceEnum): ICompetence => {
    const index = COMPETENCES.findIndex((competence) => competence.key === key)
    return COMPETENCES[(index + 1) % COMPETENCES.length]!
}

export const getNextProof = (slug: string): IProof => {
    const index = PROOFS.findIndex((proof) => proof.slug === slug)
    return PROOFS[(index + 1) % PROOFS.length]!
}
