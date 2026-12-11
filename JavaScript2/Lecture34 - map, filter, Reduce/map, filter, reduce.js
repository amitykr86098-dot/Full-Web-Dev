let originalPrice = [463, 654, 3246];

let discountedPrice = [];

for (value of originalPrice) {
    discountedPrice.push(value * 0.9) //10% discount
}

originalPrice.forEach((value) => {
    discountedPrice.push(value * 0.9);
})

// console.log(originalPrice);
// console.log(discountedPrice);



const discountedPrice2 = originalPrice.map((value) => {
    return value * 0.9;
})

// console.log(discountedPrice2);


//array of object
let studentDetails = [
    {
        name: "Amit",
        marks: 45,
    },
    {
        name: "Nishat",
        marks: 95,
    },
    {
        name: "Manish",
        marks: 65,
    },
    {
        name: "Nilesh",
        marks: 35,
    },
    {
        name: "Nikhil",
        marks: 25,
    },
]

// let studentName = [];
// let studentMarks = []


// studentDetails.forEach((value) => {
//     studentName.push(value.name);
//     studentMarks.push(value.marks)
// })



// console.log(studentName);
// console.log(studentMarks);


const studentName = studentDetails.map((student) => student.name)
const studentMarks = studentDetails.map((student) => student.marks)

console.log(studentName, studentMarks);
// console.log(studentMarks);

let boostedMarks = studentDetails.map((student) => {
    return {...student, marks : student.marks + 10} 
})

console.log(boostedMarks);

// let faildStudent = [];

// studentDetails.forEach((student) => {
//     if(student.marks < 30){
//         faildStudent.push(student)
//     }
// })

// console.log(faildStudent);

const faildStudent = studentDetails.filter((student) => student.marks < 30);

console.log(faildStudent);

