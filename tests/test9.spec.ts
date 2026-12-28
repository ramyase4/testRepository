import { test } from '@playwright/test';

test('Working on drag and drop', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
  const sourceElement = page.locator('#column-a');
  const targetElement = page.locator('#column-b');
  await sourceElement.dragTo(targetElement);
  page.pause();
});