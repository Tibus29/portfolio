const STORAGE_KEY = 'motion'

export enum MotionEnum {
    FULL = 'full',
    REDUCED = 'reduced'
}

export const useMotion = () => {
    // Vrai par défaut : le rendu statique est toujours complet, les scènes s'ajoutent ensuite
    const isReduced = useState('motion-reduced', () => true)

    const applyMotion = (motion: MotionEnum) => {
        document.documentElement.dataset.motion = motion
        isReduced.value = motion === MotionEnum.REDUCED
    }

    const syncMotion = () => {
        applyMotion(document.documentElement.dataset.motion === MotionEnum.FULL ? MotionEnum.FULL : MotionEnum.REDUCED)
    }

    const handleToggleMotion = () => {
        const motion = isReduced.value ? MotionEnum.FULL : MotionEnum.REDUCED
        applyMotion(motion)
        try {
            localStorage.setItem(STORAGE_KEY, motion)
        } catch (error) {
            console.info('Préférence d’animation non enregistrée', error)
        }
    }

    return { handleToggleMotion, isReduced, syncMotion }
}
