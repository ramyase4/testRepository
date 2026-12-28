import { test } from '@playwright/test';

test('Handling right click', async ({ page }) => {
  await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');
  const rightClickButton = page.locator('p span');
  await rightClickButton.click({button : 'right'});
  //await page.locator('.context-menu-item').filter({hasText: 'Copy'}).click();

  await page.locator('.context-menu-item').nth(1).click();
});