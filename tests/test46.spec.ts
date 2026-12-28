import { test, expect } from '@playwright/test';

test('Testing no authentication', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);

  // Send get request

  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

  // Verify status code

  expect(response.status()).toBe(200);

  // Read response body
  const responseBody = await response.json();
  console.log(responseBody);


  // Validate response

  expect(responseBody.userId).toBe(1);

  expect(responseBody.id).toBe(1);
  expect(responseBody).toHaveProperty('title');
  expect(responseBody).toHaveProperty('body');

  // Basic authentication

  // https://postman-echo.com/basic-auth

  //username :postman
  //password : password

  


});