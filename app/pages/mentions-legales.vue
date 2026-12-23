<script setup lang="ts">
import { SITE } from '~/data/site'

const TITLE = 'Mentions légales et crédits'

useSeoMeta({ description: 'Éditeur, hébergeur, données personnelles et crédits du portfolio de Thélio Bleuzen.', ogTitle: TITLE, title: TITLE })
</script>

<template>
    <div
        class="bg-paper"
        data-header="light"
    >
        <div class="wrap grid gap-10 pt-32 pb-24 lg:grid-cols-[1fr_1.6fr] lg:pt-44 lg:pb-36">
            <h1 class="text-display uppercase">
                <span class="font-grotesk block">Mentions</span>
                <span class="font-didone block">légales</span>
            </h1>
            <div class="legal max-w-[64ch] space-y-10 text-lg">
                <section>
                    <h2>Éditeur</h2>
                    <p>
                        {{ SITE.firstName }} {{ SITE.lastName }}, étudiant. Contact :
                        <a
                            class="link-underline"
                            :href="`mailto:${SITE.email}`"
                            data-cy="LegalPage-email-link"
                        >{{ SITE.email }}</a>.
                    </p>
                </section>
                <section>
                    <h2>Hébergeur</h2>
                    <p>GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
                </section>
                <section>
                    <h2>Données personnelles</h2>
                    <p>Ce site ne dépose aucun cookie et ne mesure pas l’audience. Seul votre choix de réduire les animations est retenu, dans votre navigateur. GitHub enregistre l’adresse IP des visiteurs pour des raisons de sécurité.</p>
                </section>
                <section>
                    <h2>Projets présentés</h2>
                    <p>Ferticomm et Fertimobile sont des applications de Cooperl. Leurs captures sont publiées avec l’accord de l’entreprise et ne montrent que des données fictives. Les extraits de code sont réécrits.</p>
                </section>
                <section>
                    <h2>Crédits</h2>
                    <p>Direction artistique inspirée du site de Lando Norris, réalisé par le studio OFF+BRAND. Aucun de ses éléments n’est repris. Polices : Mona Sans (GitHub) et Gloock (Duong Tran), sous licence libre SIL OFL. Animations : GSAP et Lenis. Le site a été développé avec l’aide d’un assistant IA, Claude.</p>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.legal h2 {
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 0.5rem;
}
</style>
