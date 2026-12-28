import { test } from '@playwright/test';

test('Testing loops', async ({ }) => {
  //await page.goto('https://playwright.dev/');

  /*let i:number=1;
  while(i<=5) {
    console.log(i);
    i++;
  }*/

  // Arrays

  /*let names:any=[];
  names[0]="Testing";
  names[1]="Development";
  names[2]="Support";
  names[3]=1234;*/
  /*console.log(names);
  console.log(names[0]);
  console.log(names[1]);
  console.log(names[2]);
  console.log(names[3]);*/

  /*for(let i=0;i<names.length;i++) {
    console.log(names[i]);
 }*/

    let fruits:String[]= ['apple','banana','orange','mango','kiwi'];
        console.log('Printing fruits along with index using for loop');
        /*for(let i in fruits){
            //console.log(i, fruits[i]);
            console.log(i)

        } */

            /*for(let x of fruits){
                console.log(`${x}`);
            }*/
      
            // Iterating using for -- in loop

            for(let i in fruits)
            {
              console.log(fruits[i]);
            }

            // iterating using for -- of loop

            for(let value of fruits)
            {
              console.log(value);
            }


            // Passing an array to the function

            function search(ele:number , arr:number[]):boolean
              {
                for(let i=0;i<arr.length;i++){
                  if(arr[i]===ele)
                  {
                    return true;   // element found
                  } 
                }
                return false;
              }

              let arr:number[]=[10,20,30,40,50];
              console.log(search(60, arr));  // true

              // A function takes an array and returns an array

              function capitalizeWords(arr:String[]):string[]
              {
                let result:string[]=[];
                 for(let i=0;i<arr.length;i++) {
                  result[i] = arr[i].toUpperCase();
              }
             return result;
            }

            let words:string[]=["hello","world","typescript"];
            console.log(capitalizeWords(words));
          
});