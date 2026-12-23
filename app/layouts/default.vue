<script setup lang="ts">
const nuxtApp = useNuxtApp()
const route = useRoute()
const { syncMotion } = useMotion()
const { pauseScroll, resumeScroll, startSmoothScroll, stopSmoothScroll } = useSmoothScroll()
const { updateHeader } = useHeader()
const { closeMenu, isMenuOpen } = useMenu()

watch(isMenuOpen, (isOpen) => (isOpen ? pauseScroll() : resumeScroll()))
watch(() => route.fullPath, closeMenu)

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') closeMenu()
}

// Sans cette pause, l'élan du défilement se poursuit sur la page suivante
const stopPageStart = nuxtApp.hook('page:start', pauseScroll)
const stopPageFinish = nuxtApp.hook('page:finish', () => {
    resumeScroll()
    updateHeader()
})

onMounted(() => {
    syncMotion()
    startSmoothScroll()
    updateHeader()
    addEventListener('scroll', updateHeader, { passive: true })
    addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
    stopPageStart()
    stopPageFinish()
    stopSmoothScroll()
    removeEventListener('scroll', updateHeader)
    removeEventListener('keydown', handleKeydown)
})
</script>

<template>
    <div>
        <a
            class="button fixed top-3 left-1/2 z-60 -translate-x-1/2 -translate-y-24 focus:translate-y-0"
            href="#contenu"
            data-print="hidden"
            data-cy="DefaultLayout-skip-link"
        ><span>Aller au contenu</span></a>
        <SharedSiteHeader />
        <SharedSiteMenu />
        <div :inert="isMenuOpen">
            <main
                id="contenu"
                tabindex="-1"
                class="outline-none"
            >
                <slot />
            </main>
            <SharedSiteFooter />
        </div>
        <SharedNotification />
    </div>
</template>
