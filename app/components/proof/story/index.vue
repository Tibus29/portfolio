<script setup lang="ts">
import type { IProof } from '~/types/content'

const props = defineProps<{
    proof: IProof
}>()

const steps = computed(() => [
    { label: 'Situation', text: props.proof.star.situation },
    { label: 'Tâche', text: props.proof.star.task },
    { label: 'Action', text: props.proof.star.action },
    { label: 'Résultat', text: props.proof.star.result }
])
</script>

<template>
    <section
        class="bg-paper"
        data-header="light"
    >
        <div class="wrap pt-6 pb-24 lg:pt-10 lg:pb-32">
            <h2 class="sr-only">
                Le récit
            </h2>
            <dl class="border-b border-ink/20">
                <div
                    v-for="step in steps"
                    :key="step.label"
                    class="grid gap-x-8 gap-y-2 border-t border-ink/20 py-8 lg:grid-cols-[1fr_2fr] lg:py-11"
                >
                    <dt class="font-didone text-title uppercase">
                        {{ step.label }}
                    </dt>
                    <dd class="text-lead max-w-[60ch]">
                        {{ step.text }}
                    </dd>
                </div>
            </dl>

            <div class="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1fr_2fr] lg:gap-8">
                <div>
                    <h2 class="text-xl font-bold">
                        Ma part
                    </h2>
                    <p class="mt-2 max-w-[42ch]">
                        {{ proof.contribution }}
                    </p>
                    <h2 class="mt-8 text-xl font-bold">
                        Outils
                    </h2>
                    <ul class="mt-2 flex flex-wrap gap-2">
                        <li
                            v-for="tool in proof.tools"
                            :key="tool"
                            class="rounded-md bg-paper-dim px-2.5 py-1 text-[0.9375rem] font-semibold"
                        >
                            {{ tool }}
                        </li>
                    </ul>
                </div>
                <div
                    class="rounded-lg bg-ink p-6 text-paper lg:p-10"
                    data-print="plain"
                    data-rise
                >
                    <h2 class="font-didone text-title text-accent-soft uppercase">
                        Avec du recul
                    </h2>
                    <p class="text-lead mt-4 max-w-[52ch]">
                        {{ proof.reflection }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>
