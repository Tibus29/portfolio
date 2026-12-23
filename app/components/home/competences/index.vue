<script setup lang="ts">
import { COMPETENCES } from '~/data/competences'

const COLUMN_SHIFT_PX = 84

const sectionRef = useTemplateRef('section-ref')

const { startScene, stopScene } = useScene(sectionRef, (kit, root) => {
    revealTexts(kit, root)

    // Les colonnes arrivent décalées, puis s'alignent au défilement
    kit.gsap.matchMedia().add(DESKTOP_QUERY, () => {
        root.querySelectorAll<HTMLElement>('[data-card]').forEach((card, index) => {
            const column = index % 3
            if (column === 0) return
            kit.gsap.from(card, {
                ease: 'none',
                scrollTrigger: { end: 'center 55%', scrub: true, start: 'top bottom', trigger: root.querySelector('ul') },
                y: COLUMN_SHIFT_PX * column
            })
        })
    })
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        id="competences"
        ref="section-ref"
        class="bg-night text-paper"
        data-header="dark"
    >
        <div class="wrap section-space">
            <div class="grid items-end gap-8 lg:grid-cols-[1.35fr_1fr]">
                <SharedLockup
                    first="Six"
                    second="compétences"
                    data-reveal
                />
                <p class="text-lead max-w-[46ch] text-mist">
                    Chaque carte mène à ce que je sais faire, aux projets qui l’illustrent et au chemin parcouru depuis la première année. Les trois en couleur sont celles de mon parcours.
                </p>
            </div>
            <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
                <HomeCompetencesCard
                    v-for="competence in COMPETENCES"
                    :key="competence.key"
                    :competence
                />
            </ul>
        </div>
    </section>
</template>
