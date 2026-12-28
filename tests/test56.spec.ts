import { test , expect} from '@playwright/test';

/*test('Testing browser fixture', async ({ browser }) => {
  //await page.goto('https://playwright.dev/');

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.google.com');

  //await page.goto('https://www.google.com');
  //await page.pause();
});*/

test('Testing page fixture', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  //const context = await browser.newContext();
  //const page = await context.newPage();
  await page.goto('https://www.google.com');

  //await page.goto('https://www.google.com');
  //await page.pause();
});


/*test('Testing request fixture', async ({ request }) => {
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
});*/