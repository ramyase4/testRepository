import { test } from '@playwright/test';

test('Type script basics', async ({ }) => {
  
// let - Cannot be redeclared but can be reassigned

//let a =10;
//console.log(a);

//a =20;
//console.log(a);


// const - Cannot be redeclared and cannot be reassigned
    
//const a = 10;
//console.log(a);

//const a = 20;
//console.log(a);


//const b = 20;
//console.log(b);

// Var - Can be redeclared and can be reassigned

//var a = 10;
//console.log(a);

//a = 20;
//console.log(a);







/*function test() {
    console.log('Hello');
}

test();*/

//let num : number = 10;

//console.log('Number is ', num)


// String functions

//let data = "Testing";
//console.log(data.length);
//});

//let data = "testing";
//console.log(data.toUpperCase());


//let data = "TESTING";
//console.log(data.toLowerCase());

//let data = "testing";
//console.log(data.charAt(4));

//let data = "testing";
//console.log(data.indexOf('t'));


//let data = "testing";
//console.log(data.substring(1,4));

//let data = "testing";
//console.log(data.includes('ing1'));

//let data = "testing";
//console.log(data.startsWith("test"));

//let data = "testing";
//console.log(data.endsWith("ingg"));

//let data = "testing";
//console.log(data.replace("test", "rest"));

let data = "testing ,development";
let splittedData = (data.split(","));
console.log(splittedData);
console.log(splittedData[0]);
console.log(splittedData[1]);
});