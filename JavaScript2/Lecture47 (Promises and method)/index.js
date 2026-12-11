// async function fun2() {
//     // console.log("JHii");  
//     return 11; 
// }

// function fun1(){
//     // console.log("Gei");   
//     return 10;
//     // return Promise.resolve(10); 
// }

// console.log(fun1());

// fun2().then((data) =>{
//     console.log(data);
// })



// async function fun3() {
//     return "hello";
// }

// async function fun4() {
//     return Promise.resolve("Hiii")
// }

// fun3().then((data) =>{
//     console.log(data);    
// })

// async function fun5() {
//     // fun3().then((data) => {
//     //     console.log(data);
//     // })

//     let data = await fun3();
//     let data2 =await fun4();
//     console.log(data, data2);
    
    
// }

// fun5();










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

function addCart() {
    return new Promise(function (resolve, reject) {
        console.log("Pizza addeding to Cart....");
        setTimeout(function () {
            console.log("Pizza added to Cart");
            resolve()
        }, 3000);
    })
}

function payment(price) {
    return new Promise(function (resolve, reject) {
        console.log(`Payment initiated, Amount : ${price}`);
        setTimeout(function () {

            let isPaymentSuccessFul = true;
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
// let res = searchPizza();

// res.then(function (price) {
//     return addCart(price);
// }).then(function (price) {
//     return payment(price);
// }).then(function () {
//     console.log("Pizza is Delivered");
// }).catch(function (err) {
//     console.log(err);
// })


async function orderFood() {
    try {
        let price = await searchPizza();
        let data2 = await addCart();       
        let data3 = await payment(price); 
        console.log("Your Pizza is Delivered");
              
    } catch (error) {
        console.log(error);        
    }
}

orderFood();

