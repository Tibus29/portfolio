<script setup lang="ts">
import type { NuxtError } from '#app'
import reliefImage from '~/assets/images/portrait-relief-accent.webp'

const props = defineProps<{
    error: NuxtError
}>()

const NOT_FOUND_CODE = 404

const isNotFound = computed(() => props.error.statusCode === NOT_FOUND_CODE)
const message = computed(() => (isNotFound.value ? 'Cette page n’existe pas, ou plus.' : 'Une erreur est survenue. Rechargez la page, ou revenez à l’accueil.'))

useSeoMeta({ title: isNotFound.value ? 'Page introuvable' : 'Erreur' })

const handleGoHome = () => clearError({ redirect: '/' })
</script>

<template>
    <main class="relative grid min-h-svh place-content-center justify-items-center overflow-hidden bg-ink px-4 text-center text-paper">
        <SharedTopoLines class="text-accent opacity-10" />
        <h1 class="font-grotesk relative flex items-center text-[clamp(8rem,34vw,30rem)] leading-[0.8]">
            <span class="sr-only">{{ isNotFound ? 'Erreur 404' : 'Erreur' }}</span>
            <span aria-hidden="true">4</span>
            <span
                class="mx-[0.04em] block size-[0.72em] overflow-hidden rounded-full"
                aria-hidden="true"
            >
                <img
                    class="size-full scale-150 object-cover object-[50%_35%]"
                    :src="reliefImage"
                    alt=""
                    width="1200"
                    height="1200"
                >
            </span>
            <span aria-hidden="true">4</span>
        </h1>
        <p class="text-lead relative mt-10">
            {{ message }}
        </p>
        <button
            class="button relative mt-6 cursor-pointer"
            type="button"
            data-cy="ErrorPage-home-button"
            @click="handleGoHome"
        >
            <span>Retour à l’accueil</span>
        </button>
    </main>
</template>
