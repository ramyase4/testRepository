import { test } from '@playwright/test';

test('Testing looping', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

// If statement
  let age:number = 20;
  if(age>=18) {
    console.log("You are eleigible for vote");
  }

// If else statement

/*if(condition)
{
    statements;

}

else {
    statements;
}*/



let num:number=11;
if(num%2==0){
    console.log("Even number")
}
else{
    console.log("Odd number");
}

// Nested if else

    /*if(condition1)
    {
        statements;
    }
    else if(condition2)
    {
        statements;
    }
    else
    {
        statements;
    }*/



// Nested if statement
// Depending on the marks , display appropriate grade
//marks>=90 - Grade A
// marks>=75 - Grade B
// marks>= 60- Grade C
// Grade D


let marks:number = 90;

if(marks>=90 &&marks <=100) {
    console.log("Grade A");
}

else if(marks >=75 && marks<90) {
    console.log("Grade B")
}
else if (marks>=60 && marks<75) {
    console.log("Grade C");
}
else {
    console.log("Grade D");
}

// Browser selection
let browser:string = "internet";

if(browser==="chrome"){
    console.log("Browser is chrome");
}
else if(browser==="firefox") {
    console.log("Browser is firefox");
}
else if(browser==="safari") {
    console.log("Browser is safari");
}
else {
    console.log("Other browser");
}
});