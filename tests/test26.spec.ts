// @ts-check
import { test } from '@playwright/test';

test('testing', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  class employee {
    /*display() {
        console.log("I am in display method");
    }*/

    displayWithAruguments(name :string , age:number){
      name = name;
      age = age;
      console.log(name);
      console.log(age);
    } 

}

let emp = new employee();
//emp.display();
emp.displayWithAruguments("ramya" , 16);
});