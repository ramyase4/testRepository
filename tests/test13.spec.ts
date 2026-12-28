import { test } from '@playwright/test';

test('Testing double click', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');
  await page.locator('#doubleClickBtn').dblclick();
  await page.pause();
});