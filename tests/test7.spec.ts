import { test } from '@playwright/test';

test('Working on Frames', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/frames/');
  await page.locator('#frame-outer').contentFrame().getByRole('button' , {name: 'Edit'}).click();
  await page.pause();
});