<script setup lang="ts">
const DELIVERIES = [
    { change: 'La date d’application s’affiche à côté du prix.', date: '24 novembre', request: 'Savoir depuis quand un tarif s’applique' },
    { change: 'Le motif apparaît au survol de la quantité.', date: '24 novembre', request: 'Comprendre pourquoi un produit est offert' },
    { change: 'Chaque page du menu a son propre rôle.', date: '24 novembre', request: 'Mieux contrôler qui voit quoi' },
    { change: 'Le filtre vérifie la quantité et le poids.', date: '10 décembre', request: '« Sans stock » veut dire zéro partout' },
    { change: 'Deux blocs distincts, et un filtre pour chacun.', date: '10 décembre', request: 'Séparer client livré et client facturé' },
    { change: 'Une vue globale, calculée par la base de données.', date: '17 décembre', request: 'Des chiffres sur tous les clients' },
    { change: 'Un double champ : la formule, puis le produit.', date: '17 décembre', request: 'Chercher un produit par sa formule' }
]
</script>

<template>
    <figure>
        <h2 class="text-2xl leading-tight font-bold">
            Sept demandes sur les vingt livrées
        </h2>
        <ul class="mt-6 border-b border-ink/20">
            <li
                v-for="delivery in DELIVERIES"
                :key="delivery.request"
                class="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 lg:grid-cols-[1.2fr_1.3fr_9rem] lg:items-baseline"
                data-rise
            >
                <strong class="text-lead leading-snug font-bold">{{ delivery.request }}</strong>
                <span class="text-lg leading-snug">{{ delivery.change }}</span>
                <span class="font-semibold text-smoke lg:text-right">{{ delivery.date }}</span>
            </li>
        </ul>
        <SharedFigureCaption>Demandes reformulées, dates vérifiées dans l’historique Git de Ferticomm (2026).</SharedFigureCaption>
    </figure>
</template>
