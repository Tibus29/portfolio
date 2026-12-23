<script setup lang="ts">
import type { CompetenceEnum } from '~/types/content'

defineProps<{
    competence: CompetenceEnum
    isMain?: boolean
}>()
</script>

<template>
    <NuxtLink
        class="inline-flex min-h-8 items-center rounded-md px-2.5 text-sm font-bold lowercase transition-colors duration-300"
        :class="isMain ? 'bg-accent text-night hover:bg-paper' : 'bg-mist/20 text-inherit hover:bg-accent hover:text-night'"
        :to="getCompetenceRoute(competence)"
        :data-cy="`CompetenceTag-link-${competence}`"
    >
        <span>{{ getVerb(competence) }}</span>
    </NuxtLink>
</template>
