<script setup lang="ts">
const ITEM_COUNT = 160
const CHANGED_ITEMS = [7, 38, 61, 90, 113, 149]

enum SendModeEnum {
    ALL = 'all',
    DELTA = 'delta'
}

const MODES = [
    { label: 'Tout envoyer', value: SendModeEnum.ALL },
    { label: 'Seulement les différences', value: SendModeEnum.DELTA }
]

const sendMode = ref(SendModeEnum.DELTA)
const sentCount = computed(() => (sendMode.value === SendModeEnum.ALL ? ITEM_COUNT : CHANGED_ITEMS.length))

const isSent = (item: number) => sendMode.value === SendModeEnum.ALL || CHANGED_ITEMS.includes(item)
</script>

<template>
    <figure>
        <div class="grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div>
                <fieldset>
                    <legend class="text-2xl leading-tight font-bold">
                        Que reçoit le partenaire à chaque appel ?
                    </legend>
                    <div class="mt-5 flex flex-col gap-2">
                        <label
                            v-for="mode in MODES"
                            :key="mode.value"
                            class="flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-4 font-semibold transition-colors duration-300 has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-accent"
                            :class="{ 'bg-paper-dim': sendMode !== mode.value }"
                        >
                            <input
                                v-model="sendMode"
                                class="accent-accent"
                                type="radio"
                                name="send-mode"
                                :value="mode.value"
                                :data-cy="`ProofFigureDelta-mode-input-${mode.value}`"
                            >
                            <span>{{ mode.label }}</span>
                        </label>
                    </div>
                </fieldset>
                <p
                    class="mt-6 text-lg leading-snug"
                    aria-live="polite"
                >
                    <strong class="font-grotesk block text-7xl leading-none">{{ sentCount }}</strong>
                    <span class="mt-2 block">articles envoyés sur {{ ITEM_COUNT }}</span>
                </p>
            </div>
            <div
                class="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 lg:gap-1.5"
                aria-hidden="true"
            >
                <span
                    v-for="item in ITEM_COUNT"
                    :key="item"
                    class="aspect-square rounded-[3px] transition-all duration-500"
                    :class="[isSent(item) ? 'bg-ink' : 'scale-75 bg-ink/12', { 'bg-accent! ring-2 ring-ink': isSent(item) && CHANGED_ITEMS.includes(item) }]"
                    :style="{ transitionDelay: `${(item % 20) * 12}ms` }"
                ></span>
            </div>
        </div>
        <SharedFigureCaption>Schéma illustratif : le nombre d’articles et de changements est un exemple, pas une mesure.</SharedFigureCaption>
    </figure>
</template>
