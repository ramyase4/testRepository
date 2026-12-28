import { expect, test } from '@playwright/test';

const BASE_URL = "https://restful-booker.herokuapp.com";

test('Testing API', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  const requestPayload = {
    firstname : "Jim1",
    lastname : "Brown1",
    totalprice : 1000,
    depositpaid : true,
    bookingdates : {
        checkin : "2026-12-01",
        checkout : "2026-08-05",
    },
    additionalneeds : "Breakfast",
  }

  // Send the post request
  const response = await request.post(`${BASE_URL}/booking`,{data:requestPayload})
  const responseBody = await response.json();


  // print the response
  console.log(responseBody);


  // Validate the status code / response
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  

  // Console booking fields

  const booking = await responseBody.booking;
  console.log(booking.firstname);
  console.log(booking.lastname);
  console.log(booking.totalprice);
  console.log(booking.depositpaid);
  console.log(booking.bookingdates.checkin);
  console.log(booking.bookingdates.checkout);
  console.log(booking.additionalneeds);

  // Validate response body
  expect(responseBody).toHaveProperty("bookingid");
  expect(responseBody.bookingid).toEqual(expect.any(Number));

  // Validation of fields

  expect(responseBody.booking.firstname).toEqual('Jim1');
  expect(responseBody.booking.lastname).toEqual('Brown1');
  expect(responseBody.booking.totalprice).toEqual(1000);
  expect(responseBody.booking.depositpaid).toEqual(true);
  expect(responseBody.booking.bookingdates.checkin).toEqual('2026-12-01');
  expect(responseBody.booking.bookingdates.checkout).toEqual('2026-08-05');
  expect(responseBody.booking.additionalneeds).toEqual('Breakfast');
});