import { test as base , Page} from '@playwright/test';


//test('Testing custom fixture', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
//});

// Create type of the fixture
type loggedUser= { loggedInUser:Page}


export const test = base.extend<loggedUser> ({
    loggedInUser:async({page} , use) => {
        //Login steps
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator('.oxd-button').click();
    await use(page);
   }
})


// Git lab commands

/*1. To add the code to the main repository

git add 'test60.spec.ts'

git commit -m 'I am comming the test60 file test60.spec.ts'

git push 'test60.spec.ts'

git pull 'test60.spec.ts'*/

