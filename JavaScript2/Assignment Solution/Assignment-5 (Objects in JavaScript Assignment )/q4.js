// 5. Update an Object Property 
// Create a user object with name and role. Update the role from "student" to "developer" and display the 
// updated object. 
// Example: 
// Input: 
// { 
// name: "Rahul", 
// role: "student" 
// } 
// Output: 
// { 
// name: "Rahul", 
// role: "developer" 
// } 

const user = {
    name : "Amit",
    role : "Student",
}


//using dot notation
// user.role = "Developer";

// console.log(user.name);
// console.log(user.role);


//using bracket notation

const key = "role";
user[key] = "Developer";

console.log(user["name"]);
console.log(user["role"]);

