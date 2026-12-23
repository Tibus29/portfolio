<script setup lang="ts">
// Titre signature du site : une ligne en grotesque, une ligne en serif
withDefaults(
    defineProps<{
        first: string
        level?: 'h1' | 'h2'
        second: string
    }>(),
    { level: 'h2' }
)
</script>

<template>
    <component
        :is="level"
        class="text-display uppercase"
    >
        <span class="font-grotesk block">{{ first }}</span>
        <span class="font-didone block in-data-[header=dark]:text-accent-soft">{{ second }}</span>
    </component>
</template>
