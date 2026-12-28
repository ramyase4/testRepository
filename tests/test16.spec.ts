import { test } from '@playwright/test';

/*test('@Web Testing Tagging', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.pause();
});

test('@Smoke Testing Tagging1', async ({ page }) => {
  await page.goto('https://www.gmail.com');
  await page.pause();
});*/


test('Testing Tagging', async ({ page }) => {
  let age = 16;
  console.log(typeof(age));

  let data = "testing";
  console.log(typeof(data));
});
