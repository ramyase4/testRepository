import { test } from '@playwright/test';

test('Testing class', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  class employee {
    display() {
        console.log("I am in display method");
    }
  }

  let emp = new employee();
  emp.display();

});