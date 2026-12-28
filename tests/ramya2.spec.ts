import { test } from '@playwright/test';

test('Testing import and export', async ({ page }) => {
  await page.goto('https://www.gmail.com');
});