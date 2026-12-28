import { expect, test } from '@playwright/test';
import dotenv from 'dotenv';
//import {config } from 'dotenv';

import { Buffer } from 'buffer';
dotenv.config();
//config();


test('Testing basic authentication in API', async ({request }) => {
  //await page.goto('https://playwright.dev/');


  //const tokenData = readJson();

  //const tokenData1 = readJson("./testdata1.json");

  const username = process.env.BASIC_AUTH_USERNAME;
  const password = process.env.BASIC_AUTH_PASSWORD;

  //console.log(username);
  //console.log(password);

  // To encode the credentials
  const base64Credentials = Buffer.from(`${username}:${password}`).toString('base64');
  console.log("Encoded string", base64Credentials);

  const response = await request.get('https://postman-echo.com/basic-auth', {
    headers: {
        Authorization: `Basic ${base64Credentials}`    
    }
});

//expect(response.status()).toBe(200);
const responseBody = await response.json();
console.log(responseBody);
expect(responseBody.authenticated).toBe(true);
});

function readJson(p0: string) {
  throw new Error('Function not implemented.');
}
