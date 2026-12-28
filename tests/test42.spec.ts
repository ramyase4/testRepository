import { test ,expect} from '@playwright/test';

/*test('New tab handling', async ({ browser }) => {
  //await page.goto('https://playwright.dev/');

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://sdetqa.vercel.app/autoplay');
  const [newTab] = await Promise.all(
    [
      context.waitForEvent('page'),
      page.locator('button', {hasText: 'New Tab'}).click()

    ]
  )

  console.log(newTab.title());
  await page.pause();

  await expect(newTab).toHaveTitle(/Playwright/);
  await expect(newTab).toHaveURL(/playwright.dev/);

});*/

test.only('Testing single upload functionality', async ({page }) => {
  await page.goto('https://sdetqa.vercel.app/autoplay');

  // Upload single file

  const singleFileInput = page.locator('#singleFileInput');
  const uploadSingleButton = page.getByRole('button', {name:'Upload Single File'});
  const uploadStatus = page.locator('#singleFileStatus');

  await singleFileInput.setInputFiles("C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_fields_and_relationship.docx");
  await uploadSingleButton.click();

  await expect(uploadStatus).toHaveText(/Car_fields_and_relationship.docx/);
  await page.pause();
});

// Multiple files upload
test.only('Testing multiple upload functionality', async ({page }) => {
  await page.goto('https://sdetqa.vercel.app/autoplay');

  const multpleFileInput = page.locator('#multipleFilesInput');


  const uploadMultipleButton = page.getByRole('button', {name:'Upload Multiple Files'});
  const uploadStatus = page.locator('#multipleFilesStatus');

  await multpleFileInput.setInputFiles(["C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_fields_and_relationship.docx", "C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_data.csv"]);
  await uploadMultipleButton.click();

  //await expect(uploadStatus).toHaveText(/Car_fields_and_relationship.docx/);
  await expect(uploadStatus).toContainText(/Car_fields_and_relationship.docx/);
  await expect(uploadStatus).toContainText(/Car_data.csv/);
  await page.pause();
});