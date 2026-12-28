import { test } from '@playwright/test';

test('Working on conditional statements', async ({ }) => {
  //await page.goto('https://playwright.dev/');
  

  // If statement

  /*if(condition){
    statements;
  }*/

  /*let age:number = 16;
  if(age>=18) {
    console.log("You are eligible to vote")
  }*/

  // if-else statement
  /*if(condition)
    {
       statements;
    }
  else {
    statements;
  }*/

    /*let num:number=11;
    if(num%2==0){
        console.log("Even number");
    }
    else{
        console.log("Odd number");
    }*/

    // Nested if statement
    // Depending on the marks , display appropriate grade
    //marks>=90 - Grade A
    //marks>=75 - Grade B
    //marks>=60 - Grade C
    //Grade D

    /*let marks:number =50;
    if(marks>=90){
        console.log("Grade A");
    }
    else if (marks>=75 && marks<90){
        console.log("Grade B")
    }
    else if (marks>=60 && marks<75) {
        console.log("Grade C");
    }
    else {
        console.log("Grade D");
    }*/

    // Browser selection
    /*let browser:string = "Chrome";

    if(browser==="chrome"){
        console.log("Browser is chrome");
    }
    else if (browser ==="firefox"){
        console.log("Browser is firefox");
    }
    else if (browser==="safari"){
        console.log("Browser is safari");
    }
    else {
        console.log("Other browser")
    }*/

    // for loop

    /*var i: number = 0;
    for(i;i<5;i++) {
        if(i==4){
            break;
        }
        console.log(i)
    }*/

    /*var a:any;
    var b:any = "abc";
    for (a in b){
        console.log(b[a]);
    }*/


    const arr : string[] = ["Testing", "Development"];
    for(var ele of arr) {
        console.log(ele);
    }

    
});