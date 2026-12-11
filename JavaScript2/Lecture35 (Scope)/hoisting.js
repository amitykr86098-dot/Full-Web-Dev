// console.log(a);
// // let a = 6;
// // const a =5;
// var a = 6;

// addNum();
// function addNum() {
//     console.log("Hellow");
// }


// console.log(addTwoNum);

// var addTwoNum = function () {
//     console.log("Function Experation");

// }



// var a = 6;
// let b = 7;

// function addNum() {
//     let a = 5;
//     console.log(a);
// }
// addNum();


// let x = 6;

// function random (){
//     console.log(x);
//     var x = 5;

// }

// random();


let city = "delhi";


function random(fn) {
    let city = "Pune";
    function cityPrint() {
        console.log(city);
    }
    return cityPrint;
}

// random(cityPrint);
// console.log(random());
let cityPrint = random();
cityPrint();
