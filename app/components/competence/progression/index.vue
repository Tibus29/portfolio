<script setup lang="ts">
import type { ICompetence } from '~/types/content'

defineProps<{
    competence: ICompetence
}>()
</script>

<template>
    <section
        class="relative overflow-hidden bg-ink text-paper"
        data-header="dark"
        data-print="plain"
    >
        <SharedTopoLines class="text-accent opacity-10" />
        <div class="wrap section-space relative">
            <SharedLockup
                first="Le chemin"
                second="parcouru"
                data-reveal
            />
            <ol class="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-0">
                <li
                    v-for="step in competence.progression"
                    :key="step.stage"
                    class="step relative border-t-2 border-paper/25 pt-7 lg:pr-10"
                    data-rise
                >
                    <p class="font-grotesk text-5xl uppercase">
                        {{ step.stage }}
                    </p>
                    <h3 class="mt-5 text-2xl leading-tight font-bold">
                        {{ step.title }}
                    </h3>
                    <p class="mt-2 max-w-[38ch] text-lg leading-snug text-mist">
                        {{ step.text }}
                    </p>
                </li>
            </ol>
            <p class="text-lead mt-14 max-w-[52ch] border-l-4 border-accent pl-5 lg:mt-20">
                <strong class="block font-bold">Ce qu’il me reste à travailler</strong>
                <span>{{ competence.nextStep }}</span>
            </p>
        </div>
    </section>
</template>

<style scoped>
.step::before {
    background: var(--color-accent);
    border-radius: 50%;
    content: '';
    height: 0.95rem;
    left: 0;
    position: absolute;
    top: calc(-0.475rem - 1px);
    width: 0.95rem;
}
</style>
