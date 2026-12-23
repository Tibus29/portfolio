<script setup lang="ts">
const sectionRef = useTemplateRef('section-ref')

const { startScene, stopScene } = useScene(sectionRef, (kit, root) => {
    revealTexts(kit, root)
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        ref="section-ref"
        class="relative overflow-hidden bg-ink text-paper"
        data-header="dark"
    >
        <SharedTopoLines class="text-accent opacity-10" />
        <div class="wrap section-space relative text-center">
            <SharedSignature class="mx-auto mb-8 hidden w-80 stroke-4 text-accent calm:block" />
            <p
                class="text-display mx-auto max-w-[19ch] uppercase"
                data-reveal
            >
                <span class="font-grotesk">Je construis des applications </span>
                <span class="font-didone text-accent-soft">utiles</span>
                <span class="font-grotesk">, de la </span>
                <span class="font-didone text-accent-soft">base de données</span>
                <span class="font-grotesk"> jusqu’aux mains de ceux qui s’en </span>
                <span class="font-didone text-accent-soft">servent</span>
                <span class="font-grotesk">.</span>
            </p>
        </div>
    </section>
</template>
