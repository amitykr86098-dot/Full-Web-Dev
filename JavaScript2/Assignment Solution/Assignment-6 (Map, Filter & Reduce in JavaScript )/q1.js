// 1. Convert Product Names to Uppercase 
// Create an array of product names and use map() to create a new array where every product name is 
// converted to uppercase. 
// Example: 
// Input: 
// ["laptop", "mobile", "headphones"] 
// Output: 
// ["LAPTOP", "MOBILE", "HEADPHONES"] 

let product = ["laptop", "mobile", "headphones"];

let newProduct =product.map((electronics) => {
    return electronics.toUpperCase();   
});
console.log(product);
console.log(newProduct);



