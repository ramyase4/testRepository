import { test , expect } from '@playwright/test';

test('Working on defualt locators of Playwright', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  //const buttonName = page.getByRole('button', {name : 'Login'});
  //await expect(buttonName).toBeVisible();
  //await expect(buttonName).toBeEnabled();

  //await page.getByRole('link' , {name: 'OrangeHRM, Inc'}).click();

  //await expect(buttonName).toBeEnabled();

  //const textName = page.getByText('Login').first();
  //await expect(textName).toBeVisible();

  //await expect(page.getByAltText('company-branding')).toBeVisible();

  await page.getByPlaceholder('Username').fill('testing');
  await page.getByPlaceholder('Username').fill('development')
  page.pause();
});