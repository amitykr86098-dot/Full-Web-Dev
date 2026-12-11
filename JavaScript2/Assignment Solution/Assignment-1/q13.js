// 13. Student Grade 
// Take a student’s percentage. 
// Assign a grade: 
// 90–100 → A 
// 80–89  → B 
// Programming Fundamentals Assignment 
// PW EARNERS : Coding and Web Development 
// By : Nishant Saini Sir 
// 70–79  → C 
// 60–69  → D 
// 40–59  → E 
// Below 40 → F 
// Also check for invalid percentages below 0 or above 100. 

let percentage = 90;

if (percentage < 0 || percentage > 100) {
    console.log("Invalid Percentage");
} else if (percentage >= 90 && percentage <= 100) {
    console.log("Gread : A");
}
else if (percentage >= 80 && percentage <= 89) {
    console.log("Gread : B");
}
else if (percentage >= 70 && percentage <= 79) {
    console.log("Gread : C");
}
else if (percentage >= 60 && percentage <= 69) {
    console.log("Gread : D");
}
else if (percentage >= 40 && percentage <= 59) {
    console.log("Gread : E");
}
else {
    console.log("Gread : F");
}