// // 17. Calculate the Total Quantity 
// // Create an array of cart item objects containing name and quantity. Use reduce() to calculate the total 
// // quantity of all items. 
// // Example: 
// // Input: 
// // [ 
// // { name: "Laptop", quantity: 1 }, 
// // { name: "Mouse", quantity: 2 } 
// // ] 

// Output: 
// 3 

let cartItem = [
    { name: "Laptop", quantity: 1 },
    { name: "Mouse", quantity: 2 }
]

const countQuantity = cartItem.reduce((acc , cur) =>{
       return acc + cur.quantity;
}, 0)

console.log(countQuantity);
