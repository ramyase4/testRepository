import { test } from '@playwright/test';

test('Testing data types', async ({ }) => {
  //await page.goto('https://playwright.dev/');
  
  /*let age:number = 20;
  let price = 25.5;
  let big = 423423;

  console.log(typeof(age));
  console.log(typeof(price));
  console.log(typeof(big));

  let data:string = "testing";
  console.log(typeof(data));*/

  //let data = "testing";
  //console.log(data);

  //let data1 = 'development';
  //console.log(data1);

  //let firstName:string = "testing";
  //let lastName :string = "development";

  //let data:string = `Hello ${firstName} ${lastName}`; 
  //let data1:string = `Hello {firstName} {lastName}`;
  //console.log(data);
  //console.log(data1);


  //"Testing", "Development"

  /*let data5 = "Testing";
  let data6 = "Development"

  let data7 = '"'+data5+','+data6;
  console.log(data7);*/

  // Boolean type

  /*let isStudent:boolean = true;
  let hasJob:boolean=false;

  console.log("Is Student", isStudent);
  console.log("Has Job", hasJob);

  let data = true;
  console.log(typeof(data));*/

  //let price:number;
  //console.log(price);

  // any type

  /*let value:any="welcome";
  console.log(typeof(value));


  value=100;
  console.log(typeof(value));

  value=true;
  console.log(typeof(value));*/

  // Union type - Combine multiple types

  /*let id:number|string;

  id=123;
  console.log(id);

  id="testing";
  console.log(id);

  //id=true;
  //console.log(id);

  console.log(typeof(id));*/

  // Airthmatic operators

  /*let a:number=10 , b:number=10;
  
  console.log(a+b);
  console.log(a-b);
  console.log(a*b);
  console.log(a/b);
  console.log(a%b);
  console.log(5**2);*/

  // Relational operators

  /*let a=20;
  let b=20;

  console.log(a>b);
  console.log(a<b);
  console.log(a<=b);
  console.log(a>=b);
  console.log(a!=b);
  console.log(a==b);*/

  /*let i:number=1;
  while(i<=5) {
    console.log(i);
    i++;
  }*/

  //let names=[]; // Declaration

  // Initializing/assigning values

  /*names[0]="Testing";
  names[1]="Development";
  names[2]="Support";
  names[3]=1234;
  console.log(names);
  console.log(names[0]);
  console.log(names[1]);
  console.log(names[2]);
  console.log(names[3]);*/


  /*for(let i=0;i<names.length;i++){
    console.log(names[i]);
  }*/


  // Get the index of all the fruits along with value

  let fruits:String[]= ['apple','banana','orange','mango','kiwi'];
  console.log('Printing fruits along with index using for loop');
  /*for(let i in fruits){
    console.log(i,fruits[i]);
  }*/
  
  //Priniting frutis along with index using for each method

  /*for(let i in fruits)
    {
      console.log(i,fruits[i]);
    }*/


    // For each method

   /* fruits.forEach(function(element, index){
      console.log('${index}','${element}');
    }*/


    // for -- of loop

  /*for(let value of fruits)
  {
     console.log(value);
  }*/


  // Passing an array to the function
  
  /*function search(ele:number , arr:number[]):boolean
  {
    for(let i=0;i<arr.length;i++){
      if(arr[i]===ele)
      {
        return true;
      }
    }
    return false;
  }*/


  /*let arr:number[]=[10,20,30,40,50];
  console.log(search(60, arr));
  

  // Passing an array to the function and returns an array

  function capitalizeWords(arr:String[]):string[]
  {
    let result:string[]=[];
     for(let i=0;i<arr.length;i++){
       result[i] = arr[i].toLowerCase();
     }
     return result;      
  }

  let words:string[] = ["TESTING", "DEVELOPMENT"];
  console.log(capitalizeWords(words));*/

  // Tuples

  // Tuple with 2 values of string , number


  /*let person :[string , boolean] = ["Testing", 1];
  console.log(person);
  console.log(person[0]);
  console.log(person[1]);*/

  // Tuple with multiple data types

  let person : [number , string , boolean , number, string] = ["testing", "testing", true , 2, "development"];
  console.log(person);
  console.log(person[0]);
  console.log(person[1]);
  console.log(person[2]);
  console.log(person[3]);
  console.log(person[4]);



});