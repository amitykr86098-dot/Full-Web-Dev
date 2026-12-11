// 9. Largest of Three Numbers 
// Take three numbers and find the largest number using if-else. 
// Do not use arrays or any built-in maximum function. 

let num1 = 340;
let num2 = 340;
let num3 = 340;

if (num1 > num2 && num1 > num3) {
    console.log(num1, "is largest");
} else if (num2 > num1 && num2 > num3) {
    console.log(num2, "is larger");
} else if (num3 > num1 && num3 > num2) {
    console.log(num3, "is largest");
} else {
    console.log("All number are equals");

}