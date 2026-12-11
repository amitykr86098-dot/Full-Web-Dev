// 15. Electricity Bill 
// Take the number of units consumed. 
// Calculate the bill using: 
// 0–100 units     
// → ₹5 per unit 
// 101–200 units   → ₹7 per unit 
// Above 200       
// → ₹10 per unit 
// Example: 
// Units = 250 
// First 100  → 100 × 5 
// Next 100   → 100 × 7 
// Remaining  → 50 × 10 
// Display the final bill. 

let units = 201;

let bills;

if(units <= 100){
    bills = units * 5;
}else if(units <= 200){
    bills = units * 7;
}else {
    bills = (100 * 5) + (100 * 7) + ((units - 200) * 10)
}

console.log("bills", bills);
