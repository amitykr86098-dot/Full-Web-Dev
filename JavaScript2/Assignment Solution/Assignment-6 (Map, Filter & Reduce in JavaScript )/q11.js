// 11. Filter Users by Role 
// Create an array of user objects containing name and role. Use filter() to get all users whose role is 
// "developer". 
// Example: 
// Input: 
// [ 
// { name: "Rahul", role: "developer" }, 
// { name: "Priya", role: "student" } 
// ] 
// Output: 
// [ 
// { name: "Rahul", role: "developer" } 
// ] 

const userName = [
    { name: "Rahul", role: "developer" },
    { name: "Priya", role: "student" }
]

const updadedUserName = userName.filter( u =>{
    if (u.role === "developer"){
        return u;
    }
})

console.log(updadedUserName);

