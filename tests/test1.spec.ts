import { expect, test } from '@playwright/test';

/*test('Testing', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('.oxd-button').click();
  await expect(page).toHaveTitle('OrangeHRM');
  await page.pause();
  await page.goBack();
  await page.goForward();

  await page.getByText('Employee Distribution by Location').scrollIntoViewIfNeeded();
  await page.pause();

  await page.getByRole('link', {name : 'My Info'}).click();
  //await page.locator('.oxd-radio-input').last().click();
  await page.getByText('Female').click();
  await page.pause();
});

test('Working on keyboard actions', async ({ page }) => {
  await page.goto('https://gotranscript.com/text-compare');
  await page.getByPlaceholder('Paste one version of the text here.').fill('Hello!');
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Control+C');
  await page.keyboard.down('Tab');
  await page.keyboard.press('Control+V');
  await page.pause();
});


test('Second test', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.goBack();
  await page.goForward();
});

test.only('Checking title of the page', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Google');
});

test('Taking screenshot', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.screenshot({path: 'screenshot.png'});

  await page.locator('#sI1XGe').screenshot({path: 'screenshot1.png'});
});*/

test('Testing', async ({ page }) => {
test.only('Checking title of the page', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Google');
});

test('Checking title of the page', async ({ page }) => {
  await page.goto('https://www.gmail.com');
  await expect(page).toHaveTitle('Google');
});

