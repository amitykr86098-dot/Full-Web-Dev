// 14. Student Result 
// Take marks of three subjects. 
// A student passes only when they score 
// 40

// or

// more

// in

// every

// subject
// . 
// If the student passes, calculate the average and display: 
// Average >= 75 → Distinction 
// Average >= 60 → First Division 
// Average >= 50 → Second Division 
// Otherwise → Pass 
// If any subject is below 40: 
// Result: Fail 

let math = 45;
let english = 50;
let sanskrit = 30;

let totalMarks = math + english + sanskrit;

if (math < 40 || english < 40 || sanskrit < 40) {
    console.log("Result : Fail");
} else {
    let averageMarks = totalMarks / 3;
    if (averageMarks >= 75) {
        console.log("Distinction");
    } else if (averageMarks >= 60) {
        console.log("First Division ");
    } else if (averageMarks >= 50) {
        console.log("Second Division ");
    } else {
        console.log("Pass");
    }
}