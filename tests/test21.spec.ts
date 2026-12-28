import { test } from '@playwright/test';

test('has title', async ({ }) => {

/*function test1(){
   console.log('I am in test1');
}*/

//test1();

/*function test2(a:number, b:number){
    return a+b;
}*/


//console.log(test2(2,4));

// Anonymous function

let msg = function(): String{
    return "Hello";
}

console.log(msg());

});

// Anonymous function with parameters

let add = function(a:number , b:number) {
    return a+b;
}

console.log(add(10,50));

// Arrow function with no parameters and no return type

let greet=():void =>
{
    console.log("Hello1");
}

greet();


// Arrow function with parameters and a return type

let add1=(a:number , b:number):number =>
{
    return a+b;
}

console.log(add1(10,20));