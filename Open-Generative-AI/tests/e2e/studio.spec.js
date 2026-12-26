import { test, expect } from '@playwright/test';

test('loads Image Studio and navigates to Video Studio', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Open Generative AI/);
    await expect(page.getByRole('heading', { level: 1, name: 'Image Studio' })).toBeVisible();

    const prompt = page.getByPlaceholder('Describe the image you want to create');
    await prompt.fill('A lighthouse at sunset');
    await expect(prompt).toHaveValue('A lighthouse at sunset');

    await page.getByRole('navigation').getByText('Video', { exact: true }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Video Studio' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Image Studio' })).toHaveCount(0);
});
