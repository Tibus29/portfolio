<script setup lang="ts">
import type { ICompetence } from '~/types/content'

const props = defineProps<{
    competence: ICompetence
}>()

const proofs = computed(() => getProofsOfCompetence(props.competence.key))
const proofCount = computed(() => `${proofs.value.length} ${proofs.value.length > 1 ? 'illustrations' : 'illustration'}`)
</script>

<template>
    <li data-card>
        <NuxtLink
            class="card group relative flex h-full min-h-72 flex-col px-5 pt-5 pb-16 lg:min-h-84"
            :class="competence.isTrack ? 'text-accent' : 'text-mist/60'"
            :to="getCompetenceRoute(competence.key)"
            :data-cy="`HomeCompetencesCard-link-${competence.key}`"
        >
            <SharedNotchFrame class="absolute inset-0 size-full" />
            <span
                class="card-fill absolute inset-0 bg-accent"
                aria-hidden="true"
            ></span>
            <span class="card-text relative text-paper">
                <span
                    class="text-title block uppercase lg:text-[min(var(--text-title),3.5vw)]"
                    :class="competence.isTrack ? 'font-grotesk' : 'font-didone'"
                >{{ competence.verb }}</span>
                <span class="mt-3 block max-w-[26ch] text-lg leading-snug">{{ competence.promise }}</span>
            </span>
            <span class="card-text relative mt-auto block space-y-1 pt-8 text-[0.9375rem] leading-snug text-mist">
                <span
                    v-for="proof in proofs"
                    :key="proof.slug"
                    class="block"
                >{{ proof.title }}</span>
            </span>
            <span
                class="absolute right-5 bottom-2.5 text-[0.9375rem] font-bold transition-colors duration-500"
                :class="competence.isTrack ? 'text-accent' : 'text-mist'"
            >{{ proofCount }}</span>
        </NuxtLink>
    </li>
</template>

<style scoped>
.card-fill {
    clip-path: ellipse(70% 0% at 50% 100%);
    mask: var(--notch-mask) 0 0 / 100% 100%;
    transition:
        clip-path 0.7s var(--ease-swift),
        visibility 0s 0.7s;
    visibility: hidden;
}

.card-text {
    transition: color 0.45s var(--ease-swift);
}

@media (hover: hover) {
    .card:hover .card-fill {
        clip-path: ellipse(140% 130% at 50% 100%);
        transition-delay: 0s;
        visibility: visible;
    }

    .card:hover .card-text {
        color: var(--color-night);
    }
}

.card:focus-visible .card-fill {
    clip-path: ellipse(140% 130% at 50% 100%);
    transition-delay: 0s;
    visibility: visible;
}

.card:focus-visible .card-text {
    color: var(--color-night);
}
</style>
