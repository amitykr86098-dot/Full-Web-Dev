// 11. Object Destructuring 
// Create a user object containing name, email, and role. Use object destructuring to extract name and 
// email into separate variables. 
// Example: 
// Input: 
// const user = { 
// name: "Rahul", 
// email: "rahul@example.com", 
// role: "developer" 
// }; 
// Output: 
// Rahul 
// rahul@example.com 


const user = {
    name : "Amit", 
    email : "amit@example.com",
    role : "Full Stack Developet", 
}

const {name, email, role} = user;

console.log(name, email, );
