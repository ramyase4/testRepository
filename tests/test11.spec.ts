import { test } from '@playwright/test';

test('Testing scolling', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('.oxd-button').click();
  await page.getByText('Employee Distribution by Location').scrollIntoViewIfNeeded();
  await page.pause();
});