

"use strict";
// let studentDetals = {
//     name: "Amit kumar",
//     printName: function () {
//         console.log("Hii", this.name);
//         // console.log("Amit kumar");
//     }
// }

// studentDetals.printName();

// let studentDetals2 = {
//     name : "Aman",
//     printName : studentDetals.printName,
// }

// studentDetals2.printName();


// let result = studentDetals.printName;
// console.log(result());


// console.log(this);
// console.log(global);


// function fun1(){
//     console.log(this);    
// }

// fun1();

// let name = "something";
// let product = {
//     name: "Iphone",
//     productName: function () {
//         const print = () => {
//             console.log(this.name);
//         }
//         print();
//     }
// }

// product.productName();


// var name = "something";
// let product = {
//     name: "Iphone",
//     productName: () => {
//         console.log(this.name);
//     }

// }
// product.productName();


function fun4() {
    let name = "something";
    let product = {
        name: "Iphone",
        productName: () => {
            console.log(this.name);
        }

    }
    product.productName();
}
fun4();