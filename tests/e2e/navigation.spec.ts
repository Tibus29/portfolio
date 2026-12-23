import { expect, test } from '@playwright/test'

test('une carte mène à la compétence, puis à une illustration, en haut de page', async ({ page }) => {
    await page.goto('')
    await page.locator('[data-cy="HomeCompetencesCard-link-optimiser"]').click()
    await expect(page.locator('h1')).toContainText('Optimiser')
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)

    await page.locator('[data-cy="CompetenceProofsCard-link-65-demandes-de-prix-ramenees-a-10"]').click()
    await expect(page.locator('h1')).toContainText('65 demandes de prix')
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)

    await page.goBack()
    await expect(page.locator('h1')).toContainText('Optimiser')
})

test('le menu s’ouvre au clavier et se ferme avec Échap', async ({ page }) => {
    await page.goto('parcours/')
    const button = page.locator('[data-cy="SiteHeader-menu-button"]')
    const menu = page.locator('#menu')
    await expect(menu).toBeHidden()

    await button.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toBeVisible()
    await expect(button).toHaveAttribute('aria-expanded', 'true')

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()

    await button.click()
    await page.locator('[data-cy="SiteMenuItem-link-Gérer"]').click()
    await expect(page.locator('h1')).toContainText('Gérer')
    await expect(menu).toBeHidden()
})

test('le choix de réduire les animations est retenu', async ({ page }) => {
    await page.goto('parcours/')
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
    await page.locator('[data-cy="SiteFooter-motion-button"]').click()
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
})

test('le simulateur de demandes de prix suit le curseur', async ({ page }) => {
    await page.goto('competences/optimiser/65-demandes-de-prix-ramenees-a-10/')
    const figure = page.locator('figure').first()
    await expect(figure).toContainText('65 demandes')
    await page.locator('#product-count').fill('4')
    await expect(figure).toContainText('14 demandes')
})

test('une adresse inconnue affiche la page 404', async ({ page }) => {
    const response = await page.goto('une-page-qui-n-existe-pas/')
    expect(response?.status()).toBe(404)
    await expect(page.locator('[data-cy="ErrorPage-home-button"]')).toBeVisible()
})

test('« Mon CV » annonce qu’il est indisponible, sans rien télécharger', async ({ page }) => {
    const notification = page.locator('[data-cy="Notification-message"]')
    const downloads: string[] = []
    page.on('download', (download) => downloads.push(download.suggestedFilename()))

    for (const button of ['CareerPage-resume-link', 'SiteFooter-resume-link', 'SiteMenu-resume-link']) {
        await page.goto('parcours/')
        await expect(notification).toBeEmpty()
        if (button.startsWith('SiteMenu')) await page.locator('[data-cy="SiteHeader-menu-button"]').click()
        await page.locator(`[data-cy="${button}"]`).click()
        await expect(notification).toHaveText('Indisponible pour le moment')
    }
    expect(downloads).toEqual([])
})

test('les liens qui quittent le site s’ouvrent dans un nouvel onglet', async ({ page }) => {
    await page.goto('')
    const links = await page.locator('a[href^="http"]').all()
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) await expect(link).toHaveAttribute('target', '_blank')
})

test.describe('sans JavaScript', () => {
    test.use({ javaScriptEnabled: false })

    test('l’accueil et une illustration restent entièrement lisibles', async ({ page }) => {
        await page.goto('')
        await expect(page.locator('[data-card]')).toHaveCount(6)
        await expect(page.getByText('De Snake')).toBeVisible()
        await page.goto('competences/conduire/20-retours-de-presentation-livres/')
        await expect(page.getByText('J’ai tenu la liste à jour')).toBeVisible()
    })
})
