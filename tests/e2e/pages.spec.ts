import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { PAGES } from './pages'

const SCREEN_HEIGHT = 800
const SCREEN_WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440, 1920]

// Un mot coupé occupe deux lignes, un mot trop long sort de sa colonne
const findMisfitWords = () => {
    const misfits: string[] = []
    const range = document.createRange()
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (texts.nextNode()) {
        const text = texts.currentNode as Text
        let column = text.parentElement
        if (!column || column.closest('script, style, svg, pre, .sr-only, [aria-hidden="true"], [aria-live]')) continue
        while (column.parentElement && getComputedStyle(column).display.startsWith('inline')) column = column.parentElement
        for (const { 0: word, index } of text.data.matchAll(/[^\s-]+/g)) {
            range.setStart(text, index)
            range.setEnd(text, index + word.length)
            const lines = new Set([...range.getClientRects()].map(({ top }) => Math.round(top)))
            if (lines.size > 1 || range.getBoundingClientRect().right > column.getBoundingClientRect().right + 1) misfits.push(word)
        }
    }
    return misfits
}

for (const path of PAGES) {
    test(`/${path} s’affiche sans erreur et reste accessible`, async ({ page }) => {
        const problems: string[] = []
        page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
        page.on('pageerror', (error) => problems.push(error.message))
        page.on('response', (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`))

        await page.emulateMedia({ reducedMotion: 'reduce' })
        const response = await page.goto(path)
        expect(response?.status()).toBe(200)
        await expect(page.locator('h1')).toHaveCount(1)
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')

        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(violations.map(({ id, nodes }) => `${id} : ${nodes[0]?.target}`)).toEqual([])
        expect(problems).toEqual([])
    })

    test(`/${path} tient sur tous les écrans, sans couper un mot`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.goto(path)
        for (const width of SCREEN_WIDTHS) {
            await page.setViewportSize({ height: SCREEN_HEIGHT, width })
            await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `page plus large que ${width} px`).toBeLessThanOrEqual(0)
            await expect.poll(() => page.evaluate(findMisfitWords), `mots mal placés à ${width} px`).toEqual([])
        }
    })
}
