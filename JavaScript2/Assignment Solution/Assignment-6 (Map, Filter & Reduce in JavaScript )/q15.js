// 15. Calculate the Total Cart Price 
// Create an array of product prices and use reduce() to calculate the total price of all items in the cart. 
// Example: 
// Input: 
// [500, 1200, 300] 
// Output: 
// 2000 

let productPrice = [500, 1200, 300];

const totalPrice = productPrice.reduce((acc , cur) => {
return acc + cur;
}, 0)

console.log(totalPrice);
