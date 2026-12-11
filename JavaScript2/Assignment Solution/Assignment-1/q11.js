// 11. Driving Eligibility 
// Take: 
// age 
// hasLicense 
// A person can drive only when: 
// ● Age is 18 or above 
// ● They have a valid license 
// Use a logical operator. 

let age = 16;
let hasLicense = true;

if (age < 0) {
    console.log("Invalid age");
} else if (age >= 18 && hasLicense) {
    console.log("You can drive car");
} else {
    console.log("You can not drive car");
}