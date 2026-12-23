<script setup lang="ts">
import { SITE } from '~/data/site'

const UNAVAILABLE_MESSAGE = 'Indisponible pour le moment'

const { baseURL } = useRuntimeConfig().app
const { showNotification } = useNotification()

const handleResumeClick = () => showNotification(UNAVAILABLE_MESSAGE)
</script>

<template>
    <a
        v-if="SITE.resumeFile"
        :href="baseURL + SITE.resumeFile"
        download
    ><span>Mon CV</span></a>
    <button
        v-else
        class="cursor-pointer"
        type="button"
        @click="handleResumeClick"
    >
        <span>Mon CV</span>
    </button>
</template>
