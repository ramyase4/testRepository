import { test } from '@playwright/test';

test('Testing fixtures', async ({ browser }) => {
  //await page.goto('https://playwright.dev/');

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https:///www.google.com");
  await page.pause();
});