import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:5199';

export default defineConfig({
    testDir: './tests/e2e',
    forbidOnly: !!process.env.CI,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL,
        locale: 'en-US',
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: {
        command: 'npm run vite:dev -- --host 127.0.0.1 --port 5199 --strictPort',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
    },
});
