<script setup lang="ts">
import { DESKTOP_QUERY } from '~/utils/animation'

// La valeur donne la place de la branche dans le graphe, d'un bord (0) à l'autre (1)
enum BranchEnum {
    COLLEAGUE = 0,
    MAIN = 0.5,
    MINE = 1
}

// Place dans le temps, de cette étape (0) à la suivante (1), puis branche
type TPoint = [time: number, branch: BranchEnum]

interface IStep {
    branch: BranchEnum
    commits?: TPoint[]
    date: string
    isConflict?: boolean
    lines: { branch: BranchEnum, points: TPoint[] }[]
    text: string
    title: string
}

const STEP_DELAY_S = 0.45

const BRANCHES = [
    { color: 'text-smoke', key: BranchEnum.COLLEAGUE, name: 'Branche de mon collègue' },
    { color: 'text-ink', key: BranchEnum.MAIN, name: 'Branche principale' },
    { color: 'text-accent', key: BranchEnum.MINE, name: 'Ma branche' }
]

const MAIN_LINE: IStep['lines'][number] = { branch: BranchEnum.MAIN, points: [[0, BranchEnum.MAIN], [1, BranchEnum.MAIN]] }
const MY_LINE: IStep['lines'][number] = { branch: BranchEnum.MINE, points: [[0, BranchEnum.MINE], [1, BranchEnum.MINE]] }

const STEPS: IStep[] = [
    {
        branch: BranchEnum.MAIN,
        commits: [[0.4, BranchEnum.MINE], [0.58, BranchEnum.MINE], [0.66, BranchEnum.COLLEAGUE]],
        date: '21 octobre',
        lines: [
            { branch: BranchEnum.COLLEAGUE, points: [[0, BranchEnum.MAIN], [0.35, BranchEnum.COLLEAGUE], [0.72, BranchEnum.COLLEAGUE], [1, BranchEnum.MAIN]] },
            { branch: BranchEnum.MINE, points: [[0, BranchEnum.MAIN], [0.35, BranchEnum.MINE], [1, BranchEnum.MINE]] },
            MAIN_LINE
        ],
        text: 'Nos deux branches partent de la version 0.1.0.',
        title: 'Départ commun'
    },
    {
        branch: BranchEnum.MAIN,
        date: '20 novembre',
        lines: [MY_LINE, MAIN_LINE],
        text: 'Mon collègue ajoute la lecture par le terminal à la branche principale : version 0.2.0.',
        title: 'Son ajout'
    },
    {
        branch: BranchEnum.MINE,
        date: '24 novembre',
        lines: [MY_LINE, MAIN_LINE, { branch: BranchEnum.MAIN, points: [[0.35, BranchEnum.MAIN], [1, BranchEnum.MINE]] }],
        text: 'Je retire de ma branche la lecture par caméra et ses réglages.',
        title: 'Ma suppression'
    },
    {
        branch: BranchEnum.MINE,
        date: '24 novembre',
        isConflict: true,
        lines: [{ branch: BranchEnum.MINE, points: [[0, BranchEnum.MINE], [0.35, BranchEnum.MINE], [1, BranchEnum.MAIN]] }, MAIN_LINE],
        text: 'Je récupère la branche principale : il a écrit ses réglages là où j’ai supprimé ceux de la caméra. Je garde son ajout et ma suppression.',
        title: 'Conflit'
    },
    {
        branch: BranchEnum.MAIN,
        date: '24 novembre',
        lines: [{ branch: BranchEnum.MAIN, points: [[0, BranchEnum.MAIN], [0.6, BranchEnum.MAIN]] }],
        text: 'Ma branche rejoint la branche principale : version 0.2.1.',
        title: 'Fusion'
    }
]

const { startScene, stopScene } = useScene(useTemplateRef('figure-ref'), ({ gsap }, root) => {
    // Les lignes se tracent dans le sens du temps : vers la droite, ou vers le bas sur un petit écran
    const hidden = window.matchMedia(DESKTOP_QUERY).matches ? 'inset(-20% 120% -20% -20%)' : 'inset(-20% -20% 120% -20%)'

    gsap.timeline({ scrollTrigger: { once: true, start: 'top 70%', trigger: root } })
        .fromTo('.graph-lines', { clipPath: hidden }, { clearProps: 'clipPath', clipPath: 'inset(-20% -20% -20% -20%)', duration: STEP_DELAY_S, ease: 'none', stagger: STEP_DELAY_S })
        .from('.graph-point', { autoAlpha: 0, duration: 0.4, ease: 'back.out(2)', scale: 0, stagger: STEP_DELAY_S }, 0)
})

const getColor = (branch: BranchEnum) => BRANCHES.find(({ key }) => key === branch)?.color

// Un changement de branche se dessine en courbe ; sur une même branche, la courbe est droite
const getPath = (points: TPoint[]) => points.map(([time, branch], index) => {
    const previous = points[index - 1]
    if (!previous) return `M${time} ${branch}`

    const middle = (previous[0] + time) / 2
    return `C${middle} ${previous[1]} ${middle} ${branch} ${time} ${branch}`
}).join('')

