// 24. ATM Transaction 
// Create variables: 
// balance 
// withdrawAmount 
// Check: 
// 1. Withdrawal amount must be greater than 0. 
// 2. Withdrawal amount must not be greater than the balance. 
// 3. If valid, subtract the withdrawal amount. 
// 4. Display the remaining balance. 
// Example: 
// Balance: ₹10000 
// Withdraw: ₹3000 
// Withdrawal successful 
// Remaining balance: ₹7000 

let balance = 235;
let withdrawlaAmount = 250;

if(withdrawlaAmount <= 0){
    console.log("Invalid withdrawal amount");  
}else if(withdrawlaAmount > balance){
console.log("Insufficient balance");
}else{
    let remainingBalance = balance - withdrawlaAmount;

    console.log("Withdrawal successful");
    console.log("Remianing balance", remainingBalance);
    
    
}