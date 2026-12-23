import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { PAGES } from './pages'

const NARROW_PHONE = { height: 740, width: 360 }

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

    test(`/${path} tient dans un petit téléphone`, async ({ page }) => {
        await page.setViewportSize(NARROW_PHONE)
        await page.goto(path)
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    })
}
