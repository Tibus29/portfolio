<script setup lang="ts">
import type { IProof } from '~/types/content'

defineProps<{
    proofs: IProof[]
}>()
</script>

<template>
    <ul class="border-b border-current/20">
        <li
            v-for="proof in proofs"
            :key="proof.slug"
            class="border-t border-current/20"
        >
            <NuxtLink
                class="group flex items-baseline justify-between gap-6 py-4"
                :to="getProofRoute(proof)"
                :data-cy="`MethodsProofList-link-${proof.slug}`"
            >
                <span class="text-xl leading-snug font-bold group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{{ proof.title }}</span>
                <span class="shrink-0 opacity-75">{{ getVerb(proof.competence).toLowerCase() }}</span>
            </NuxtLink>
        </li>
    </ul>
</template>
