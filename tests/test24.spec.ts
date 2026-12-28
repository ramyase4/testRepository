import { test ,expect } from '@playwright/test';

test('Working on webtable', async ({ page }) => {
  await page.goto('https://sdetqa.vercel.app/autoplay#tables');
  /*const table = await page.locator('table').first();
  const headers = table.locator('thead th');
  const rows = table.locator('tbody tr');

  await expect(rows).toHaveCount(4);
  await expect(headers).toHaveCount(5);
  //console.log("number of rows", await rows.count());


  // Read all data from 3rd row
  const thirdRowCells = rows.nth(3).locator('td');
  console.log("Third row data", await thirdRowCells.allTextContents());*/

  const table = await page.locator('table').last();

  const rows = table.locator('tbody tr');
  const rowCount = rows.count();

  
  
});