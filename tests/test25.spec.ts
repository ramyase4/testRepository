import { test } from '@playwright/test';

test('Handling auto suggestion', async ({ page }) => {
  await page.goto('https://www.redbus.in/bus-tickets');
  await page.locator('#txtSource').fill('Mumbai');
  console.log(await page.locator('.C120_suggestions_list_area').allTextContents());
  await page.pause();
});