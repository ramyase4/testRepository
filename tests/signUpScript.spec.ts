import { test } from '@playwright/test';
import { signupPage } from './signUpPage.spec';

test('Testing Sign up', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  let signedUpUser : { username:string ; password:string};
  //const signupPage = new signupPage(page);

  const page2 = new signupPage(page);
  
  signedUpUser = {
    //username : `ramya_${Date.now()}`,
    username : "ramya1",
    password : 'testPassword'
  };

  await page.goto('https://www.demoblaze.com/index.html');


  await page.pause();

  //page2.signup(signedUpUser.username , signedUpUser.password);

  page2.navigateToSignup();
  page2.fillUsername(signedUpUser.username);

  await page.pause();
  page2.fillPassword(signedUpUser.password);
  await page.pause();
  page2.signUpButtonClick();
  await page.pause();
});