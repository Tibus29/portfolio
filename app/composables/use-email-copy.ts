import { SITE } from '~/data/site'

const FEEDBACK_DURATION_MS = 2400

export const useEmailCopy = () => {
    const isCopied = ref(false)

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(SITE.email)
            isCopied.value = true
            setTimeout(() => (isCopied.value = false), FEEDBACK_DURATION_MS)
        } catch (error) {
            console.info('Copie impossible, l’adresse reste affichée', error)
        }
    }

    return { handleCopyEmail, isCopied }
}
