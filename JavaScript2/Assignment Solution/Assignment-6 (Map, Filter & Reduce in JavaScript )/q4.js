// 4. Create Updated Product Prices 
// Create an array of product prices. Use map() to create a new array where every price is increased by 
// 10%. Keep the original array unchanged. 
// Example: 
// Input: 
// [100, 200, 300] 
// Output: 
// Original: [100, 200, 300] 
// New: [110, 220, 330] 


const productPrices = [100, 200, 300];

const newProductPrice = productPrices.map(price => {
    return price + (price * 10) /100;
})

console.log( "Original price :", productPrices);

console.log( "Updaded price :", newProductPrice);
