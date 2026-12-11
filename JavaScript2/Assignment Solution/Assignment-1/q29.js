// 29. Number Classification 
// Take a number. 
// Determine all applicable information: 
// ● Whether it is positive, negative or zero 
// ● Whether it is even or odd 
// ● Whether it is greater than 100, less than 100, or equal to 100 
// Example: 
// Input: 150 
// Output: 
// Positive 
// Even 
// Greater than 100 

let num = 17;

if(num > 0){
    console.log("Positive number");   
}else if(num < 0 ){
    console.log("Negative number");  
}else{
    console.log("Zero");  
}

if(num % 2 === 0){
    console.log("Even number");    
}else {
    console.log("Odd number");    
}

if(num > 100){
    console.log("Greater than 100");    
}else if (num < 100){
    console.log("Less than 100");    
}else{
    console.log("Equal to 100");  
}