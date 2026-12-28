import { test , expect } from '@playwright/test';
//import * as fs from 'fs'
import * as fs from 'fs';

import {readFile} from "fs/promises"


import * as fsPromise from 'fs'




const BASE_URL = "https://restful-booker.herokuapp.com";

test('Create booking with json data', async ({ request }) => {
  //await page.goto('https://playwright.dev/');

  // Reading data from json

  const jsonFile = "./post_request_body.json";
  const requestBody = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));

  //const requestBody1 = JSON.parse(fs.readFile)

  // Send the post request

  const response = await request.post(`${BASE_URL}/booking`, {data:requestBody})
  const responseBody = await response.json()



  // Print the response

  console.log(responseBody);


  
  // static payload

  const requestPayload = {
    firstname : "Jim",
    lastname : "Brown",
    totalprice : 1000,
    depositpaid : true,
    booingdates : {
        checkin : "2026-08-01",
        checkout : "2026-08-05",
    },
    additionalneeds : "Breakfast"    
}


// Validate booking fields

//const booking = await respon

});