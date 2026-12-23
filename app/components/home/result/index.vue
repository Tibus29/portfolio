<script setup lang="ts">
const BEFORE = 65
const AFTER = 10
const HEADLINE_SLUG = '65-demandes-de-prix-ramenees-a-10'

const FACTS = [
    { label: 'retours de présentation livrés en moins d’un mois', slug: '20-retours-de-presentation-livres', value: '20' },
    { label: 'commits de correction après relecture', slug: '24-corrections-apres-relecture', value: '24' },
    { label: 'matinée pour relier la base de données à l’écran mobile', slug: 'une-commande-plusieurs-chargements', value: '1' }
]

const headlineProof = findProof(HEADLINE_SLUG)

const sectionRef = useTemplateRef('section-ref')
const displayedValue = ref(AFTER)

const { startScene, stopScene } = useScene(sectionRef, (kit, root) => {
    revealTexts(kit, root)
    riseBlocks(kit, root)

    const counter = { value: BEFORE }
    kit.gsap.to(counter, {
        duration: 1.6,
        ease: 'power3.inOut',
        onStart: () => (displayedValue.value = BEFORE),
        onUpdate: () => (displayedValue.value = Math.round(counter.value)),
        scrollTrigger: { once: true, start: 'top 60%', trigger: root },
        value: AFTER
    })
    kit.gsap.from('.result-arrow path', { drawSVG: '0%', duration: 0.9, ease: 'power2.inOut', scrollTrigger: { once: true, start: 'top 60%', trigger: root } })
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        ref="section-ref"
        class="overflow-hidden bg-night text-paper"
        data-header="dark"
    >
        <div class="wrap pb-24 lg:pb-44">
            <h2>
                <span class="sr-only">{{ headlineProof?.title }}</span>
                <span
                    class="flex items-center gap-[2vw] text-[clamp(6.5rem,31vw,27rem)] leading-[0.78]"
                    aria-hidden="true"
                >
                    <span class="font-grotesk text-mist/55">{{ BEFORE }}</span>
                    <svg
                        class="result-arrow w-[13vw] shrink-0 text-accent"
                        viewBox="0 0 120 60"
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="7"
                    >
                        <path d="M5 33C30 24 70 26 112 30" />
                        <path d="M88 10C98 18 106 24 113 30 104 37 96 44 90 52" />
                    </svg>
                    <span class="font-grotesk">{{ displayedValue }}</span>
                </span>
            </h2>
            <div class="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <p
                        class="text-title max-w-[17ch] uppercase"
                        data-reveal
                    >
                        <span class="font-grotesk">demandes au serveur, </span>
                        <span class="font-didone text-accent-soft">pour dix produits</span>
                    </p>
                    <p class="text-lead mt-5 max-w-[42ch] text-mist">
                        {{ headlineProof?.summary }}
                    </p>
                    <NuxtLink
                        v-if="headlineProof"
                        class="button mt-7"
                        :to="getProofRoute(headlineProof)"
                        data-cy="HomeResult-proof-link"
                    >
                        <span>Voir comment</span>
                    </NuxtLink>
                </div>
                <ul class="grid content-start">
                    <li
                        v-for="fact in FACTS"
                        :key="fact.slug"
                        class="border-t border-paper/15"
                        data-rise
                    >
                        <NuxtLink
                            v-if="findProof(fact.slug)"
                            class="group grid grid-cols-[5.5rem_1fr] items-center gap-4 py-5 lg:grid-cols-[8rem_1fr]"
                            :to="getProofRoute(findProof(fact.slug)!)"
                            :data-cy="`HomeResult-fact-link-${fact.slug}`"
                        >
                            <span class="font-grotesk text-6xl leading-none transition-colors duration-300 group-hover:text-accent lg:text-7xl">{{ fact.value }}</span>
                            <span class="max-w-[28ch] text-lg leading-snug text-mist">{{ fact.label }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>
