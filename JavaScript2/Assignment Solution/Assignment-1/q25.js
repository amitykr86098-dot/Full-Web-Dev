// 25. Movie Ticket System 
// Take: 
// age 
// numberOfTickets 
// Ticket prices: 
// Age below 12 → ₹100 
// Age 12–59    
// Age 60+      
// → ₹200 
// → ₹120 
// Calculate the total ticket price. 
// Programming Fundamentals Assignment 
// PW EARNERS : Coding and Web Development 
// By : Nishant Saini Sir 
// Example: 
// Age: 25 
// Tickets: 3 
 
// Total: ₹600 

let age = 12;
let numberOfTickets = 4;

let totalTicketsPrice;

if(age < 0){
    console.log("Invalid age"); 
}else if(age <=12){
    totalTicketsPrice = numberOfTickets * 100;
}else if(age <= 59){
    totalTicketsPrice = numberOfTickets * 200;
}else{
    totalTicketsPrice = numberOfTickets * 120;
}

console.log("Total tickets Price :", totalTicketsPrice);
