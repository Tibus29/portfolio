import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://tibus29.github.io'
const BASE_URL = '/portfolio/'

// Posé avant l'affichage : sans JavaScript, ou si le visiteur préfère moins de mouvement,
// les scènes animées restent dans leur version statique, sans saut de mise en page.
const MOTION_SCRIPT = `(function(){var r=false;try{r=localStorage.getItem('motion')==='reduced'}catch(e){}
document.documentElement.dataset.motion=r||matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full'})()`

// Les adresses de l'ancien site mènent à leur équivalent
const LEGACY_REDIRECTS = {
    '/bash.html': `${BASE_URL}competences/administrer/`,
    '/bdd.html': `${BASE_URL}competences/gerer/`,
    '/knn.html': `${BASE_URL}competences/optimiser/`,
    '/monSite.html': BASE_URL,
    '/reseau.html': `${BASE_URL}competences/administrer/`,
    '/snake.html': `${BASE_URL}competences/realiser/`
}

export default defineNuxtConfig({
    modules: ['@nuxt/eslint'],

    app: {
        baseURL: BASE_URL,
        head: {
            htmlAttrs: { lang: 'fr' },
            link: [{ href: `${BASE_URL}favicon.svg`, rel: 'icon', type: 'image/svg+xml' }],
            meta: [
                { content: 'width=device-width, initial-scale=1', name: 'viewport' },
                { content: '#f4f4ed', name: 'theme-color' }
            ],
            script: [{ innerHTML: MOTION_SCRIPT, tagPosition: 'head' }]
        }
    },

    compatibilityDate: '2026-12-01',
    experimental: {
        prerenderErrorPages: true,
        viewTransition: true
    },
    nitro: {
        prerender: { crawlLinks: true, failOnError: true, routes: ['/', ...Object.keys(LEGACY_REDIRECTS)] },
        preset: 'github_pages'
    },

    devtools: { enabled: false },
    telemetry: false,

    css: ['~/assets/css/main.css'],

    routeRules: Object.fromEntries(Object.entries(LEGACY_REDIRECTS).map(([path, redirect]) => [path, { redirect }])),

    build: { transpile: ['gsap'] },
    vite: { plugins: [tailwindcss()] },
    hooks: {
        // Sans cela, l'accueil télécharge d'avance les captures de toutes les autres pages
        'build:manifest': (manifest) => {
            Object.values(manifest).forEach((entry) => {
                entry.prefetch = false
            })
        }
    },

    runtimeConfig: {
        public: { siteUrl: `${SITE_URL}${BASE_URL}` }
    }
})
