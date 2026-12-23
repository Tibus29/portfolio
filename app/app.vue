<script setup lang="ts">
import { SITE } from '~/data/site'

const FULL_NAME = `${SITE.firstName} ${SITE.lastName}`
const SHARE_IMAGE = 'partage.jpg'

const { public: { siteUrl } } = useRuntimeConfig()
const route = useRoute()

// Adresse unique de la page, barre finale comprise, comme la sert GitHub Pages
const canonicalUrl = computed(() => `${siteUrl}${route.path.replace(/^\//, '')}`.replace(/(?<!\/)$/, '/'))

useHead({ link: [{ href: canonicalUrl, rel: 'canonical' }], titleTemplate: (title) => (title ? `${title} · ${FULL_NAME}` : `${FULL_NAME} · Portfolio`) })
useSeoMeta({ description: SITE.description, ogDescription: SITE.description, ogLocale: 'fr_FR', ogSiteName: FULL_NAME, ogImage: `${siteUrl}${SHARE_IMAGE}`, ogImageAlt: `Portrait de ${FULL_NAME}`, ogType: 'website', ogUrl: canonicalUrl, twitterCard: 'summary_large_image' })
</script>

<template>
    <div>
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>
