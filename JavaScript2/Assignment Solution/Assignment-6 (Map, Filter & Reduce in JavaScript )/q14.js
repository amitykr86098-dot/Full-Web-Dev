// Create an array of email addresses and use filter() to get only the emails that include "@gmail.com". 
// Example: 
// Input: 
// ["rahul@gmail.com", "priya@yahoo.com", "aman@gmail.com"] 
// Output: 
// ["rahul@gmail.com", "aman@gmail.com"] 


const emailAddress = ["rahul@gmail.com", "priya@yahoo.com", "aman@gmail.com"];

const newEmailAddress = emailAddress.filter( e =>{
  return e.endsWith("@gmail.com")
})

console.log(newEmailAddress);
