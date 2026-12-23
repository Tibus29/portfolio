<script setup lang="ts">
const route = useRoute()
const proof = findProof(String(route.params.proof))
// L'adresse doit associer l'illustration à sa compétence principale, sinon la même page aurait six adresses
if (!proof || proof.competence !== route.params.competence) throw createError({ fatal: true, statusCode: 404, statusMessage: 'Cette illustration n’existe pas' })

const nextProof = getNextProof(proof.slug)

const pageRef = useTemplateRef('page-ref')

const { startScene, stopScene } = useScene(pageRef, (kit, root) => {
    revealTexts(kit, root)
    riseBlocks(kit, root)
})

useSeoMeta({ description: proof.summary, ogTitle: proof.title, title: proof.title })

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <div ref="page-ref">
        <template v-if="proof">
            <ProofHeader :proof />
            <ProofFigure :figure="proof.figure" />
            <ProofStory :proof />
            <SharedNextLink
                label="Illustration suivante"
                :title="nextProof.title"
                :to="getProofRoute(nextProof)"
            />
        </template>
    </div>
</template>
