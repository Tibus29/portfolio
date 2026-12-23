<script setup lang="ts">
defineProps<{
    alt: string
    src: string
}>()
</script>

<template>
    <div class="w-full max-w-72 rounded-[2.4rem] bg-night p-2.5 shadow-[0_2rem_4rem_-1.5rem_rgb(17_25_28/0.55)]">
        <img
            class="w-full rounded-[1.9rem]"
            :src
            :alt
            width="720"
            height="1558"
            loading="lazy"
        >
    </div>
</template>
