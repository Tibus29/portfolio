<script setup lang="ts">
const SOURCES = [
    { columns: ['numéro', 'date', 'état'], name: 'Ancienne table', rows: [['4471', '260313', 'F'], ['4472', '0', 'L']] },
    { columns: ['id', 'date', 'état'], name: 'Nouvelle table', rows: [['12', '2026-03-19', 'DRAFT'], ['13', '2026-03-20', 'SUBMT']] }
]

const MERGED_ROWS = [
    ['Commande 4471', '13/03/2026', 'Facturée'],
    ['Commande 4472', 'sans date', 'Livrée'],
    ['Commande web 12', '19/03/2026', 'Brouillon'],
    ['Commande web 13', '20/03/2026', 'En attente de validation']
]

const QUERY = `SELECT numero, NULL AS id, vraie_date(date_6_chiffres) AS date, etat_traduit, prix
FROM anciennes_commandes

UNION

SELECT numero, id, date, etat,
       CASE WHEN conditionnement = 'Vrac'
            THEN poids * prix_unitaire
            ELSE quantite * prix_unitaire END
FROM nouvelles_commandes`
</script>

<template>
    <figure>
        <div class="grid items-center gap-8 lg:grid-cols-[1fr_auto_1.35fr]">
            <div class="grid gap-6">
                <div
                    v-for="source in SOURCES"
                    :key="source.name"
                    data-rise
                >
                    <h2 class="text-xl font-bold">
                        {{ source.name }}
                    </h2>
                    <table class="mt-2 w-full border-collapse font-mono text-[0.9375rem]">
                        <thead>
                            <tr>
                                <th
                                    v-for="column in source.columns"
                                    :key="column"
                                    class="border-b-2 border-ink py-1.5 pr-3 text-left font-normal text-smoke"
                                    scope="col"
                                >
                                    {{ column }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="row in source.rows"
                                :key="row[0]"
                            >
                                <td
                                    v-for="cell in row"
                                    :key="cell"
                                    class="border-b border-ink/15 py-2 pr-3"
                                >
                                    {{ cell }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <svg
                class="mx-auto h-16 w-24 rotate-90 text-ink lg:h-24 lg:w-32 lg:rotate-0"
                viewBox="0 0 130 100"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="5"
                aria-hidden="true"
            >
                <path d="M5 14C50 14 50 50 118 50" />
                <path d="M5 86C50 86 50 50 118 50" />
                <path d="M102 34L121 50 102 66" />
            </svg>

            <div
                class="min-w-0 overflow-x-auto rounded-lg bg-ink p-4 text-paper sm:p-5 lg:p-7"
                data-print="plain"
                data-rise
            >
                <h2 class="text-xl font-bold">
                    La liste affichée dans Ferticomm
                </h2>
                <table class="mt-3 w-full border-collapse text-[0.9375rem] sm:text-base">
                    <tbody>
                        <tr
                            v-for="row in MERGED_ROWS"
                            :key="row[0]"
                            class="border-t border-paper/20"
                        >
                            <td
                                v-for="(cell, index) in row"
                                :key="cell"
                                class="py-3 pr-3 leading-snug"
                                :class="{ 'font-bold': index === 0 }"
                            >
                                {{ cell }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div class="mt-10">
            <SharedCodeBlock
                :code="QUERY"
                title="Le principe de la requête"
            />
        </div>
        <SharedFigureCaption>Données fictives. La requête est réécrite et simplifiée : les vrais noms de tables ne sont pas publiés.</SharedFigureCaption>
    </figure>
</template>
