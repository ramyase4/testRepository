import { test } from '@playwright/test';
import fs from 'fs';
//import { request } from 'http';
//import { request } from 'http';

  // Utility function to read json

  function readJson(filePath:string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    //const data = ".//testdata1.json";
    //return JSON.parse(data);

    //console.log(data);


  }

  const BASE_URL = "https://restful-booker.herokuapp.com";



test('Testing post , put , delete API requests', async ({ request }) => {
  //await page.goto('https://playwright.dev/');
  //const createBookingData = readJson("C:\Users\Ramya\OneDrive\Desktop\AM PM\Playwright Automation\postRequest.json");

  const createBookingData = readJson("C:/Users/Ramya/OneDrive/Desktop/AM PM/Playwright Automation/postRequest.json");

  //console.log(createBookingData.json);

  //console.log(createBookingData.)


  const createResponse = await request.post(`${BASE_URL}`, {data: createBookingData});
  
  //const createResponse = await request.post(`${BASE_URL}/`, {data: createBookingData});
  const createdBooking = createResponse.json();
  console.log(createdBooking);
});