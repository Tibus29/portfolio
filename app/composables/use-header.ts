export enum HeaderThemeEnum {
    DARK = 'dark',
    LIGHT = 'light'
}

const HEADER_LINE_PX = 44
const COMPACT_AFTER_PX = 160
const DIRECTION_THRESHOLD_PX = 6

export const useHeader = () => {
    const headerTheme = useState<HeaderThemeEnum>('header-theme', () => HeaderThemeEnum.LIGHT)
    // En descendant, le nom et le bouton s'effacent pour laisser lire la page
    const isHeaderCompact = useState('header-compact', () => false)
    let frame = 0
    let previousY = 0

    const readScroll = () => {
        frame = 0
        const section = [...document.querySelectorAll<HTMLElement>('[data-header]')].findLast((element) => {
            const { bottom, top } = element.getBoundingClientRect()
            return top <= HEADER_LINE_PX && bottom > HEADER_LINE_PX
        })
        if (section) headerTheme.value = section.dataset.header === HeaderThemeEnum.DARK ? HeaderThemeEnum.DARK : HeaderThemeEnum.LIGHT

        const delta = scrollY - previousY
        if (scrollY < COMPACT_AFTER_PX) isHeaderCompact.value = false
        else if (Math.abs(delta) > DIRECTION_THRESHOLD_PX) isHeaderCompact.value = delta > 0
        previousY = scrollY
    }

    const updateHeader = () => {
        frame ||= requestAnimationFrame(readScroll)
    }

    return { headerTheme, isHeaderCompact, updateHeader }
}
