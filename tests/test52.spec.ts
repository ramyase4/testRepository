import { expect, test } from '@playwright/test';


test.describe.configure({mode: 'serial'});

test('Testing reports', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  await page.goto('https://www.google.com');
  await page.pause();
  await expect(page).toHaveTitle('Google');
});

test('Testing reports1', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  await page.goto('https://www.gmail.com');
  await page.pause();
  await expect(page).toHaveTitle('Googlee');
});