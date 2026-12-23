<script setup lang="ts">
const { notification } = useNotification()
</script>

<template>
    <div
        class="pointer-events-none fixed inset-x-4 bottom-6 z-60 flex justify-center lg:bottom-10"
        role="status"
        data-print="hidden"
        data-cy="Notification-message"
    >
        <Transition name="notification">
            <p
                v-if="notification"
                class="rounded-control bg-accent px-6 py-4 text-base leading-tight font-bold text-night shadow-2xl sm:text-lg"
            >
                <span>{{ notification }}</span>
            </p>
        </Transition>
    </div>
</template>

<style scoped>
.notification-enter-active,
.notification-leave-active {
    transition:
        opacity 0.4s var(--ease-swift),
        transform 0.4s var(--ease-swift);
}

.notification-enter-from,
.notification-leave-to {
    opacity: 0;
    transform: translateY(1.5rem);
}
</style>
