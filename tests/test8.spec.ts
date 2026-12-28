import { test } from '@playwright/test';

test('Working on hover', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');
  //await page.getByRole('img' , {name :'User Avatar'}).first().hover();
  await page.getByRole('img' , {name :'User Avatar'}).nth(0).hover();
  await page.getByRole('img' , {name :'User Avatar'}).nth(1).hover();
 //await page.getByRole('img' , {name :'User Avatar'}).last().hover();
 await page.getByRole('img' , {name :'User Avatar'}).nth(2).hover();
 await page.pause();
});