// @ts-check
import { test } from '@playwright/test';

test('@web1 Testing tagging', async ({ page }) => {
  await page.goto('https://www.google.com');
});

test('@smoke', async ({ page }) => {
  await page.goto('https://www.gmail.com');
})

test('@smoke1', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
})

test.only('testing', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
})