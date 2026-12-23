import { defineConfig, devices } from '@playwright/test'

const BASE_URL = 'http://127.0.0.1:4173/portfolio/'

export default defineConfig({
    forbidOnly: !!process.env.CI,
    fullyParallel: true,
    reporter: 'list',
    retries: process.env.CI ? 1 : 0,
    testDir: 'tests/e2e',
    // En local, le Chrome installé suffit ; en intégration continue, Playwright fournit le sien
    use: { ...devices['Desktop Chrome'], baseURL: BASE_URL, channel: process.env.CI ? undefined : 'chrome' },
    webServer: { command: 'node scripts/serve-build.mjs', reuseExistingServer: !process.env.CI, url: BASE_URL }
})
