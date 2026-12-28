//import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';

/*test('Testing faker library', async ({page}) => {
  await page.goto('https://playwright.dev/');
  
  console.log(faker.person.firstName());
  console.log(faker.person.lastName());
  console.log(faker.person.gender());
  console.log(faker.person.jobTitle());

  console.log(faker.internet.email());
  console.log(faker.internet.password);
});*/


  /*console.log(faker.person.firstName());
  console.log(faker.person.lastName());
  console.log(faker.person.gender());
  console.log(faker.person.jobTitle());

  console.log(faker.internet.email());
  console.log(faker.internet.password);*/


  import { request,expect, test } from '@playwright/test';


//const BASE_URL = "https://restful-booker.herokuapp.com";

test('Testing API', async ({ request }) => {
  //await page.goto('https://playwright.dev/');
console.log(faker.person.firstName());
  console.log(faker.person.lastName());
  console.log(faker.person.gender());
  console.log(faker.person.jobTitle());

  console.log(faker.internet.email());
  console.log(faker.internet.password);
  
});