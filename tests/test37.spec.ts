import { test , chromium } from '@playwright/test';

test('Browser Context Demo', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  const browser = await chromium.launch();
  
  // Create contexts
  const context1 = await browser.newContext();
  const context2 = await browser.newContext();

  // Create pages
  const context1_page = await context1.newPage();
  const context2_page = await context2.newPage();

  await context1_page.goto('https://www.gmail.com');
  await context2_page.goto('https://www.gmail.com');
});