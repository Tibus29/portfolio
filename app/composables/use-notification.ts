const NOTIFICATION_DURATION_MS = 4000

let hideTimer: ReturnType<typeof setTimeout> | undefined

export const useNotification = () => {
    const notification = useState<string | undefined>('notification')

    const hideNotification = () => {
        notification.value = undefined
    }

    const showNotification = (message: string) => {
        clearTimeout(hideTimer)
        notification.value = message
        hideTimer = setTimeout(hideNotification, NOTIFICATION_DURATION_MS)
    }

    return { notification, showNotification }
}
