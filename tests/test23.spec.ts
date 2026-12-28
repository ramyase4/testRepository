import { test } from '@playwright/test';

test('Working on functions', async ({ }) => {
  //await page.goto('https://playwright.dev/');

  /*function test1() {
    console.log("Hello");
  }

  test1();*/


  /*function test2(a:number , b:number) {
    return a+b;
  }

  console.log(test2(2,4));*/

  // Anonymous function

  /*let msg = function(): String {
    return "Hello";
  }

  console.log(msg());*/

  // Anonymous function with parameters

  /*let add = function(a:number , b:number) {
    return a+b;
  }
 
 // console.log(add(10,50));*/
 

  /*let add = function(a:number , b:string) {
    return a+b;
    
  }
 
  //console.log(add(10 , "test"));*/

  // Arrow functions

  /*let greet=():void =>
  {
    console.log("Hello");
  }

  greet();*/

  // Arrow function with parameters

  let add = (a:number , b:number):number =>
  {
    return a+b;
  }
  console.log(add(10,20));

}); 