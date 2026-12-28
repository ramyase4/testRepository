import { test , expect} from '@playwright/test';

test('Handling Webtable', async ({ page }) => {
  await page.goto('https://sdetqa.vercel.app/autoplay#tables');
  const table = await page.locator('table').first();
  const headers = table.locator('thead th');

  const rows = table.locator('tbody tr');

  // Verify row and column count
  //await expect(headers).toHaveCount(5);
  //await expect(rows).toHaveCount(4);

  console.log("Number of rows", await rows.count());


  // Read all data from 3rd row
  const thirdRowCells = rows.nth(2).locator('td');
  console.log("Third row data" , await thirdRowCells.allTextContents());


  const rowsCount = await rows.count();
  for(let r = 0; r<rowsCount; r++) {
    const cellValues = await rows.nth(r).locator('td').allInnerTexts();
    console.log(cellValues);
  }
  
});