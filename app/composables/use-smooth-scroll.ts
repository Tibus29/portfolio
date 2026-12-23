import type Lenis from 'lenis'

const SCROLL_LERP = 0.13
const HEADER_OFFSET_PX = -88
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

let lenis: Lenis | undefined
let removeTicker: (() => void) | undefined

export const useSmoothScroll = () => {
    const { isReduced } = useMotion()

    const stopSmoothScroll = () => {
        removeTicker?.()
        removeTicker = undefined
        lenis?.destroy()
        lenis = undefined
    }

    // Réservé à la souris : au doigt, le défilement natif du téléphone reste le meilleur
    const startSmoothScroll = async () => {
        stopSmoothScroll()
        if (isReduced.value || !matchMedia(FINE_POINTER_QUERY).matches) return

        const [{ default: LenisScroll }, { gsap, ScrollTrigger }] = await Promise.all([import('lenis'), loadAnimationKit()])
        if (isReduced.value || lenis) return

        lenis = new LenisScroll({ anchors: { offset: HEADER_OFFSET_PX }, autoRaf: false, lerp: SCROLL_LERP })
        lenis.on('scroll', ScrollTrigger.update)

        const tick = (time: number) => lenis?.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        removeTicker = () => gsap.ticker.remove(tick)
    }

    const pauseScroll = () => lenis?.stop()

    const resumeScroll = () => {
        lenis?.resize()
        lenis?.start()
    }

    watch(isReduced, startSmoothScroll)

    return { pauseScroll, resumeScroll, startSmoothScroll, stopSmoothScroll }
}
