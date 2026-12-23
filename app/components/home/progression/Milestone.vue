<script setup lang="ts">
import type { IMilestone } from '~/types/content'

const props = defineProps<{
    index: number
    milestone: IMilestone
}>()

const isLow = computed(() => props.index % 2 === 1)
</script>

<template>
    <li
        class="milestone flex flex-col"
        :class="{ 'is-low': isLow }"
    >
        <p class="font-grotesk text-[clamp(4rem,9vw,9rem)] leading-[0.8]">
            {{ milestone.year }}
        </p>
        <img
            v-if="milestone.image"
            class="milestone-image mt-6 rounded-md object-cover object-top"
            :src="milestone.image"
            :alt="milestone.imageAlt"
            width="1600"
            height="1000"
            loading="lazy"
        >
        <h3 class="mt-5 text-2xl leading-tight font-bold">
            {{ milestone.title }}
        </h3>
        <p class="mt-2 max-w-[34ch] text-lg leading-snug opacity-80">
            {{ milestone.lesson }}
        </p>
    </li>
</template>

<style scoped>
.milestone-image {
    aspect-ratio: 16 / 10;
    width: 100%;
}

@media (min-width: 1024px) {
    html[data-motion='full'] .milestone {
        flex: none;
        justify-content: center;
        padding-right: 5vw;
        width: 35vw;
    }

    html[data-motion='full'] .milestone.is-low {
        justify-content: flex-end;
        padding-bottom: 14vh;
        width: 30vw;
    }

    html[data-motion='full'] .milestone-image {
        height: 34vh;
        aspect-ratio: auto;
    }
}
</style>
