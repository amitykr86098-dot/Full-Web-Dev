// // function fun1(callback) {
// //     console.log("Hii");
// //     callback();
// // }

// // function cb() {
// //     console.log("This is callback function");
// // }

// // fun1(cb);


// // let arr = ["a", "b", "c", "d"];

// // arr.map();
// // arr.forEach();


// // function a (){
// //     function b (){

// //     }
// //     return b;
// // }



// function searchPizza(cb1) {
//     console.log("Pizza searching....");
//     setTimeout(function () {
//         console.log("Here is your Pizza");
//         let price = 500;
//         cb1(price);
//     }, 2000);

// };

// function addCart(cb2) {
//     console.log("Pizza addeding to Cart....");
//     setTimeout(function () {
//         console.log("Pizza added to Cart");
//         cb2();
//     }, 3000);
// }

// function payment(price, cb3) {
//     console.log(`Payment initiated, Amount : ${price}`);
//     setTimeout(function () {
//         console.log(`Payment completed , Amount : ${price}`);
//         cb3();
//     }, 5000)

// }

// searchPizza(function (price) {
//     // console.log(price);
//     addCart(function () {
//         payment(price, function () {
//             console.log("Your Pizza is on the way");
//         });
//     });
// });





