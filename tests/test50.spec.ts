import { test } from '@playwright/test';
import { json } from 'node:stream/consumers';

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Testing partial update in API', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  const tokenData = "33f76caec558a91";
  const tokenResponse = await request.post(`${BASE_URL}/auth`, {data:tokenData, });
  const tokenJson = await tokenResponse.json();
  const token = tokenJson.token;
  console.log("Token generated", token);


  // Create a new booking using POST request
  //const createBookingData = readJson


  // Reading data from json
  
    const jsonFile = "./post_request_body.json";
    const requestBody = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));
  
    // Send the post request
  
    const response = await request.post(`${BASE_URL}/booking`, {data:requestBody})
    const responseBody = await response.json()
  


  // Partial update the booking

  const updateData = await request.patch(`${BASE_URL}/booking`, {data: createBookingData});

  const updateData = await request.patch(
    ''
  )

});