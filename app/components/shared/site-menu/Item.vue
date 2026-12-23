<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps<{
    index: number
    label: string
    to: RouteLocationRaw
}>()

const { isMenuOpen } = useMenu()

const delay = computed(() => (isMenuOpen.value ? `${0.18 + props.index * 0.05}s` : '0s'))
</script>

<template>
    <li class="overflow-hidden">
        <NuxtLink
            class="menu-item relative inline-block py-[0.06em]"
            :class="{ 'is-shown': isMenuOpen }"
            :style="{ transitionDelay: delay }"
            :to
            :data-cy="`SiteMenuItem-link-${label}`"
        >
            <span>{{ label }}</span>
            <svg
                class="scribble absolute inset-x-[-4%] top-1/2 h-[0.34em] w-[108%] -translate-y-1/2 text-accent"
                viewBox="0 0 300 30"
                preserveAspectRatio="none"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="6"
                aria-hidden="true"
            >
                <path
                    d="M4 18C60 6 80 26 130 14S200 24 240 12 280 16 296 10"
                    vector-effect="non-scaling-stroke"
                />
            </svg>
        </NuxtLink>
    </li>
</template>

<style scoped>
.menu-item {
    transform: translateY(110%);
    transition: transform 0.7s var(--ease-swift);
}

.menu-item.is-shown {
    transform: none;
}

.scribble {
    clip-path: inset(-20% 100% -20% 0);
    transition: clip-path 0.55s var(--ease-swift);
}

.menu-item:hover .scribble,
.menu-item:focus-visible .scribble,
.menu-item[aria-current='page'] .scribble {
    clip-path: inset(-20% 0 -20% 0);
}

.menu-item[aria-current='page'] > span {
    opacity: 0.55;
}
</style>
