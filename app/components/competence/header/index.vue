<script setup lang="ts">
import type { ICompetence } from '~/types/content'

// Largeur moyenne d'une lettre dans chaque police, en em, avec une petite marge
const DIDONE_LETTER_WIDTH = 0.66
const GROTESK_LETTER_WIDTH = 0.71

const props = defineProps<{
    competence: ICompetence
}>()

const nameWidth = computed(() => props.competence.verb.length * (props.competence.isTrack ? GROTESK_LETTER_WIDTH : DIDONE_LETTER_WIDTH))
</script>

<template>
    <section
        class="relative overflow-hidden bg-night text-paper"
        data-header="dark"
        data-print="plain"
    >
        <SharedTopoLines class="text-accent opacity-10" />
        <div class="wrap @container relative pt-32 pb-14 lg:pt-44 lg:pb-20">
            <NuxtLink
                class="link-underline text-mist"
                :to="{ hash: COMPETENCES_ANCHOR, name: AppRouteEnum.HOME }"
                data-cy="CompetenceHeader-back-link"
            >
                <span>Toutes les compétences</span>
            </NuxtLink>
            <h1
                class="competence-name text-giant -ml-[0.04em] pt-6 pb-2 uppercase"
                :class="competence.isTrack ? 'font-grotesk' : 'font-didone'"
                :style="{ '--name-width': nameWidth }"
                data-reveal
            >
                {{ competence.verb }}
            </h1>
            <div class="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-2">
                <p class="text-title max-w-[18ch] leading-[1.06] font-semibold text-accent">
                    {{ competence.promise }}
                </p>
                <div>
                    <p class="text-lead max-w-[50ch]">
                        {{ competence.summary }}
                    </p>
                    <p
                        v-if="competence.isTrack"
                        class="mt-6 inline-flex min-h-8 items-center rounded-md bg-accent px-2.5 text-sm font-bold text-night"
                    >
                        Compétence de mon parcours
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Le nom rétrécit au besoin, pour tenir sur une seule ligne quelle que soit la largeur de l'écran */
.competence-name {
    font-size: min(var(--text-giant), 100cqi / var(--name-width));
}
</style>
