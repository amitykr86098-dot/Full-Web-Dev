// 2. Swap Two Numbers 
// Create two variables: 
// a = 10 
// b = 20 
// Swap their values using a third variable. 
// Expected output: 
// Before swapping: 
// a = 10 
// b = 20 
// After swapping: 
// a = 20 
// b = 10 

let num1 = 10;
let num2 = 20;

console.log("before swapping", "num1 ->", num1 , "num2 ->", num2);


let temp;
temp = num1;
num1 = num2;
num2 = temp;

console.log("after swapping", "num1 ->", num1 , "num2 ->", num2);