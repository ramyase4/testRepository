import { test, expect } from '@playwright/test';

test('Get User', async ({ request }) => {
  //await page.goto('https://playwright.dev/');
   const response = await request.get('https://reqres.in/api/users');
   console.log(await response.json());
   expect(response.status()).toBe(200);




   const response = await request.post('https:')
});