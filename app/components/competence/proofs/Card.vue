<script setup lang="ts">
import type { IProof } from '~/types/content'

const props = defineProps<{
    proof: IProof
}>()

const project = computed(() => findProject(props.proof.project))
</script>

<template>
    <li>
        <NuxtLink
            class="proof-card group relative flex h-full min-h-80 flex-col overflow-hidden rounded-lg bg-ink p-6 text-paper lg:p-8"
            :to="getProofRoute(proof)"
            :data-cy="`CompetenceProofsCard-link-${proof.slug}`"
        >
            <span
                class="proof-card-fill absolute inset-0 bg-accent"
                aria-hidden="true"
            ></span>
            <span class="proof-card-text relative text-[0.9375rem] font-semibold text-mist">{{ project?.name }} · {{ proof.period }}</span>
            <span class="proof-card-text text-title font-didone relative mt-4 block max-w-[17ch] uppercase">{{ proof.title }}</span>
            <span class="proof-card-text relative mt-5 mb-8 block max-w-[44ch] text-lg leading-snug">{{ proof.summary }}</span>
            <span class="proof-card-text relative mt-auto flex items-center justify-between gap-4 font-bold">
                <span class="uppercase">Voir l’illustration</span>
                <span class="text-[0.9375rem] font-semibold">{{ proof.method }}</span>
            </span>
        </NuxtLink>
    </li>
</template>

<style scoped>
.proof-card-fill {
    clip-path: ellipse(80% 0% at 50% 100%);
    transition:
        clip-path 0.7s var(--ease-swift),
        visibility 0s 0.7s;
    visibility: hidden;
}

.proof-card-text {
    transition: color 0.45s var(--ease-swift);
}

.proof-card:focus-visible .proof-card-fill {
    clip-path: ellipse(150% 150% at 50% 100%);
    transition-delay: 0s;
    visibility: visible;
}

.proof-card:focus-visible .proof-card-text {
    color: var(--color-night);
}

@media (hover: hover) {
    .proof-card:hover .proof-card-fill {
        clip-path: ellipse(150% 150% at 50% 100%);
        transition-delay: 0s;
        visibility: visible;
    }

    .proof-card:hover .proof-card-text {
        color: var(--color-night);
    }
}
</style>
