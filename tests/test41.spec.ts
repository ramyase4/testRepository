import { test , expect } from '@playwright/test';

const searchItems:string[]=['laptop', 'gift card', 'smartphone'];



// Soft assertion
test('Testing', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('.oxd-button').click();
  await expect.soft(page).toHaveTitle('OrangeHRM1');
  await page.pause();
  //await page.goBack();
  //await page.goForward();

  //await page.getByText('Employee Distribution by Location').scrollIntoViewIfNeeded();
  //await page.pause();

  //await page.getByRole('link', {name : 'My Info'}).click();
  //await page.locator('.oxd-radio-input').last().click();
  //await page.getByText('Female').click();
  //await page.pause();
});

for(const item of searchItems)
{
test(`search test for ${item}`, async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com');
  await page.locator('#small-searchterms').fill(item);
  await page.locator("input[value='Search']").click();
  await expect.soft(page.locator('h2 a').nth(0)).toContainText(item , {ignoreCase:true});
});
}