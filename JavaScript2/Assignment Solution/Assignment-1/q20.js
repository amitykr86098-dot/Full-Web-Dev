// 20. Simple Calculator 
// Take: 
// ● First number 
// ● Second number 
// ● Operator 
// Supported operators: 
// + - 
// * 
// / 
// % 
// Use switch-case. 
// Example: 
// First number: 20 
// Second number: 5 
// Operator: * 
// Output: 100 

let num1 = 10;
let num2 = 20;

let operators = "-";

switch (operators) {
    case "+": console.log(num1 + num2); break;
    case "-": console.log(num1 - num2); break;
    case "*": console.log(num1 * num2); break;
    case "/": console.log(num1 / num2); break;
    case "%": console.log(num1 % num2); break;
    default: console.log("Invalid operators");

}