// 12. Filter Expensive Products 
// Create an array of product objects containing name and price. Use filter() to get products with a price 
// greater than 1000. 
// Example: 
// Input: 
// [ 
// { name: "Mouse", price: 500 }, 
// { name: "Keyboard", price: 1500 } 
// ] 
// Output: 
// [ 
// { name: "Keyboard", price: 1500 } 
// ] 



const product = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
]


const updatedProduct = product.filter(p =>{
    if(p.price >= 1000){
        return p;
    }
})

console.log(updatedProduct);
