import { test } from '@playwright/test';

test('Working on radio buttons', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('.oxd-button').click();
  await page.getByRole('link', {name : 'My Info'}).click();
  //await page.locator('.oxd-radio-input').last().click();
  await page.getByText('Female').click();
  await page.pause();
});