onMounted(startScene)
onBeforeUnmount(stopScene)
</script>

<template>
    <figure ref="figure-ref">
        <div class="graph">
            <ul class="mb-10 flex flex-wrap gap-x-6 gap-y-2 font-bold lg:mb-0">
                <li
                    v-for="branch in BRANCHES"
                    :key="branch.key"
                    class="graph-label flex items-center gap-2"
                    :style="{ '--branch': branch.key }"
                >
                    <i
                        class="h-1.5 w-7 rounded-full bg-current lg:hidden"
                        :class="branch.color"
                    ></i>
                    <span>{{ branch.name }}</span>
                </li>
            </ul>
            <ol class="graph-steps">
                <li
                    v-for="(step, index) in STEPS"
                    :key="step.title"
                    class="graph-step"
                    :style="{ '--branch': step.branch }"
                >
                    <svg
                        class="graph-lines"
                        viewBox="0 0 1 1"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <g>
                            <path
                                v-for="line in step.lines"
                                :key="getPath(line.points)"
                                :class="getColor(line.branch)"
                                :d="getPath(line.points)"
                            />
                            <template
                                v-for="[time, branch] in step.commits"
                                :key="`${time}-${branch}`"
                            >
                                <path
                                    class="graph-commit text-ink"
                                    :d="`M${time} ${branch}h.0001`"
                                />
                                <path
                                    class="graph-commit-center text-paper"
                                    :d="`M${time} ${branch}h.0001`"
                                />
                            </template>
                        </g>
                    </svg>
                    <span
                        class="graph-point grid place-content-center rounded-full border-4 border-ink font-bold"
                        :class="step.isConflict ? 'bg-ink text-paper' : 'bg-paper'"
                    >{{ index + 1 }}</span>
                    <strong class="block text-xl leading-tight font-bold">{{ step.title }}</strong>
                    <span class="mt-0.5 block text-[0.9375rem] font-semibold text-smoke">{{ step.date }}</span>
                    <span class="mt-2 block leading-snug">{{ step.text }}</span>
                </li>
            </ol>
        </div>
        <SharedFigureCaption>Schéma simplifié : l’ordre des points et les dates suivent l’historique Git de Fertimobile (2026).</SharedFigureCaption>
    </figure>
</template>

<style scoped>
/* Le temps va vers le bas sur un petit écran, et vers la droite sur un grand */
.graph {
    --depth: 3rem;
    --point: 2rem;
}

.graph-step {
    padding-bottom: 2rem;
    padding-left: calc(var(--depth) + var(--point) + 1rem);
    position: relative;
}

.graph-point {
    height: var(--point);
    left: calc(var(--branch) * var(--depth));
    position: absolute;
    top: 0;
    width: var(--point);
}

.graph-lines {
    height: 100%;
    left: calc(var(--point) / 2);
    overflow: visible;
    position: absolute;
    top: calc(var(--point) / 2);
    width: var(--depth);
}

/* Les tracés sont écrits pour un grand écran : ici, le temps et les branches échangent leurs axes */
.graph-lines g {
    transform: matrix(0, 1, 1, 0, 0, 0);
}

.graph-lines path {
    fill: none;
    stroke: currentcolor;
    stroke-linecap: round;
    stroke-width: 6px;
    vector-effect: non-scaling-stroke;
}

.graph-lines .graph-commit {
    stroke-width: 18px;
}

.graph-lines .graph-commit-center {
    stroke-width: 9px;
}

@media (min-width: 1024px) {
    .graph {
        --depth: 12rem;
        --point: 2.75rem;
        --top: 1.5rem;

        padding-top: var(--top);
        position: relative;
    }

    .graph-label {
        left: 9%;
        position: absolute;
        top: calc(var(--top) + var(--point) / 2 + var(--branch) * var(--depth) + 0.9rem);
    }

    .graph-label:first-child {
        left: 4%;
        top: 0;
    }

    .graph-label:nth-child(2) {
        left: 27%;
        transform: translateY(calc(-100% - 1.8rem));
    }

    .graph-steps {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
    }

    .graph-step {
        padding: calc(var(--depth) + var(--point) + 3.25rem) 1.25rem 0 0;
    }

    .graph-point {
        left: 0;
        top: calc(var(--branch) * var(--depth));
    }

    .graph-lines {
        height: var(--depth);
        width: 100%;
    }

    .graph-lines g {
        transform: none;
    }

    .graph-lines path {
        stroke-width: 8px;
    }

    .graph-lines .graph-commit {
        stroke-width: 24px;
    }

    .graph-lines .graph-commit-center {
        stroke-width: 12px;
    }
}

/* À l'impression, le graphe est complet même si son animation n'a pas encore eu lieu */
@media print {
    .graph-lines {
        clip-path: none !important;
    }

    .graph-point {
        opacity: 1 !important;
        transform: none !important;
        visibility: visible !important;
    }
}
</style>
