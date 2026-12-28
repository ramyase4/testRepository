import { test, expect } from '@playwright/test';
import fs from 'fs';

function readJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Create booking', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  const createBookingData = readJson("./postrequest.json");
  const createResponse = await request.post(`${BASE_URL}/booking`, {data: createBookingData});

  // Validate status code
  expect(createResponse.status()).toBe(200);
  expect(createResponse.statusText()).toBe("OK");

  const createBooking = await createResponse.json()
  const bookingId = createBooking.bookingid
  console.log(bookingId);

  // get booking id

  const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);

  //const getResponse = await request.get(`${BASE_URL}/booking/1038`);


  console.log("Getting the booking id response");

  // Validate status code
  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe("OK");


  // Create token
  //const tokenData = readJson("./token.json");
  const tokenData = readJson("C:/Users/Ramya/OneDrive/Desktop/AM PM/Playwright Automation/tests/token.json");
  const tokenResponse = await request.post(`${BASE_URL}/auth`,{ data: tokenData});


  // Validate status code
  expect(tokenResponse.status()).toBe(200);
  expect(tokenResponse.statusText()).toBe("OK");

  const tokenJson = await tokenResponse.json();
  const token = tokenJson.token;
  console.log("Token generated :", token);

  // Partial update

  const partial_updateData = readJson("C:/Users/Ramya/OneDrive/Desktop/AM PM/Playwright Automation/patchrequest.json");
  const partial_updateResponse = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
    headers: {
      "content-type": "application/json",
      "Cookie": `token=${token}`,  
    },
    data:partial_updateData,
  });

  // Validate status code/response
  expect(partial_updateResponse.status()).toBe(200);
  expect(partial_updateResponse.statusText()).toBe("OK");

  const partial_updatedBooking = await partial_updateResponse.json();
  console.log("Partial update booking successful", partial_updatedBooking);

  // Full updation
  const updateData = readJson("C:/Users/Ramya/OneDrive/Desktop/AM PM/Playwright Automation/putrequest.json");
 
  const updateResponse = await request.put(`${BASE_URL}/booking/${bookingId}`, {
    headers: {
      "content-Type" : "application/json",
      "Cookie": `token = ${token}`,
    },
    data:updateData,
    });

    // Validate status code/response
    expect(updateResponse.status()).toBe(200);
    expect(updateResponse.statusText()).toBe("OK");

    const updatedBooking = await updateResponse.json();
    console.log("Full update booking successful:", updatedBooking);

    // Delete booking
    
    const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`,{
      headers: {
        "Content-Type":"application/json",
        "Cookie": `token = ${token}`,
      }
    });

    expect(deleteResponse.status()).toBe(201);
    expect(deleteResponse.statusText()).toBe("Created");
    console.log("Booking details are deleted");
});