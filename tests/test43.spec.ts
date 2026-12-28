import { expect, test } from '@playwright/test';

test('Upload Single File', async ({ page }) => {
await page.goto('https://sdetqa.vercel.app/autoplay');
const singleFileInput = await page.locator('#singleFileInput');
const uploadSingleButton = await page.getByRole('button', {name:'Upload Single File'});
const uploadStatus = page.locator('#singleFileStatus');

await singleFileInput.setInputFiles('C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_data.csv');
await uploadSingleButton.click();

await expect(uploadStatus).toHaveText(/Car_data.csv/);
await page.pause();
});


test('Upload Multiple Files', async ({ page }) => {
await page.goto('https://sdetqa.vercel.app/autoplay');
const multpleFileInput = await page.locator('#multipleFilesInput');
const uploadMultipleButton = await page.getByRole('button', {name:'Upload Multiple Files'});
const uploadStatus = page.locator('#multipleFilesStatus');

await multpleFileInput.setInputFiles(["C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_data.csv", "C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_fields_and_relationship.docx"]);
await uploadMultipleButton.click();

await expect(uploadStatus).toContainText(/Car_data.csv/);
await expect(uploadStatus).toContainText(/Car_fields_and_relationship.docx/);
await page.pause();
});