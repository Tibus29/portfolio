<script setup lang="ts">
import portraitLarge from '~/assets/images/portrait-1300.webp'
import portraitSmall from '~/assets/images/portrait-720.webp'
import portraitMedium from '~/assets/images/portrait-960.webp'
import reliefSource from '~/assets/images/portrait-relief.png'
import { SITE } from '~/data/site'

const SCENE_COLORS = { accent: '#3fe0ff', ink: '#1b2a2f', paper: '#f4f4ed', window: '#939997' }
const DARK_FROM_PROGRESS = 0.26
const SIGNATURE_START = 0.46
const SIGNATURE_DURATION = 0.48

const { isReduced } = useMotion()
const { updateHeader } = useHeader()

const trackRef = useTemplateRef('track-ref')
const canvasRef = useTemplateRef('canvas-ref')
const portraitRef = useTemplateRef('portrait-ref')
const canvasKey = ref(0)
const isReliefVisible = ref(false)

let relief: IPortraitRelief | undefined
let isUnmounted = false

const stopRelief = () => {
    relief?.dispose()
    relief = undefined
    isReliefVisible.value = false
}

const loadImage = async (source: string) => {
    const image = new Image()
    image.src = source
    await image.decode()
    return image
}

// Un canevas dont le contexte a été libéré ne se réutilise pas : la clé en crée un neuf
const startRelief = async () => {
    stopRelief()
    if (isReduced.value) return
    canvasKey.value++
    await nextTick()
    try {
        const [portrait, reliefImage] = await Promise.all([loadImage(portraitRef.value?.currentSrc || portraitLarge), loadImage(reliefSource)])
        if (isUnmounted || isReduced.value || !canvasRef.value || !trackRef.value) return
        relief = createPortraitRelief({
            canvas: canvasRef.value,
            colors: SCENE_COLORS,
            onSlow: stopRelief,
            pointerTarget: trackRef.value,
            portrait,
            relief: reliefImage
        })
        isReliefVisible.value = !!relief
    } catch (error) {
        // L'effet est décoratif : en cas d'échec, la photo reste affichée
        console.info('Effet du portrait désactivé', error)
        stopRelief()
    }
}

const { startScene, stopScene } = useScene(trackRef, ({ gsap }, root) => {
    const fade = { value: 0 }
    const isWide = () => matchMedia(DESKTOP_QUERY).matches

    const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
            end: 'bottom bottom',
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) => {
                root.dataset.header = progress > DARK_FROM_PROGRESS ? HeaderThemeEnum.DARK : HeaderThemeEnum.LIGHT
                updateHeader()
            },
            scrub: true,
            start: 'top top',
            trigger: root
        }
    })

    timeline
        .to('.hero-intro', { autoAlpha: 0, duration: 0.1, y: -30 }, 0)
        .fromTo('.hero-window', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: () => (isWide() ? 'inset(15% 32% 15% 32% round 6px)' : 'inset(38% 8% 3% 8% round 6px)'), duration: 0.42, ease: 'power1.inOut' }, 0.03)
        // Au téléphone, le visage est en bas de l'écran : la fenêtre remonte pour le centrer
        .to('.hero-window', { duration: 0.42, ease: 'power1.inOut', yPercent: () => (isWide() ? 0 : -19) }, 0.03)
        .to('.hero-stage', { backgroundColor: SCENE_COLORS.ink, duration: 0.2 }, 0.05)
        .to(fade, { duration: 0.34, onUpdate: () => relief?.setFade(fade.value), value: 1 }, 0.1)
        .to('.hero-window', { backgroundColor: SCENE_COLORS.window, duration: 0.34 }, 0.1)
        .to('.hero-portrait', { duration: 0.34, filter: 'grayscale(1) brightness(0.7)' }, 0.1)
        .fromTo('.hero-marquee', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.16)
        .fromTo('.hero-line-top', { xPercent: 2 }, { duration: 1, xPercent: -34 }, 0)
        .fromTo('.hero-line-bottom', { xPercent: -36 }, { duration: 1, xPercent: 0 }, 0)
        .fromTo('.hero-signature', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, SIGNATURE_START)
        .to({}, { duration: 0.05 }, 0.95)

    // Chaque geste dure en proportion de sa longueur : le stylo garde la même vitesse du T au point du i
    const writing = gsap.timeline({ defaults: { ease: 'none' } })
    root.querySelectorAll<SVGPathElement>('.hero-signature mask path').forEach((gesture) => {
        writing.fromTo(gesture, { drawSVG: '0%' }, { drawSVG: '100%', duration: gesture.getTotalLength() })
    })
    timeline.add(writing.duration(SIGNATURE_DURATION), SIGNATURE_START)
})

