import { expect, test } from '@playwright/test';

test('Testing title of google', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Google');
});

test('Testing title of gmail', async ({ page }) => {
  await page.goto('https://www.gmail.com');
  await expect(page).toHaveTitle('Google');
});