import { COMPETENCES } from '../../app/data/competences'
import { PROOFS } from '../../app/data/proofs'

export const PAGES = [
    '',
    'avec-et-sans-ia/',
    'parcours/',
    'mentions-legales/',
    ...COMPETENCES.map(({ key }) => `competences/${key}/`),
    ...PROOFS.map(({ competence, slug }) => `competences/${competence}/${slug}/`)
]
