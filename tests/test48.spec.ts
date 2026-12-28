import { expect, test } from '@playwright/test';

test('Testing no authentication', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  // Send get request
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

  // Verify status code

  expect(response.status()).toBe(200);


  // Read response body
  const responseBody = await response.json();
  console.log(responseBody);

  console.log(responseBody.userId);
  console.log(responseBody.id);
  console.log(responseBody.title);
  console.log(responseBody.body);


  // Validate response

  expect(responseBody.userId).toBe(1);
  expect(responseBody.id).toBe(1);
  expect(responseBody).toHaveProperty('title');
  expect(responseBody).toHaveProperty('body');
  expect(responseBody.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
  expect(responseBody.body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');

});