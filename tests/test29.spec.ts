import { test } from '@playwright/test';


// One way of handling calendars
test('Handling calendars', async ({ page }) => {
  await page.goto('https://www.redbus.in/bus-tickets');
  //await page.locator('#txtOnwardCalendar').fill('25-Dec-2026');
 

  // Second method of handling calendars

  const expectedYear = "2026";
  const expectedMonth = "Dec";
  const expectedDate = "15";

  await page.getByPlaceholder('ONWARD DATE').click();

  while(true) {
    const currentMonthYear = await page.locator('.calwid__year-month').textContent();
    if(currentMonthYear?.includes(expectedMonth) && currentMonthYear.includes(expectedYear)){
      break;
    }
    await page.locator('.calwid__btn-next-month').click();
  }

  const dates = await page.$$(".calwid__day  ");
  for(const dt of dates) {
    if(await dt.textContent()==expectedDate) {
      await dt.click();
    }
  }

  await page.pause();
});