// 27. Electricity Bill + Discount 
// Take the electricity units consumed. 
// Calculate the bill using: 
// 0–100       → ₹5/unit 
// 101–200     → ₹7/unit 
// Above 200   → ₹10/unit 
// Then apply: 
// Bill >= ₹2000 → 10% discount 
// Otherwise     → No discount 
// Display: 
// Units 
// Original Bill 
// Discount 
// Final Bill 

let units = 500;

let bills;

if(units <=0){
    console.log("Invalid units");  
} else if(units <= 100){
    bills = units * 5;
}else if(units <= 200){
    bills = units * 7;
}else {
    bills = (100 * 5) + (100 * 7) + ((units - 200) * 10)
}

let discount;

if(bills >= 2000){
    discount = bills * 10/100;
}else{
    discount = 0;
}



let finalBills = bills - discount;

console.log("Units :", units);
console.log("Original bills :", bills);
console.log("Discount :", discount);
console.log("Final bills :", finalBills);



