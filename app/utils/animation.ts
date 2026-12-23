import type { gsap as TGsap } from 'gsap'
import type { DrawSVGPlugin as TDrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import type { ScrollTrigger as TScrollTrigger } from 'gsap/ScrollTrigger'
import type { SplitText as TSplitText } from 'gsap/SplitText'

export interface IAnimationKit {
    DrawSVGPlugin: typeof TDrawSVGPlugin
    gsap: typeof TGsap
    ScrollTrigger: typeof TScrollTrigger
    SplitText: typeof TSplitText
}

export const DESKTOP_QUERY = '(min-width: 1024px)'

const REVEAL_START = 'top 84%'
const REVEAL_DURATION_S = 0.8
const REVEAL_STAGGER_S = 0.09

let kit: Promise<IAnimationKit> | undefined

// GSAP n'est téléchargé que par les visiteurs qui voient les animations
export const loadAnimationKit = (): Promise<IAnimationKit> => {
    kit ??= Promise.all([
        import('gsap'),
        import('gsap/DrawSVGPlugin'),
        import('gsap/ScrollTrigger'),
        import('gsap/SplitText')
    ]).then(([{ gsap }, { DrawSVGPlugin }, { ScrollTrigger }, { SplitText }]) => {
        gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger, SplitText)
        return { DrawSVGPlugin, gsap, ScrollTrigger, SplitText }
    })
    return kit
}

// Textes [data-reveal] : chaque ligne monte derrière un cache quand elle entre à l'écran.
// Le découpage laisse le texte lisible par les lecteurs d'écran (aria: 'none').
export const revealTexts = ({ gsap, SplitText }: IAnimationKit, root: Element) => {
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
        SplitText.create(element, {
            aria: 'none',
            autoSplit: true,
            linesClass: 'reveal-line',
            mask: 'lines',
            onSplit: ({ lines }) =>
                gsap.from(lines, {
                    duration: REVEAL_DURATION_S,
                    ease: 'power3.out',
                    scrollTrigger: { once: true, start: REVEAL_START, trigger: element },
                    stagger: REVEAL_STAGGER_S,
                    yPercent: 105
                }),
            type: 'lines'
        })
    })
}

// Blocs [data-rise] : légère montée à l'entrée dans l'écran
export const riseBlocks = ({ gsap }: IAnimationKit, root: Element) => {
    root.querySelectorAll<HTMLElement>('[data-rise]').forEach((element) => {
        gsap.from(element, {
            autoAlpha: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { once: true, start: 'top 90%', trigger: element },
            y: 36
        })
    })
}
