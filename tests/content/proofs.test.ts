import { describe, expect, it } from 'vitest'
import { COMPETENCES } from '~/data/competences'
import { PROJECTS } from '~/data/projects'
import { PROOFS } from '~/data/proofs'

const TRACK_PROOF_COUNT = 2

describe('les six compétences', () => {
    it('sont toutes présentes, dont trois de parcours', () => {
        expect(COMPETENCES).toHaveLength(6)
        expect(COMPETENCES.filter(({ isTrack }) => isTrack).map(({ verb }) => verb)).toEqual(['Réaliser', 'Optimiser', 'Collaborer'])
    })

    it.each(COMPETENCES)('$verb a ses illustrations et trois étapes de progression', ({ isTrack, key, progression }) => {
        const proofCount = PROOFS.filter(({ competence }) => competence === key).length
        expect(proofCount).toBeGreaterThanOrEqual(isTrack ? TRACK_PROOF_COUNT : 1)
        expect(progression).toHaveLength(3)
    })

    it.each(COMPETENCES)('$verb ne renvoie que vers des illustrations qui existent', ({ abilities }) => {
        const slugs = PROOFS.map(({ slug }) => slug)
        abilities.flatMap(({ proofSlug }) => proofSlug ?? []).forEach((slug) => expect(slugs).toContain(slug))
    })
})

describe('les illustrations', () => {
    it('ont chacune une adresse unique', () => {
        expect(new Set(PROOFS.map(({ slug }) => slug)).size).toBe(PROOFS.length)
    })

    it.each(PROOFS)('« $title » suit la méthode STAR jusqu’au recul', ({ contribution, reflection, star }) => {
        const texts = [star.situation, star.task, star.action, star.result, contribution, reflection]
        texts.forEach((text) => expect(text.trim().length).toBeGreaterThan(30))
    })

    it.each(PROOFS)('« $title » appartient à un projet connu et ne répète pas sa compétence', ({ competence, otherCompetences, project }) => {
        expect(PROJECTS.map(({ key }) => key)).toContain(project)
        expect(otherCompetences).not.toContain(competence)
    })
})
