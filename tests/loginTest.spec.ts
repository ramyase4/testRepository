import { test, expect } from '@playwright/test';

//import {customtest} from './Utils/test-base';

//import { loginOrangeHrm } from './pageobjects.js/loginOrangeHrmPage';
//import { drainableProtocol } from 'node:stream/iter';

//const {loginPage} =  require('./pageobjects.js/loginOrangeHrmPage')

//const dataset = require("./testdata.json")

//import dataset from "./testdata1.json";

//import dataset from "./testdata1.json";

import dataset from "./testdata1.json";

/*for(const data of dataset) {

test(`Login to Orange HRM application for ${data.username}`, async ({ page }) => {

//test('Login to Orange HRM application', async ({ page }) => {

    const LoginPage = new loginPage(page)

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    LoginPage.login(data.username , data.password);
    await page.pause();
});*/


/*customtest.only('Testing login' , async ({page , testData}) => {
//test('Login to Orange HRM application', async ({ page }) => {

    const LoginPage = new loginPage(page)

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    LoginPage.login(testData.username , testData.password);
    await page.pause();
});*/


for(const data of dataset) {

//customtest.only(`Login to Orange HRM application for ${data.username}`, async ({ page }) => {


test.only(`Login to Orange HRM application for ${data}`)
customtest.only('Testing login' , async ({page , data}) => {
//test('Login to Orange HRM application', async ({ page }) => {

    //const LoginPage = new loginPage(page)

    const loginPage = await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


    loginPage
    LoginPage.login(data.username , data.password);
    await page.pause();
});
}