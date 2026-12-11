// let amitMarks = 34 + 65 + 98;
// let alokMarks = 45 + 78 + 89;
// let adiMarks = 78 + 38 + 90;

// console.log("amitMarks", amitMarks);


// let productPrice = 3000;
// let discountAmmount = productPrice * 10/100;
// let deliveryAmmount = 50;
// let totalPrice = productPrice - discountAmmount + deliveryAmmount;

// function totalMarks(StudentsName, mathMarks, englishMarks, sanskritMarks) {
//     console.log(`${StudentsName} total Marks :`, mathMarks = englishMarks + sanskritMarks);
// }

// totalMarks("Amit kumar", 34, 65, 98);
// totalMarks("Alok kumar", 45, 78, 89);
// totalMarks("Adi kumar", 78, 38, 90);






// function greatingMsg(userName){
//     console.log(`Hii Good morning ${userName}`);    
// }

// greatingMsg("Amit kuamr");


// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case "+":
//             console.log(`${num1} ${operator} ${num2} =`, num1 + num2);
//             break;
//         case "-":
//             console.log(`${num1} ${operator} ${num2} =`, num1 - num2);
//             break;
//         case "*":
//             console.log(`${num1} ${operator} ${num2} =`, num1 * num2);
//             break;
//         case "/":
//             console.log(`${num1} ${operator} ${num2} =`, num1 / num2);
//             break;
//     }
// }

// calculator(4, 9, "+")



function totalMarks(StudentsName, mathMarks, englishMarks, sanskritMarks) {
    // console.log(`${StudentsName} total Marks :`, mathMarks + englishMarks + sanskritMarks);
    return mathMarks + englishMarks + sanskritMarks;
}

// totalMarks("Amit kumar", 34, 65, 98);
// totalMarks("Alok kumar", 45, 78, 89);
// totalMarks("Adi kumar", 78, 38, 90);


function calpercentage(StudentsName, mathMarks, englishMarks, sanskritMarks) {
      let total = totalMarks(StudentsName, mathMarks, englishMarks, sanskritMarks);
      let percentage = (total/300) * 100;
      console.log(`${StudentsName} percentage : ` , percentage);
      
}

let response = calpercentage("Amit kumar", 34, 65, 98);
console.log(response);
