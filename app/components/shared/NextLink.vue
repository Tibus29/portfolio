<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
    label: string
    title: string
    to: RouteLocationRaw
}>()
</script>

<template>
    <section
        class="bg-accent text-night"
        data-header="light"
        data-print="hidden"
    >
        <NuxtLink
            class="next-link wrap group block py-14 lg:py-20"
            :to
            data-cy="NextLink-link"
        >
            <span class="block text-lg font-semibold">{{ label }}</span>
            <span class="font-grotesk mt-3 flex items-center justify-between gap-6 text-[clamp(1.9rem,1rem+4.6vw,6rem)] leading-[0.96] uppercase">
                <span class="max-w-[20ch] min-w-0">{{ title }}</span>
                <svg
                    class="w-[clamp(3rem,9vw,9rem)] shrink-0 transition-transform duration-700 ease-swift group-hover:translate-x-3"
                    viewBox="0 0 120 60"
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="8"
                    aria-hidden="true"
                >
                    <path d="M5 33C30 24 70 26 112 30" />
                    <path d="M88 10C98 18 106 24 113 30 104 37 96 44 90 52" />
                </svg>
            </span>
        </NuxtLink>
    </section>
</template>
