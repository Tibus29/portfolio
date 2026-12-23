<script setup lang="ts">
import formImage from '~/assets/images/captures/ferticomm-commande.webp'
import freeQuantityImage from '~/assets/images/captures/ferticomm-gratuite.webp'

const STEPS = [
    { month: 'Mars', text: 'Une fenêtre avec des boutons plus et moins.' },
    { month: 'Avril', text: 'Un motif devient obligatoire.' },
    { month: 'Mai', text: 'Les boutons se grisent au lieu d’afficher une erreur.' },
    { month: 'Juin', text: 'Saisie au clavier, avec des limites claires.' }
]
</script>

<template>
    <figure>
        <div data-rise>
            <SharedScreenFrame
                alt="Écran de commande de Ferticomm : trois produits, leurs quantités, leur poids, leur prix et le total"
                :src="formImage"
            />
        </div>
        <div class="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div data-rise>
                <SharedScreenFrame
                    alt="Fenêtre de saisie d’une quantité gratuite, avec un motif obligatoire"
                    :src="freeQuantityImage"
                />
            </div>
            <div>
                <h2 class="text-2xl leading-tight font-bold">
                    La quantité gratuite, version après version
                </h2>
                <ol class="mt-4 border-b border-ink/20">
                    <li
                        v-for="step in STEPS"
                        :key="step.month"
                        class="grid grid-cols-[5rem_1fr] gap-4 border-t border-ink/20 py-3"
                    >
                        <strong class="font-bold">{{ step.month }}</strong>
                        <span>{{ step.text }}</span>
                    </li>
                </ol>
            </div>
        </div>
        <SharedFigureCaption>Captures de Ferticomm réalisées avec des données fictives.</SharedFigureCaption>
    </figure>
</template>
