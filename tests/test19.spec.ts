import { test } from '@playwright/test';

test('Testing json', async ({ }) => {
  
    /*let data = {"name" : "ramya" , "age" : 16}
    console.log(data.name);
    console.log(data.age);*/


    // Complex json

let newData = {"name" : "ramya", "age":16 , "address": {"streetAdress": "MG Road", "City": "Bangalore"}, "phoneNumber" : "123456"}
console.log(newData.name);
console.log(newData.age);
console.log(newData.address.streetAdress);
console.log(newData.address.City);
console.log(newData.phoneNumber);
});