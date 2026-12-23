<script setup lang="ts">
import portraitImage from '~/assets/images/portrait-1300.webp'
import reliefImage from '~/assets/images/portrait-relief-accent.webp'

const SIDES = [
    { hash: '#a-la-main', id: 'a-la-main', text: 'Un an de code écrit ligne par ligne, relu par mes collègues.', titleBottom: 'main', titleTop: 'À la' },
    { hash: '#avec-l-ia', id: 'avec-l-ia', text: 'Depuis novembre 2026 : plus de contrôle, et plus de liberté.', titleBottom: 'l’IA', titleTop: 'Avec' }
]

const sectionRef = useTemplateRef('section-ref')

const { startScene, stopScene } = useScene(sectionRef, ({ gsap }, root) => {
    const scrollTrigger = { end: 'center center', scrub: true, start: 'top bottom', trigger: root }
    gsap.from('.methods-left', { ease: 'none', scrollTrigger, xPercent: -45 })
    gsap.from('.methods-right', { ease: 'none', scrollTrigger, xPercent: 45 })
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        ref="section-ref"
        class="relative overflow-hidden bg-paper"
        data-header="light"
    >
        <SharedTopoLines class="text-ink opacity-15" />
        <div class="relative grid items-end lg:min-h-[52rem] lg:grid-cols-[minmax(30vw,1fr)_auto_minmax(30vw,1fr)]">
            <div class="grid grid-cols-2 lg:contents">
                <div class="methods-left methods-half self-end overflow-hidden lg:order-1">
                    <img
                        class="methods-face"
                        :src="portraitImage"
                        alt=""
                        width="1300"
                        height="1300"
                        loading="lazy"
                    >
                </div>
                <div class="methods-right methods-half self-end overflow-hidden lg:order-3">
                    <img
                        class="methods-face"
                        :src="reliefImage"
                        alt=""
                        width="1200"
                        height="1200"
                        loading="lazy"
                    >
                </div>
            </div>
            <div class="grid gap-10 px-4 py-16 sm:grid-cols-2 lg:order-2 lg:gap-10 xl:gap-16 lg:self-center lg:px-0">
                <h2 class="sr-only">
                    À la main, avec l’IA
                </h2>
                <div
                    v-for="(side, index) in SIDES"
                    :key="side.id"
                    class="lg:max-w-64"
                    :class="{ 'lg:text-right': index === 0 }"
                >
                    <h3 class="text-title uppercase">
                        <span class="font-didone block">{{ side.titleTop }}</span>
                        <span class="font-grotesk block">{{ side.titleBottom }}</span>
                    </h3>
                    <p class="mt-4 text-lg leading-snug">
                        {{ side.text }}
                    </p>
                    <NuxtLink
                        class="button mt-5 hover:bg-ink hover:text-paper"
                        :to="{ hash: side.hash, name: AppRouteEnum.METHODS }"
                        :aria-label="`Lire la partie ${side.titleTop} ${side.titleBottom}`"
                        :data-cy="`HomeMethods-link-${side.id}`"
                    >
                        <span>Lire</span>
                    </NuxtLink>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.methods-face {
    height: auto;
    max-width: none;
}

.methods-left .methods-face {
    margin-left: -12%;
    width: 150%;
}

.methods-right .methods-face {
    margin-left: -38%;
    width: 150%;
}
</style>
