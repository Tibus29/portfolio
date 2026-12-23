<script setup lang="ts">
defineProps<{
    alt: string
    src: string
}>()
</script>

<template>
    <div class="overflow-hidden rounded-xl border-[0.5rem] border-night bg-night shadow-[0_2rem_4rem_-1.5rem_rgb(17_25_28/0.55)]">
        <img
            class="w-full rounded-md"
            :src
            :alt
            width="1500"
            height="938"
            loading="lazy"
        >
    </div>
</template>
