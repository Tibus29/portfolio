<script setup lang="ts">
import excessImage from '~/assets/images/captures/fertimobile-depassement.webp'
import loadingImage from '~/assets/images/captures/fertimobile-chargement.webp'
import validationImage from '~/assets/images/captures/fertimobile-validation.webp'

const SCREENS = [
    { alt: 'Fiche d’un article : 8 unités déjà chargées, progression de 11 sur 20', src: loadingImage, text: 'Huit big bags sont déjà partis, trois viennent d’être scannés : il en reste neuf.' },
    { alt: 'Carte rouge : 6 unités chargées pour 4 commandées, 2 en trop', src: excessImage, text: 'Un article terminé est grisé. Un dépassement passe en rouge, sans bloquer.' },
    { alt: 'Fenêtre qui liste les articles incomplets et en trop avant la validation', src: validationImage, text: 'Avant de valider, l’opérateur voit tous les écarts.' }
]
</script>

<template>
    <figure>
        <ul class="grid justify-items-center gap-12 md:grid-cols-3 md:gap-8">
            <li
                v-for="(screen, index) in SCREENS"
                :key="screen.src"
                :class="{ 'md:mt-16': index === 1 }"
                data-rise
            >
                <SharedPhoneFrame
                    :alt="screen.alt"
                    :src="screen.src"
                />
                <p class="mt-5 max-w-72 leading-snug font-medium">
                    {{ screen.text }}
                </p>
            </li>
        </ul>
        <SharedFigureCaption>Captures de Fertimobile réalisées avec des données fictives.</SharedFigureCaption>
    </figure>
</template>
