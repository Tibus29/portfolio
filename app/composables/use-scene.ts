import type { IAnimationKit } from '~/utils/animation'

type TSceneBuilder = (kit: IAnimationKit, root: HTMLElement) => void

// Relie une scène GSAP au composant qui l'affiche : le composant appelle startScene au montage
// et stopScene au démontage. La scène se relance si le visiteur change son choix d'animation.
export const useScene = (rootRef: Readonly<Ref<HTMLElement | null>>, buildScene: TSceneBuilder) => {
    const { isReduced } = useMotion()

    let context: gsap.Context | undefined
    let run = 0

    const stopScene = () => {
        run++
        context?.revert()
        context = undefined
    }

    const startScene = async () => {
        stopScene()
        if (isReduced.value) return

        const currentRun = run
        const [kit] = await Promise.all([loadAnimationKit(), document.fonts.ready])
        const root = rootRef.value
        // Le composant a pu être quitté pendant le chargement
        if (currentRun !== run || !root) return

        context = kit.gsap.context(() => buildScene(kit, root), root)
    }

    watch(isReduced, startScene)

    return { startScene, stopScene }
}
