<script setup lang="ts">
import { SITE } from '~/data/site'

const { headerTheme, isHeaderCompact } = useHeader()
const { handleToggleMenu, isMenuOpen } = useMenu()

const isOnDark = computed(() => isMenuOpen.value || headerTheme.value === HeaderThemeEnum.DARK)
const isHidden = computed(() => isHeaderCompact.value && !isMenuOpen.value)
</script>

<template>
    <header
        class="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 transition-colors duration-500 lg:px-6 lg:py-5"
        :class="isOnDark ? 'text-paper' : 'text-ink'"
        data-print="hidden"
    >
        <NuxtLink
            class="pointer-events-auto text-2xl leading-[0.86] uppercase transition-transform duration-500 ease-swift focus-within:translate-y-0 lg:text-[2.35rem]"
            :class="{ '-translate-y-28': isHidden }"
            :to="{ name: AppRouteEnum.HOME }"
            data-cy="SiteHeader-home-link"
        >
            <span class="font-didone block">{{ SITE.firstName }}</span>
            <span class="font-grotesk block">{{ SITE.lastName }}</span>
            <span class="sr-only">, retour à l’accueil</span>
        </NuxtLink>

        <div class="pointer-events-auto flex gap-2">
            <NuxtLink
                class="button px-3 text-[0.8125rem] transition-transform duration-500 focus-visible:translate-y-0 sm:px-4.5 sm:text-[0.9375rem]"
                :class="{ '-translate-y-28': isHidden }"
                :to="{ hash: COMPETENCES_ANCHOR, name: AppRouteEnum.HOME }"
                data-cy="SiteHeader-competences-link"
            >
                <span>Mes compétences</span>
            </NuxtLink>
            <button
                class="menu-button"
                type="button"
                :aria-expanded="isMenuOpen"
                aria-controls="menu"
                :aria-label="isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
                data-cy="SiteHeader-menu-button"
                @click="handleToggleMenu"
            >
                <i :class="isMenuOpen ? 'translate-x-0 translate-y-[4.5px] rotate-45' : 'translate-x-1'"></i>
                <i :class="isMenuOpen ? 'translate-x-0 -translate-y-[4.5px] -rotate-45' : '-translate-x-1'"></i>
            </button>
        </div>
    </header>
</template>

<style scoped>
.menu-button {
    border: 2px solid currentcolor;
    border-radius: 0.6rem;
    cursor: pointer;
    display: grid;
    gap: 6px;
    height: 3rem;
    place-content: center;
    transition:
        background-color 0.4s var(--ease-swift),
        border-color 0.4s var(--ease-swift),
        color 0.4s var(--ease-swift);
    width: 3.25rem;
}

.menu-button:hover {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--color-night);
}

.menu-button i {
    background: currentcolor;
    border-radius: 2px;
    display: block;
    height: 3px;
    transition: transform 0.45s var(--ease-swift);
    width: 17px;
}
</style>
