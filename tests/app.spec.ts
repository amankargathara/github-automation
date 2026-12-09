import {test,expect} from '@playwright/test'
test('Application should open', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Welcome/);
});