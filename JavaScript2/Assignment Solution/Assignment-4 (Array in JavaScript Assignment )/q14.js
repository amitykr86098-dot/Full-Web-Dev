// 14. Find an Object Using find() 
// Create an array of user objects containing name and age. Use find() to get the user whose name is 
// "Rahul". Example: 
// Input: 
// [ 
// { name: "Rahul", age: 20 }, 
// { name: "Priya", age: 22 } 
// ] 

let users = [
{ name: "Rahul", age: 20 }, 
{ name: "Priya", age: 22 } 
]

let Output = users.find(function(user){
    if(user.name === "Rahul"){
        return users;
    }
})

console.log(Output);
