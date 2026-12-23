<script setup lang="ts">
import { ProofFigureEnum } from '~/types/content'
import { ProofFigureAccessRights, ProofFigureBranches, ProofFigureDelta, ProofFigureFeedback, ProofFigureLoading, ProofFigureMergedOrders, ProofFigureOrderForm, ProofFigurePriceRequests, ProofFigureReview } from '#components'

const props = defineProps<{
    figure: ProofFigureEnum
}>()

const FIGURES = {
    [ProofFigureEnum.ACCESS_RIGHTS]: ProofFigureAccessRights,
    [ProofFigureEnum.BRANCHES]: ProofFigureBranches,
    [ProofFigureEnum.DELTA]: ProofFigureDelta,
    [ProofFigureEnum.FEEDBACK]: ProofFigureFeedback,
    [ProofFigureEnum.LOADING]: ProofFigureLoading,
    [ProofFigureEnum.MERGED_ORDERS]: ProofFigureMergedOrders,
    [ProofFigureEnum.ORDER_FORM]: ProofFigureOrderForm,
    [ProofFigureEnum.PRICE_REQUESTS]: ProofFigurePriceRequests,
    [ProofFigureEnum.REVIEW]: ProofFigureReview
}

const figureComponent = computed(() => FIGURES[props.figure])
</script>

<template>
    <section
        class="bg-paper"
        data-header="light"
    >
        <div class="wrap py-16 lg:py-24">
            <component :is="figureComponent" />
        </div>
    </section>
</template>
