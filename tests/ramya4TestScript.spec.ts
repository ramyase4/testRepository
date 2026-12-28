import {test , expect } from '@playwright/test';
import { SingupPage } from './ramya4SignUpPage.spec';

test.only('Testing', async ({ page }) => {
  const testPassword  = 'Test@1234';
  let signedUpUser : { username:string ; password : string} | undefined;
  const singupPage = new SingupPage(page);

  signedUpUser = {
    username : `ramya_${Date.now()}`,
    password : testPassword
  };

  await page.goto('https://www.demoblaze.com/index.html');
  singupPage.navigateToSignup();
  await page.pause();
  singupPage.fillUsername(signedUpUser.username);
  singupPage.fillPassword(signedUpUser.password);

  await page.pause();
  singupPage.signUpButtonClick();
  await page.pause();
});