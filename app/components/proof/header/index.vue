<script setup lang="ts">
import type { IProof } from '~/types/content'

const props = defineProps<{
    proof: IProof
}>()

const project = computed(() => findProject(props.proof.project))
const facts = computed(() => [
    { label: 'Projet', value: project.value?.name },
    { label: 'Contexte', value: project.value?.origin },
    { label: 'Période', value: props.proof.period },
    { label: 'Façon de travailler', value: props.proof.method }
])
</script>

<template>
    <section
        class="relative overflow-hidden bg-night text-paper"
        data-header="dark"
        data-print="plain"
    >
        <SharedTopoLines class="text-accent opacity-10" />
        <div class="wrap relative pt-32 pb-12 lg:pt-44 lg:pb-16">
            <p class="flex flex-wrap gap-2">
                <SharedCompetenceTag
                    :competence="proof.competence"
                    is-main
                />
                <SharedCompetenceTag
                    v-for="competence in proof.otherCompetences"
                    :key="competence"
                    :competence
                />
            </p>
            <h1
                class="text-display font-didone mt-6 max-w-[19ch] pb-1 uppercase"
                data-reveal
            >
                {{ proof.title }}
            </h1>
            <p class="text-lead mt-6 max-w-[48ch] text-mist">
                {{ proof.summary }}
            </p>
            <dl class="mt-12 grid gap-x-8 gap-y-5 border-t border-paper/20 pt-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1fr]">
                <div
                    v-for="fact in facts"
                    :key="fact.label"
                >
                    <dt class="text-[0.9375rem] text-mist">
                        {{ fact.label }}
                    </dt>
                    <dd class="text-xl leading-snug font-bold">
                        {{ fact.value }}
                    </dd>
                </div>
            </dl>
        </div>
    </section>
</template>
