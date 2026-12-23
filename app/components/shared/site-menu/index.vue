<script setup lang="ts">
import fertimobileImage from '~/assets/images/captures/fertimobile-chargement.webp'
import ferticommImage from '~/assets/images/captures/ferticomm-liste.webp'
import snakeImage from '~/assets/images/captures/snake.webp'
import portraitImage from '~/assets/images/portrait-relief-accent.webp'
import { COMPETENCES } from '~/data/competences'
import { SITE } from '~/data/site'

const PICTURES = [portraitImage, ferticommImage, fertimobileImage, snakeImage]

const { baseURL } = useRuntimeConfig().app
const { closeMenu, isMenuOpen } = useMenu()

const secondaryLinks = [
    { label: 'À la main, avec l’IA', to: { name: AppRouteEnum.METHODS } },
    { label: 'Mon parcours', to: { name: AppRouteEnum.CAREER } }
]
</script>

<template>
    <div
        id="menu"
        class="site-menu fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ink text-paper"
        :class="{ 'is-open': isMenuOpen }"
        :inert="!isMenuOpen"
        data-lenis-prevent
        data-print="hidden"
    >
        <SharedTopoLines class="text-accent opacity-10" />
        <div class="relative grid min-h-full items-center gap-10 px-4 pt-28 pb-8 lg:grid-cols-2 lg:px-6">
            <div
                class="hidden h-full max-h-[78vh] grid-cols-2 gap-6 lg:grid"
                aria-hidden="true"
            >
                <div
                    v-for="picture in PICTURES"
                    :key="picture"
                    class="menu-picture overflow-hidden bg-accent-soft"
                >
                    <img
                        class="size-full object-cover object-top"
                        :src="picture"
                        alt=""
                        width="720"
                        height="720"
                        loading="lazy"
                    >
                </div>
            </div>

            <div class="flex flex-col items-start gap-8 lg:items-center lg:text-center">
                <nav aria-label="Navigation principale">
                    <ul class="text-[clamp(2rem,min(7.6vh,12vw),5.2rem)] leading-[0.98] uppercase">
                        <SharedSiteMenuItem
                            v-for="(competence, index) in COMPETENCES"
                            :key="competence.key"
                            :class="competence.isTrack ? 'font-grotesk' : 'font-didone'"
                            :index
                            :label="competence.verb"
                            :to="getCompetenceRoute(competence.key)"
                        />
                    </ul>
                    <ul class="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-lg font-semibold lg:justify-center">
                        <li
                            v-for="link in secondaryLinks"
                            :key="link.label"
                        >
                            <NuxtLink
                                class="link-underline inline-block py-2"
                                :to="link.to"
                                :data-cy="`SiteMenu-secondary-link-${link.to.name}`"
                            >
                                <span>{{ link.label }}</span>
                            </NuxtLink>
                        </li>
                    </ul>
                </nav>
                <p class="flex flex-wrap items-center gap-x-6 gap-y-2 text-mist">
                    <NuxtLink
                        class="link-underline py-2"
                        :to="{ hash: CONTACT_ANCHOR }"
                        data-cy="SiteMenu-contact-link"
                        @click="closeMenu"
                    >
                        <span>Me contacter</span>
                    </NuxtLink>
                    <a
                        class="link-underline py-2"
                        :href="SITE.githubUrl"
                        rel="noopener"
                        data-cy="SiteMenu-github-link"
                    ><span>GitHub</span></a>
                    <a
                        class="link-underline py-2"
                        :href="baseURL + SITE.resumeFile"
                        download
                        data-cy="SiteMenu-resume-link"
                    ><span>Mon CV</span></a>
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.site-menu {
    clip-path: ellipse(110% 0% at 50% 0%);
    transition:
        clip-path 0.8s var(--ease-swift),
        visibility 0s 0.8s;
    visibility: hidden;
}

.site-menu.is-open {
    clip-path: ellipse(160% 160% at 50% 0%);
    transition:
        clip-path 0.8s var(--ease-swift),
        visibility 0s;
    visibility: visible;
}

.menu-picture img {
    filter: grayscale(1) contrast(0.9);
    mix-blend-mode: multiply;
    opacity: 0.85;
    transition:
        filter 0.6s,
        opacity 0.6s;
}

.menu-picture:hover img {
    filter: none;
    mix-blend-mode: normal;
    opacity: 1;
}
</style>
