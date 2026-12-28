import { test , expect } from '@playwright/test';

test.only('Testing dropdowns', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.locator('#dropdown').click();
  await page.locator('#dropdown').selectOption('Option 2');
  await page.pause();
});

test('Testing inputValue', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('development');
  console.log(await page.getByPlaceholder('Username').inputValue());
});

/*test('To understand textcontent', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.pause();
  //await page.locator('.oxd-button').click();
  //console.log(await page.locator('span').last().textContent());
});*/

/*test.only('To analyze errors', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Googlee');
  await page.pause();
});*/