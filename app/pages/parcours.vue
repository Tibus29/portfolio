<script setup lang="ts">
import { CAREER_STEPS, SITE } from '~/data/site'
import { TOOL_GROUPS } from '~/data/tools'

const TITLE = 'Mon parcours'
const DESCRIPTION = 'Du bac NSI au BUT 3 Informatique, en alternance chez Cooperl : formation, étapes et outils.'

const { baseURL } = useRuntimeConfig().app

const pageRef = useTemplateRef('page-ref')

const { startScene, stopScene } = useScene(pageRef, (kit, root) => {
    revealTexts(kit, root)
    riseBlocks(kit, root)
})

useSeoMeta({ description: DESCRIPTION, ogTitle: TITLE, title: TITLE })

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <div ref="page-ref">
        <section
            class="relative overflow-hidden bg-night text-paper"
            data-header="dark"
            data-print="plain"
        >
            <SharedTopoLines class="text-accent opacity-10" />
            <div class="wrap relative pt-32 pb-16 lg:pt-44 lg:pb-24">
                <h1
                    class="text-giant pb-2 uppercase"
                    data-reveal
                >
                    <span class="font-grotesk block">Mon</span>
                    <span class="font-didone block text-accent">parcours</span>
                </h1>
                <div class="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2">
                    <p class="text-lead max-w-[48ch]">
                        J’étudie l’informatique à l’IUT de Lannion et je développe des applications chez Cooperl, une coopérative agroalimentaire bretonne. Trois semaines en entreprise, trois semaines en cours, depuis septembre 2025.
                    </p>
                    <div class="flex flex-col items-start gap-6">
                        <p class="text-lead max-w-[42ch] text-mist">
                            Ensuite, j’aimerais intégrer une école d’ingénieurs.
                        </p>
                        <a
                            class="button"
                            :href="baseURL + SITE.resumeFile"
                            download
                            data-cy="CareerPage-resume-link"
                        ><span>Mon CV</span></a>
                    </div>
                </div>
            </div>
        </section>

        <section
            class="bg-night text-paper"
            data-header="dark"
            data-print="plain"
        >
            <div class="wrap pb-24 lg:pb-36">
                <h2 class="sr-only">
                    Les étapes
                </h2>
                <ol class="border-b border-paper/15">
                    <li
                        v-for="step in CAREER_STEPS"
                        :key="step.title"
                        class="grid gap-x-10 gap-y-2 border-t border-paper/15 py-6 lg:grid-cols-[13rem_1.2fr_1.3fr] lg:items-baseline lg:py-8"
                        data-rise
                    >
                        <p class="text-xl font-bold text-accent">
                            {{ step.period }}
                        </p>
                        <h3 class="text-title leading-[1.06] font-bold">
                            {{ step.title }}
                        </h3>
                        <p class="max-w-[48ch] text-lg leading-snug text-mist">
                            {{ step.text }}
                        </p>
                    </li>
                </ol>
            </div>
        </section>

        <section
            class="bg-paper"
            data-header="light"
        >
            <div class="wrap section-space">
                <SharedLockup
                    first="Mes outils"
                    second="de tous les jours"
                    data-reveal
                />
                <div class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                    <div
                        v-for="group in TOOL_GROUPS"
                        :key="group.name"
                        class="border-t-2 border-ink pt-4"
                    >
                        <h3 class="text-xl font-bold">
                            {{ group.name }}
                        </h3>
                        <ul class="mt-3 space-y-1 text-lg">
                            <li
                                v-for="tool in group.tools"
                                :key="tool"
                            >
                                {{ tool }}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>
