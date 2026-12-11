
// console.log("a");

// const p = new Promise(function (resolve, reject) {
//     // console.log(resolve, reject);
//     // resolve("Hii")
//     reject("Server is down")
// });
// console.log( p);
// console.log(typeof );

// console.log("c");

// const res = p.then(function onFullFilled(val){
//     console.log(val);    
// }, function onReject(val){
//     console.log(val);    
// }).then(() =>{}, () => {})
//   .then(() => {}, () => {})
//   .then(() => {}, () => {})


// const res = p.then(function onFullFilled(val) {
//     console.log(val);
// })
//     .then(() => { })
//     .then(() => { })
//     .then(() => { })
//     .catch(function (val) {
//         console.log(val)
//     })

// console.log("a");


// const p2 = new Promise(function f1(resolve, reject){
//     console.log("b");  
//     resolve("hello")  
// });

// p2.then(function f2(val){
// console.log("then");
// console.log(val);

// }).catch(function f3(){
//     console.log("catch");    
// }).finally(function f4(){
//     console.log("Finally");    
// })

// console.log("c");






function searchPizza(a) {
    return new Promise(function (resolve, reject) {
        console.log("Pizza is searching....");
        setTimeout(function fun1() {
            console.log("Here is your pizza");
            let price = 500;
            // a(price);
            resolve(price);
        }, 2000);
    })
}

function addCart(price) {
    return new Promise(function (resolve, reject) {
        console.log("Pizza addeding to Cart....");
        setTimeout(function () {
            console.log("Pizza added to Cart");
            resolve(price)
        }, 3000);
    })
}

function payment(price) {
    return new Promise(function (resolve, reject) {
        console.log(`Payment initiated, Amount : ${price}`);
        setTimeout(function () {

            let isPaymentSuccessFul = false;
            if (isPaymentSuccessFul) {
                console.log(`Payment completed , Amount : ${price}`);
                resolve()
            } else {
                reject("Payment is failed")
            }
            // cb3();
        }, 5000)
    })

}
let res = searchPizza();

res.then(function (price) {
    return addCart(price);
}).then(function (price) {
    return payment(price);
}).then(function () {
    console.log("Pizza is Delivered");
}).catch(function (err) {
    console.log(err);
})


