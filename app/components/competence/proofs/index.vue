<script setup lang="ts">
import type { ICompetence } from '~/types/content'

const props = defineProps<{
    competence: ICompetence
}>()

const proofs = computed(() => getProofsOfCompetence(props.competence.key))
</script>

<template>
    <section
        class="bg-paper"
        data-header="light"
    >
        <div class="wrap pt-10 pb-24 lg:pb-32">
            <h2 class="text-display uppercase">
                <span class="font-grotesk">{{ proofs.length > 1 ? 'Mes ' : 'Mon ' }}</span>
                <span class="font-didone">{{ proofs.length > 1 ? 'illustrations' : 'illustration' }}</span>
            </h2>
            <ul
                class="mt-10 grid gap-5"
                :class="{ 'lg:grid-cols-2': proofs.length > 1 }"
            >
                <CompetenceProofsCard
                    v-for="proof in proofs"
                    :key="proof.slug"
                    :proof
                />
            </ul>

            <h3
                id="autres-traces"
                class="mt-16 text-2xl font-bold"
            >
                Autres traces
            </h3>
            <ul class="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-2">
                <li
                    v-for="trace in competence.otherTraces"
                    :key="trace.title"
                    class="border-t-2 border-ink pt-4"
                >
                    <h4 class="text-xl leading-tight font-bold">
                        {{ trace.title }}
                    </h4>
                    <p class="mt-2 max-w-[58ch]">
                        {{ trace.text }}
                    </p>
                    <p class="mt-2 text-[0.9375rem] font-semibold text-smoke">
                        {{ trace.origin }}
                    </p>
                </li>
            </ul>
        </div>
    </section>
</template>
