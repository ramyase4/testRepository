import { test, expect } from '@playwright/test';
import { config } from 'dotenv';
import dotenv from 'dotenv';
import { profileEnd } from 'node:console';

import { Buffer } from 'node:buffer';



config();
dotenv.config();


// Basic auth

  //https://postman-echo.com/basic-auth

  //username: postman
  //password : password


test('Testing basic authentication', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  const username = process.env.BASIC_AUTH_USERNAME;
  const password = process.env.BASIC_AUTH_PASSWORD;

  // this will convert data to encode string format


  const base64CRedentials = Buffer.from(`${username}:${password}`).toString('base64');
  console.log("Encoded string", base64CRedentials);




  


});