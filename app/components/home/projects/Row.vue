<script setup lang="ts">
import type { IProject } from '~/types/content'

const props = defineProps<{
    project: IProject
}>()

const proofs = computed(() => getProofsOfProject(props.project.key))
</script>

<template>
    <li class="row relative grid gap-x-8 gap-y-3 border-t border-paper/15 py-6 lg:grid-cols-[1.25fr_1.3fr_8.5rem_1.6fr] lg:items-center lg:py-7">
        <h3 class="row-name font-grotesk text-3xl leading-none uppercase lg:text-[2.6rem]">
            {{ project.name }}
        </h3>
        <p class="max-w-[34ch] text-lg leading-snug text-mist">
            {{ project.description }}
        </p>
        <p class="text-lg leading-snug">
            <span class="block">{{ project.period }}</span>
            <span class="block text-mist">{{ project.origin }}</span>
        </p>
        <div class="flex flex-wrap gap-2 lg:justify-end">
            <NuxtLink
                v-for="proof in proofs"
                :key="proof.slug"
                class="inline-flex min-h-9 items-center rounded-md bg-accent px-3 text-[0.9375rem] font-bold text-night lowercase transition-colors duration-300 hover:bg-paper"
                :to="getProofRoute(proof)"
                :aria-label="`${getVerb(proof.competence)} : ${proof.title}`"
                :data-cy="`HomeProjectsRow-proof-link-${proof.slug}`"
            >
                <span>{{ getVerb(proof.competence) }}</span>
            </NuxtLink>
            <span
                v-if="project.startingPointOf"
                class="inline-flex min-h-9 items-center rounded-md bg-paper/10 px-3 text-[0.9375rem] font-semibold"
            >point de départ : {{ getVerb(project.startingPointOf).toLowerCase() }}</span>
            <a
                v-if="project.url"
                class="link-underline inline-flex min-h-9 items-center px-1 text-[0.9375rem] font-semibold"
                :href="project.url"
                rel="noopener"
                target="_blank"
                :aria-label="`Ouvrir ${project.name}, nouvel onglet`"
                :data-cy="`HomeProjectsRow-external-link-${project.key}`"
            ><span>Ouvrir</span></a>
        </div>
    </li>
</template>

<style scoped>
.row::before {
    background: linear-gradient(90deg, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 70%);
    clip-path: inset(0 100% 0 0);
    content: '';
    inset: 0;
    position: absolute;
    transition: clip-path 0.6s var(--ease-swift);
    z-index: 0;
}

.row > * {
    position: relative;
}

.row-name {
    transition: transform 0.6s var(--ease-swift);
}

@media (hover: hover) and (min-width: 1024px) {
    .row:hover::before {
        clip-path: inset(0);
    }

    .row:hover .row-name {
        transform: translateX(1.25rem);
    }
}
</style>
