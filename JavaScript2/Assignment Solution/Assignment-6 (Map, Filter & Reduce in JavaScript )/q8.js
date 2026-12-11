// 8. Create a New Array Using map() 
// Using the same array of frontend technologies, use map() to create a new array where every technology 
// is converted to uppercase. 
// Example: 
// Input: 
// ["html", "css", "javascript"] 
// Output: 
// ["HTML", "CSS", "JAVASCRIPT"] 


const technologies = ["html", "css", "javascript"];

const convertedTech = technologies.map(tech =>{
    return tech.toUpperCase();
})

console.log(technologies);
console.log(convertedTech);


 


