// 17. Salary Bonus 
// Take an employee’s: 
// ● Salary 
// ● Years of experience 
// Bonus rules: 
// Experience >= 10 years → 20% bonus 
// Experience >= 5 years  → 10% bonus 
// Experience >= 2 years  → 5% bonus 
// Below 2 years          
// Calculate and display: 
// ● Original salary 
// ● Bonus 
// ● Final salary 


let salary  = 10000;
let experience = 4;

let bonus;

if(experience >= 10 ){
    bonus = salary * 20/100;
}
else if(experience >= 5){
    bonus = salary * 10/100;
}
else if(experience >= 2){
    bonus = salary * 5/100;
}
else {
    bonus = 0;
}


let finalSalary = salary + bonus;

console.log("Original salary :", salary );
console.log("Bouns :", bonus);
console.log("Final salary :", finalSalary);


