<script setup lang="ts">
import type { ICompetence } from '~/types/content'

const props = defineProps<{
    competence: ICompetence
}>()

const abilities = computed(() => props.competence.abilities.map(({ isAboutMethods, label, proofSlug }) => ({ isAboutMethods, label, proof: proofSlug ? findProof(proofSlug) : undefined })))
</script>

<template>
    <section
        class="bg-paper"
        data-header="light"
    >
        <div class="wrap grid gap-8 pt-20 pb-16 lg:grid-cols-[1fr_2fr] lg:pt-28">
            <h2 class="text-title uppercase">
                <span class="font-grotesk block">Ce que je</span>
                <span class="font-didone block">sais faire</span>
            </h2>
            <ul class="border-b border-ink/20">
                <li
                    v-for="ability in abilities"
                    :key="ability.label"
                    class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-ink/20 py-4.5"
                >
                    <span class="text-lead max-w-[34ch] leading-snug font-medium">{{ ability.label }}</span>
                    <NuxtLink
                        v-if="ability.proof"
                        class="link-underline font-semibold"
                        :to="getProofRoute(ability.proof)"
                        :aria-label="`Voir l’illustration : ${ability.proof.title}`"
                        :data-cy="`CompetenceAbilities-proof-link-${ability.proof.slug}`"
                    >
                        <span>Voir l’illustration</span>
                    </NuxtLink>
                    <NuxtLink
                        v-else-if="ability.isAboutMethods"
                        class="link-underline font-semibold"
                        :to="{ name: AppRouteEnum.METHODS }"
                        data-cy="CompetenceAbilities-methods-link"
                    >
                        <span>À la main, avec l’IA</span>
                    </NuxtLink>
                    <NuxtLink
                        v-else
                        class="link-underline font-semibold"
                        :to="{ hash: '#autres-traces' }"
                        data-cy="CompetenceAbilities-traces-link"
                    >
                        <span>Autres traces</span>
                    </NuxtLink>
                </li>
            </ul>
        </div>
    </section>
</template>
