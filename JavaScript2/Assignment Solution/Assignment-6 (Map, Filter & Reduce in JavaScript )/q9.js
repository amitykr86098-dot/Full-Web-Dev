// 9. Format User Names Using map() 
// Create an array of names and use map() to add the text "User: " before every name. Display the new 
// array. 
// Example: 
// Input: 
// ["Rahul", "Priya", "Aman"] 
// Output: 
// ["User: Rahul", "User: Priya", "User: Aman"] 


const userName = [ "Rahul", "Priya", "Aman"];

const updadedUserName = userName.map(name =>{
    return `user : ${name}`
})

console.log(userName);
console.log(updadedUserName);

