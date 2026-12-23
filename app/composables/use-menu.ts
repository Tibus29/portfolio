export const useMenu = () => {
    const isMenuOpen = useState('menu-open', () => false)

    const closeMenu = () => {
        isMenuOpen.value = false
    }

    const handleToggleMenu = () => {
        isMenuOpen.value = !isMenuOpen.value
    }

    return { closeMenu, handleToggleMenu, isMenuOpen }
}
