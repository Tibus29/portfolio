<script setup lang="ts">
const PROFILES = ['Nouveau compte', 'Suivi du stock', 'Gestionnaire'] as const

const ROLES = [
    { allowed: [true, true, true], label: 'Tableau de bord' },
    { allowed: [false, false, true], label: 'Portefeuille client' },
    { allowed: [false, true, true], label: 'Consultation des commandes' },
    { allowed: [false, false, true], label: 'Prise de commande' },
    { allowed: [false, true, true], label: 'Stock' },
    { allowed: [false, false, true], label: 'Consultation des tarifs' }
]
</script>

<template>
    <figure>
        <div
            class="overflow-x-auto"
            data-rise
        >
            <table class="w-full border-collapse text-left">
                <thead>
                    <tr class="align-bottom">
                        <th
                            class="pb-4 text-lg font-bold"
                            scope="col"
                        >
                            Un rôle par page
                        </th>
                        <th
                            v-for="profile in PROFILES"
                            :key="profile"
                            class="px-1 pb-4 text-center text-sm font-bold sm:text-lg"
                            scope="col"
                        >
                            {{ profile }}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr
                        v-for="role in ROLES"
                        :key="role.label"
                        class="border-t border-ink/20"
                    >
                        <th
                            class="text-lead py-4 pr-3 leading-tight font-medium"
                            scope="row"
                        >
                            {{ role.label }}
                        </th>
                        <td
                            v-for="(isAllowed, index) in role.allowed"
                            :key="PROFILES[index]"
                            class="px-1 text-center"
                        >
                            <span
                                class="mx-auto grid size-9 place-content-center rounded-md"
                                :class="isAllowed ? 'bg-accent text-night' : 'bg-paper-dim text-smoke'"
                            >
                                <svg
                                    class="size-5"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="3"
                                    aria-hidden="true"
                                >
                                    <path :d="isAllowed ? 'M4 11l4 4 8-10' : 'M6 10h8'" />
                                </svg>
                                <span class="sr-only">{{ isAllowed ? 'oui' : 'non' }}</span>
                            </span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <SharedFigureCaption>Un nouveau compte reçoit le tableau de bord, et le gestionnaire regroupe tous les rôles. Le profil du milieu est un exemple.</SharedFigureCaption>
    </figure>
</template>
