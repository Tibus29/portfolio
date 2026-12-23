<script setup lang="ts">
const route = useRoute()
const competence = findCompetence(String(route.params.competence))
if (!competence) throw createError({ fatal: true, statusCode: 404, statusMessage: 'Cette compétence n’existe pas' })

const nextCompetence = getNextCompetence(competence.key)

const pageRef = useTemplateRef('page-ref')

const { startScene, stopScene } = useScene(pageRef, (kit, root) => {
    revealTexts(kit, root)
    riseBlocks(kit, root)
})

useSeoMeta({ description: competence.summary, ogTitle: `${competence.verb}, compétence du BUT Informatique`, title: competence.verb })

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <div ref="page-ref">
        <template v-if="competence">
            <CompetenceHeader :competence />
            <CompetenceAbilities :competence />
            <CompetenceProofs :competence />
            <CompetenceProgression :competence />
            <SharedNextLink
                label="Compétence suivante"
                :title="nextCompetence.verb"
                :to="getCompetenceRoute(nextCompetence.key)"
            />
        </template>
    </div>
</template>
