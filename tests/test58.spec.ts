//import { test } from '@playwright/test';

import {test , expect} from "./test59.spec";
//import {expect} from '@playwright/test';

test('Testing login', async ({ page , loggedInUser }) => {
  //await page.goto('https://playwright.dev/');
  console.log("Testing login");
});

test('Testing login assertion', async ({ page , loggedInUser }) => {
  //await page.goto('https://playwright.dev/');
  console.log("Testing login assertion");
});

test('Testing login home page', async ({ page , loggedInUser }) => {
  //await page.goto('https://playwright.dev/');
  console.log("Testing home page");
});