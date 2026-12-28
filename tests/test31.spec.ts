import { test } from '@playwright/test';

test('Testing inheritance', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  class A {
    test1() {
        console.log("I am in test1 method");
    }

    test2() {
        console.log("I am in test2 method");
    }

  }

  class B extends A {
    test3() {
        console.log("I am in test3 method");
    }

    test4() {
        console.log("I am in test4 method");
    }
  }

  let b = new B();
  b.test3();
  b.test4();
  b.test1();
  b.test2();
});