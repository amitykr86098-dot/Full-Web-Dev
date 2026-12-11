// 13. Create an Object Using Shorthand Properties 
// Create variables named name, email, and role. Use shorthand property syntax to create a user object 
// using these variables. 
// Example: 
// Input: 
// const name = "Rahul"; 
// const email = "rahul@example.com"; 
// const role = "developer"; 

const name = "amit";
const email = "amit@gamil.com";
const role = "Developer";


// const user = {
//     name : "amit ", 
//     email : "amit@gmail.com", 
//     role : "Developer",
// }

const  user = {name, email, role} 
console.log(user);


