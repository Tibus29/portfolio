<script setup lang="ts">
defineProps<{
    code: string
    title: string
}>()
</script>

<template>
    <div class="overflow-hidden rounded-lg bg-night text-paper">
        <p class="border-b border-paper/15 px-5 py-3 font-bold">
            {{ title }}
        </p>
        <pre
            class="overflow-x-auto px-5 py-4 font-mono text-[0.875rem] leading-relaxed"
            tabindex="0"
            data-lenis-prevent
        ><code>{{ code }}</code></pre>
    </div>
</template>
