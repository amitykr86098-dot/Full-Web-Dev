// 19. Create a Comma-Separated String 
// Create an array of frontend technologies and use reduce() to combine them into a single 
// comma-separated string. 
// Example: 
// Input: 
// ["HTML", "CSS", "JavaScript"] 
// Output: 
// "HTML, CSS, JavaScript" 


const technologies = ["HTML", "CSS", "JavaScript"];

const updatedtech = technologies.reduce((acc, cur) =>{
    return acc + "," + cur  ;
}, )

console.log(updatedtech);