watch(isReduced, startRelief)

onMounted(() => {
    startRelief()
    startScene()
})

onBeforeUnmount(() => {
    isUnmounted = true
    stopRelief()
    stopScene()
})
</script>

<template>
    <section
        ref="track-ref"
        class="relative scene:h-[270svh]"
        data-header="light"
    >
        <div class="hero-stage sticky top-0 h-svh min-h-140 overflow-hidden bg-paper">
            <div
                class="hero-marquee invisible absolute inset-0 flex flex-col justify-center text-[clamp(4.5rem,13vw,14rem)] leading-[0.92] whitespace-nowrap uppercase calm:hidden"
                aria-hidden="true"
            >
                <span class="hero-line-top font-didone block w-max text-accent-soft">Réaliser Optimiser Collaborer Réaliser Optimiser</span>
                <span class="hero-line-bottom font-grotesk block w-max text-paper">Administrer Gérer Conduire Administrer Gérer</span>
            </div>

            <div class="hero-window absolute inset-0 bg-paper">
                <SharedTopoLines class="text-ink opacity-15" />
                <img
                    ref="portrait-ref"
                    class="hero-portrait portrait-frame absolute max-w-none"
                    :src="portraitLarge"
                    :srcset="`${portraitSmall} 720w, ${portraitMedium} 960w, ${portraitLarge} 1300w`"
                    sizes="(min-width: 1024px) 60vw, 130vw"
                    width="1300"
                    height="1300"
                    alt="Portrait de Thélio Bleuzen, de face, en tee-shirt blanc"
                    fetchpriority="high"
                >
                <canvas
                    :key="canvasKey"
                    ref="canvas-ref"
                    class="absolute inset-0 size-full transition-opacity duration-700"
                    :class="isReliefVisible ? 'opacity-100' : 'opacity-0'"
                    aria-hidden="true"
                ></canvas>
            </div>

            <SharedSignature class="hero-signature invisible absolute top-2/3 left-1/2 w-[min(94vw,142svh)] -translate-1/2 -rotate-6 stroke-4 text-accent lg:top-3/4 lg:-rotate-3 lg:stroke-0 calm:hidden" />

            <div class="hero-intro pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-4 lg:p-6">
                <h1 class="sr-only">
                    {{ SITE.firstName }} {{ SITE.lastName }}, étudiant en BUT 3 Informatique et développeur en alternance
                </h1>
                <HomeHeroBadge />
                <p class="hero-tagline max-w-72 text-right text-lg leading-snug font-medium">
                    Portfolio de compétences, parcours réalisation d’applications.
                </p>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* La phrase n'apparaît que si la fenêtre est assez large pour ne pas couvrir la photo */
.hero-tagline {
    display: none;
}

@media (min-width: 900px) and (min-aspect-ratio: 5/4) {
    .hero-tagline {
        display: block;
    }
}

/* Même cadrage que l'effet WebGL (voir portrait-relief.ts) : la photo et le canevas se superposent */
.portrait-frame {
    --side: min(96svh, 130vw);

    height: var(--side);
    left: calc(50% - var(--side) / 2);
    top: calc(100% - var(--side) * 0.915);
    width: var(--side);
}
</style>
