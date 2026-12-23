<script setup lang="ts">
import { SIGNATURE_STROKES } from '~/data/signature'

const maskId = useId()
</script>

<template>
    <svg
        viewBox="0 0 1364 312"
        fill="currentColor"
        stroke="currentColor"
        stroke-linejoin="round"
        stroke-width="0"
        aria-hidden="true"
    >
        <!-- Un masque suit le geste du stylo et découvre le trait : animer ce geste donne l'impression d'écrire -->
        <template
            v-for="({ gesture, shape }, index) in SIGNATURE_STROKES"
            :key="gesture"
        >
            <mask
                :id="`${maskId}-${index}`"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1364"
                height="312"
            >
                <path
                    :d="gesture"
                    fill="none"
                    stroke="#fff"
                    stroke-linecap="round"
                    stroke-width="18"
                />
            </mask>
            <path
                :d="shape"
                :mask="`url(#${maskId}-${index})`"
            />
        </template>
    </svg>
</template>
