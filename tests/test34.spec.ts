import { test } from '@playwright/test';

test('Testing Data Types', async ({ page }) => {
  //await page.goto('https://playwright.dev/');


  let age:number = 20;
  let price=25.5;
  let big=423423;


  console.log("Age:",age);
  console.log("Price:",price);
  console.log("Big:",big);

  console.log(typeof(age));


  // String data type
  // Single quote
  // Double quote
  // Backtick


  let data='ramya';
  console.log(data);

  let data1:string="ramya1";
  console.log(data1);

  let firstName:string="John";
  let lastName:string="Kenedy";


  let greeting:string=`Hello ${firstName} ${lastName}`;
  console.log(greeting);


  // Boolean type
  // Represents true/false values

  let isStudent:boolean=true;
  let hasJob:boolean=false;


  console.log("Is Student", isStudent);
  console.log("Has job", hasJob);


  // Null and Undefined
  // Special types for absence of value
  
  let emptyValue:null=null;
  let notAssigned:undefined=undefined;
  
  console.log(emptyValue);
  console.log(notAssigned);

  let price1:number;
  console.log(price1);  // Undefined

  // Any type
  //loses typescript benefits

  let value:any="welcome";
  console.log(typeof(value));


  value=100;
  console.log(typeof(value));

  value=true;
  console.log(typeof(value));


  console.log(value);

// UNION TYPE - Combine multiple types

  let id :number| string|boolean;

  id=123;
  console.log(id);

  id="testing";
  console.log(id);

  id=true;
  console.log(id);


  let a:number=10, b:number=10;

  // Airthmetic operations


//const base: number = 2;
//const exponent: number = 3;

//const result = base ** exponent; // 8 (equivalent to 2 * 2 * 2)

  
  console.log(a+b);
  console.log(b-a);
  console.log(a*b);
  console.log(a/b);
  console.log(a%b);
  console.log(5**4);


  // Assignment operators

  a=10;
  b=2;

  console.log(a+=b);  // a=a+b
  console.log(a-=b);  // a=a-b
  console.log(a*=b);  // a=a*b
  console.log(b/=a);  // a=a/b
  console.log(a%=b);  //a=a%b

  // Relational operators
  a=20;
  b=20;

  console.log(a>b);
  console.log(a<b);
  console.log(a<=b);
  console.log(a>=b);
  console.log(a!=b);
  console.log(a==b);
});