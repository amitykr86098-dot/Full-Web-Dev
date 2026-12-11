// 26. Restaurant Menu 
// Create the following menu: 
// 1. Burger  → ₹150 
// 2. Pizza   → ₹250 
// 3. Pasta   → ₹180 
// 4. Sandwich → ₹120 
// Take the customer’s choice and quantity. 
// Use switch-case to calculate the total price. 
// Example: 
// Choice: 2 
// Quantity: 3 

// Total: ₹750 

let quantity = 0;
let choice = 4;
let price;

switch (choice) {
    case 1: console.log("Selected Burger"); price = 150; break;
    case 2: console.log("Selected  Pizza "); price = 250; break;
    case 3: console.log("Selected  Pasta "); price = 180; break;
    case 4: console.log("Selected Sandwich"); price = 120; break;
}

if (choice >= 1 && choice <= 4 && quantity > 0) {
    let totalPrice = price * quantity
    console.log("Total Price :", totalPrice);
} else {
    console.log("Invalid choice and quantity");
}