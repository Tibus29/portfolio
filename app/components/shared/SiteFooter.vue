<script setup lang="ts">
import { COMPETENCES } from '~/data/competences'
import { SITE } from '~/data/site'

const { baseURL } = useRuntimeConfig().app
const { handleCopyEmail, isCopied } = useEmailCopy()
const { handleToggleMotion, isReduced } = useMotion()
</script>

<template>
    <footer
        id="contact"
        class="site-footer relative px-2 pt-24 pb-2 lg:px-3 lg:pt-36"
        data-header="light"
        data-print="hidden"
    >
        <div
            class="relative overflow-hidden text-paper"
            data-header="dark"
        >
            <svg
                class="absolute inset-x-0 top-0 h-14 w-full text-ink lg:h-20"
                viewBox="0 0 1440 80"
                preserveAspectRatio="none"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M0 52C0 45 5 40 12 40H540C600 40 600 0 650 0H790C840 0 840 40 900 40H1428C1435 40 1440 45 1440 52V81H0Z" />
            </svg>
            <div class="relative mt-14 overflow-hidden rounded-b-xl bg-ink lg:mt-20 -translate-y-px">
                <SharedTopoLines class="text-accent opacity-10" />
                <div class="wrap relative grid gap-14 pt-8 pb-10 lg:pt-14">
                    <div class="text-center">
                        <h2 class="text-display uppercase">
                            <span class="font-grotesk">On en </span>
                            <span class="font-didone text-accent-soft">parle ?</span>
                        </h2>
                        <p class="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <a
                                class="button normal-case"
                                :href="`mailto:${SITE.email}`"
                                data-cy="SiteFooter-email-link"
                            ><span>{{ SITE.email }}</span></a>
                            <button
                                class="button button-outline cursor-pointer"
                                type="button"
                                data-cy="SiteFooter-copy-button"
                                @click="handleCopyEmail"
                            >
                                <span aria-live="polite">{{ isCopied ? 'Adresse copiée' : 'Copier' }}</span>
                            </button>
                        </p>
                    </div>

                    <div class="grid gap-10 border-t border-paper/15 pt-8 sm:grid-cols-3">
                        <nav aria-label="Compétences">
                            <ul class="space-y-0.5 text-lg">
                                <li
                                    v-for="competence in COMPETENCES"
                                    :key="competence.key"
                                >
                                    <NuxtLink
                                        class="link-underline inline-block py-1"
                                        :to="getCompetenceRoute(competence.key)"
                                        :data-cy="`SiteFooter-competence-link-${competence.key}`"
                                    >
                                        <span>{{ competence.verb }}</span>
                                    </NuxtLink>
                                </li>
                            </ul>
                        </nav>
                        <ul class="space-y-0.5 text-lg">
                            <li>
                                <NuxtLink
                                    class="link-underline inline-block py-1"
                                    :to="{ name: AppRouteEnum.METHODS }"
                                    data-cy="SiteFooter-methods-link"
                                >
                                    <span>À la main, avec l’IA</span>
                                </NuxtLink>
                            </li>
                            <li>
                                <NuxtLink
                                    class="link-underline inline-block py-1"
                                    :to="{ name: AppRouteEnum.CAREER }"
                                    data-cy="SiteFooter-career-link"
                                >
                                    <span>Mon parcours</span>
                                </NuxtLink>
                            </li>
                            <li>
                                <a
                                    class="link-underline inline-block py-1"
                                    :href="baseURL + SITE.resumeFile"
                                    download
                                    data-cy="SiteFooter-resume-link"
                                ><span>Mon CV</span></a>
                            </li>
                            <li>
                                <a
                                    class="link-underline inline-block py-1"
                                    :href="SITE.githubUrl"
                                    rel="noopener"
                                    data-cy="SiteFooter-github-link"
                                ><span>GitHub</span></a>
                            </li>
                        </ul>
                        <div class="flex flex-col items-start justify-between gap-6 sm:items-end sm:text-right">
                            <button
                                class="button button-outline cursor-pointer text-[0.8125rem]"
                                type="button"
                                :aria-pressed="isReduced"
                                data-cy="SiteFooter-motion-button"
                                @click="handleToggleMotion"
                            >
                                <span>{{ isReduced ? 'Activer les animations' : 'Réduire les animations' }}</span>
                            </button>
                            <NuxtLink
                                class="link-underline py-1 text-mist"
                                :to="{ name: AppRouteEnum.LEGAL }"
                                data-cy="SiteFooter-legal-link"
                            >
                                <span>Mentions légales et crédits</span>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.site-footer {
    background:
        radial-gradient(75% 90% at 50% 100%, var(--color-accent), transparent 72%),
        var(--color-paper);
}
</style>
