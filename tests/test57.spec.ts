//import { test } from '@playwright/test';

const base = import('@playwright/test');


customtest = base.

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
});