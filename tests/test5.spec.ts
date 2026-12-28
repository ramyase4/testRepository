import { test , expect} from '@playwright/test';

test('Working on checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.locator('input[type="checkbox"]').first().check();
  await page.locator('input[type="checkbox"]').first().uncheck();
  await expect(page.locator('input[type="checkbox"]').first()).toBeChecked();
});