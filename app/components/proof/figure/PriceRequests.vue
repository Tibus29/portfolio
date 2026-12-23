<script setup lang="ts">
const DEFAULT_COUNT = 10
const MAX_COUNT = 20

const productCount = ref(DEFAULT_COUNT)

// Avant : le n-ième ajout demandait son propre prix, puis celui des n lignes présentes
const requestsBefore = computed(() => Array.from({ length: productCount.value }, (_, index) => index + 2))
const totalBefore = computed(() => requestsBefore.value.reduce((sum, requests) => sum + requests, 0))
</script>

<template>
    <figure>
        <div class="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div>
                <label
                    class="block text-2xl leading-tight font-bold"
                    for="product-count"
                >Essayez : combien de produits dans la commande ?</label>
                <input
                    id="product-count"
                    v-model.number="productCount"
                    class="range mt-6 w-full"
                    type="range"
                    min="1"
                    :max="MAX_COUNT"
                    :aria-valuetext="`${productCount} produits`"
                    data-cy="ProofFigurePriceRequests-count-input"
                >
                <p
                    class="mt-6 text-lg leading-snug"
                    aria-live="polite"
                >
                    <span>Pour </span>
                    <strong class="font-bold">{{ productCount }} {{ productCount > 1 ? 'produits' : 'produit' }}</strong>
                    <span>, l’écran envoyait </span>
                    <strong class="font-bold">{{ totalBefore }} demandes</strong>
                    <span>. Il en envoie maintenant </span>
                    <strong class="font-bold">{{ productCount }}</strong>
                    <span>.</span>
                </p>
            </div>

            <div aria-hidden="true">
                <div class="flex h-72 items-end gap-1 lg:h-96 lg:gap-1.5">
                    <div
                        v-for="(requests, index) in requestsBefore"
                        :key="index"
                        class="flex h-full flex-1 flex-col justify-end gap-[2px]"
                    >
                        <span
                            v-for="request in requests"
                            :key="request"
                            class="block max-h-4 flex-1 rounded-[2px]"
                            :class="request === requests ? 'bg-accent' : 'bg-ink/25'"
                        ></span>
                    </div>
                </div>
                <p class="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] font-semibold">
                    <span class="flex items-center gap-2"><i class="size-4 rounded-[2px] bg-accent"></i>demande utile, conservée</span>
                    <span class="flex items-center gap-2"><i class="size-4 rounded-[2px] bg-ink/25"></i>demande inutile, supprimée</span>
                </p>
            </div>
        </div>
        <SharedFigureCaption>
            Une colonne par produit ajouté. Les 10 demandes ont été mesurées dans l’application actuelle, avec des données fictives. Les 65 sont calculées d’après l’ancien code.
        </SharedFigureCaption>
    </figure>
</template>

<style scoped>
.range {
    accent-color: var(--color-ink);
    cursor: pointer;
    height: 2.75rem;
}
</style>
