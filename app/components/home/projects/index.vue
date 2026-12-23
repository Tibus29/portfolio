<script setup lang="ts">
import { PROJECTS } from '~/data/projects'

const sectionRef = useTemplateRef('section-ref')

const { startScene, stopScene } = useScene(sectionRef, (kit, root) => {
    revealTexts(kit, root)
})

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <section
        id="projets"
        ref="section-ref"
        class="bg-night text-paper"
        data-header="dark"
    >
        <div class="wrap section-space">
            <div class="grid items-end gap-8 lg:grid-cols-[1.35fr_1fr]">
                <SharedLockup
                    first="Les projets"
                    second="et leurs illustrations"
                    data-reveal
                />
                <p class="text-lead max-w-[46ch] text-mist">
                    Les mêmes illustrations, rangées par projet. Une étiquette ouvre la page qui montre cette compétence.
                </p>
            </div>
            <ul class="mt-12 border-b border-paper/15 lg:mt-16">
                <HomeProjectsRow
                    v-for="project in PROJECTS"
                    :key="project.key"
                    :project
                />
            </ul>
        </div>
    </section>
</template>
