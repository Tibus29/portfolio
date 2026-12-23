<script setup lang="ts">
import { MILESTONES } from '~/data/milestones'

const PAPER = '#f4f4ed'
const INK = '#1b2a2f'
const LIGHT_FROM_PROGRESS = 0.48

const { updateHeader } = useHeader()

const trackRef = useTemplateRef('track-ref')

const { startScene, stopScene } = useScene(trackRef, ({ gsap }, root) => {
    gsap.matchMedia().add(DESKTOP_QUERY, () => {
        const rail = root.querySelector<HTMLElement>('.progression-rail')
        if (!rail) return

        const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
                end: 'bottom bottom',
                invalidateOnRefresh: true,
                onUpdate: ({ progress }) => {
                    root.dataset.header = progress > LIGHT_FROM_PROGRESS ? HeaderThemeEnum.LIGHT : HeaderThemeEnum.DARK
                    updateHeader()
                },
                scrub: true,
                start: 'top top',
                trigger: root
            }
        })
        timeline
            .to(rail, { duration: 1, x: () => -(rail.scrollWidth - innerWidth) }, 0)
            // Le texte change de couleur d'un coup, au milieu du fondu, pour rester lisible
            .to('.progression-stage', { backgroundColor: PAPER, duration: 0.12 }, 0.42)
            .to('.progression-stage', { color: INK, duration: 0.01 }, 0.475)
            .fromTo('.progression-bar', { scaleX: 0 }, { duration: 0.97, scaleX: 1 }, 0)
            .to('.progression-bar', { duration: 0.03, scaleY: 0 }, 0.97)

        return () => {
            root.dataset.header = HeaderThemeEnum.DARK
        }
    })
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        ref="track-ref"
        class="progression-track relative"
        data-header="dark"
    >
        <div class="progression-stage overflow-hidden bg-ink text-paper">
            <SharedTopoLines class="text-current opacity-10" />
            <div class="progression-rail relative">
                <div class="progression-intro">
                    <SharedLockup
                        first="De Snake"
                        second="à Fertimobile"
                    />
                    <p class="text-lead mt-6 max-w-[34ch] opacity-80">
                        Deux ans de progression, et ce que chaque étape m’a appris.
                    </p>
                </div>
                <ol class="progression-list">
                    <HomeProgressionMilestone
                        v-for="(milestone, index) in MILESTONES"
                        :key="milestone.title"
                        :index
                        :milestone
                    />
                </ol>
            </div>
            <span
                class="progression-bar absolute inset-x-0 bottom-0 hidden h-1.5 origin-left bg-accent"
                aria-hidden="true"
            ></span>
        </div>
    </section>
</template>

<style scoped>
.progression-rail {
    padding: clamp(4.5rem, 11vw, 9rem) clamp(1rem, 4vw, 4rem);
}

.progression-list {
    display: grid;
    gap: 3rem;
    margin-top: 3rem;
}

/* Frise horizontale : sur grand écran et si le mouvement est accepté.
   La hauteur découle des largeurs en vw, donc rien ne saute au chargement. */
@media (min-width: 1024px) {
    html[data-motion='full'] .progression-track {
        --rail: 262vw;

        height: calc(100svh + var(--rail) - 100vw);
    }

    html[data-motion='full'] .progression-stage {
        height: 100svh;
        position: sticky;
        top: 0;
    }

    html[data-motion='full'] .progression-rail {
        display: flex;
        height: 100%;
        padding: 0;
        width: var(--rail);
    }

    html[data-motion='full'] .progression-intro {
        align-self: center;
        flex: none;
        padding-left: 4vw;
        width: 50vw;
    }

    html[data-motion='full'] .progression-list {
        display: flex;
        gap: 0;
        margin: 0;
    }

    html[data-motion='full'] .progression-bar {
        display: block;
    }

    html:not([data-motion='full']) .progression-list {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
</style>
