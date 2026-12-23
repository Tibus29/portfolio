<script setup lang="ts">
import { METHOD_CHANGES, METHOD_ROLES } from '~/data/methods'
import { PROOFS } from '~/data/proofs'
import { MethodEnum } from '~/types/content'

const TITLE = 'À la main, avec l’IA'
const DESCRIPTION = 'Un an à développer sans assistant, puis une nouvelle façon de travailler : ce que l’IA a changé dans mon métier.'

const handMadeProofs = PROOFS.filter(({ method }) => method === MethodEnum.HAND_MADE)
const assistedProofs = PROOFS.filter(({ method }) => method === MethodEnum.ASSISTED)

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
                    <span class="font-grotesk block">À la main,</span>
                    <span class="font-didone block text-accent">avec l’IA</span>
                </h1>
                <p class="text-lead mt-10 max-w-[56ch] lg:mt-14">
                    J’ai appris à développer juste avant que le métier change. J’ai donc connu les deux façons de travailler, et je veux garder le meilleur de chacune.
                </p>
            </div>
        </section>

        <section
            id="a-la-main"
            class="bg-paper"
            data-header="light"
        >
            <div class="wrap section-space grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                    <SharedLockup
                        first="À la main"
                        second="d’abord"
                        data-reveal
                    />
                    <p class="mt-4 text-lg font-semibold text-smoke">
                        De septembre 2025 à octobre 2026
                    </p>
                </div>
                <div>
                    <p class="text-lead max-w-[58ch]">
                        Pendant ma première année d’alternance, j’ai écrit mon code ligne par ligne. J’ai cherché mes erreurs, refait des requêtes plusieurs fois et corrigé après les relectures de mes collègues. C’est plus lent, mais c’est là que j’ai appris à lire un code, à comprendre une base de données et à repérer ce qui cloche.
                    </p>
                    <MethodsProofList
                        class="mt-10"
                        :proofs="handMadeProofs"
                    />
                </div>
            </div>
        </section>

        <section
            id="avec-l-ia"
            class="relative overflow-hidden bg-ink text-paper"
            data-header="dark"
            data-print="plain"
        >
            <SharedTopoLines class="text-accent opacity-10" />
            <div class="wrap section-space relative">
                <div class="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                    <div>
                        <SharedLockup
                            first="Avec l’IA"
                            second="ensuite"
                            data-reveal
                        />
                        <p class="mt-4 text-lg font-semibold text-mist">
                            Depuis novembre 2026
                        </p>
                    </div>
                    <p class="text-lead max-w-[58ch]">
                        Après une formation de trois jours, j’ai écrit ma propre méthode. Je découpe le travail entre quatre rôles, chacun avec ses droits et un nombre d’essais limité. Je garde la main sur ce qui compte : comprendre le besoin, décider, et vérifier.
                    </p>
                </div>
                <ol class="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
                    <li
                        v-for="role in METHOD_ROLES"
                        :key="role.name"
                        class="flex min-h-60 flex-col rounded-lg border-2 border-paper/20 p-5"
                        data-rise
                    >
                        <h3 class="font-didone text-3xl leading-none uppercase lg:text-2xl xl:text-3xl">
                            {{ role.name }}
                        </h3>
                        <p class="mt-4 leading-snug">
                            {{ role.text }}
                        </p>
                        <p class="mt-auto pt-6 text-[0.9375rem] leading-snug font-bold text-accent">
                            {{ role.limit }}
                        </p>
                    </li>
                </ol>
                <MethodsProofList
                    class="mt-14 lg:ml-auto lg:max-w-[58%]"
                    :proofs="assistedProofs"
                />
            </div>
        </section>

        <section
            class="bg-paper"
            data-header="light"
        >
            <div class="wrap section-space">
                <SharedLockup
                    first="Plus de contrôle,"
                    second="plus de liberté"
                    data-reveal
                />
                <ul class="mt-12 border-b border-ink/20 lg:mt-16">
                    <li
                        v-for="change in METHOD_CHANGES"
                        :key="change.topic"
                        class="grid gap-x-10 gap-y-3 border-t border-ink/20 py-7 lg:grid-cols-[1fr_1.3fr_1.3fr]"
                    >
                        <h3 class="font-grotesk text-title uppercase">
                            {{ change.topic }}
                        </h3>
                        <p class="text-lg leading-snug">
                            <strong class="block text-[0.9375rem] font-semibold text-smoke">Avant</strong>
                            <span>{{ change.before }}</span>
                        </p>
                        <p class="text-lg leading-snug font-semibold">
                            <strong class="block text-[0.9375rem] font-semibold text-smoke">Maintenant</strong>
                            <span>{{ change.after }}</span>
                        </p>
                    </li>
                </ul>
                <div
                    class="mt-16 grid gap-8 rounded-lg bg-night p-6 text-paper lg:grid-cols-[1fr_1.6fr] lg:p-12"
                    data-print="plain"
                    data-rise
                >
                    <h2 class="font-didone text-title uppercase">
                        Et ce site ?
                    </h2>
                    <p class="text-lead max-w-[54ch]">
                        Ce portfolio a été développé avec l’aide d’un assistant IA, Claude, à partir de mes projets et de mon historique Git. Il n’illustre donc aucune compétence ici : ce sont mes projets qui parlent.
                    </p>
                </div>
            </div>
        </section>
    </div>
</template>
