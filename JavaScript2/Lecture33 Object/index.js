// let product1 = ["iphone", 122343];

// let product2 ={
//     name : "iphone",
//     prince : 389573489,
//     color : "Red",
//     heitht : 5.6,
//     discount : "10%",

//     printProduct2Name : function(name){
//   console.log("iphone 18 pro max");  
//     }, 

//     printProduct2Color(color){
//         console.log("White");        
//     },

//     printProduct2Discount (discount){
//         console.log("15%");
        
//     }

//  printProduct2Name : function(name){
//   console.log(this.name);  
//     }, 

//     printProduct2Color(color){
//         console.log(this.color);        
//     },

//     printProduct2Discount (discount){
//         console.log(this.discount);
        
//     }

// }

// for(value in product2){
//     console.log(value);    
// }

// for(value in product2){
//     console.log(product2[value]);    
// }


// for ( [key, value] of Object.entries(product2)){
//     console.log(key , value);    
// }

// for(value of product1){
//     console.log(value);    
// }

// for( let i = 0; i < product1.length; i++){
//     console.log(product1[i]);    
// }


// product1.forEach(function(value , index){
//   console.log(value, index);
  
// })


// console.log(Object.keys(product2));
// console.log(Object.values(product2));
// console.log(Object.entries(product2));



// product2.printProduct2Name();
// product2.printProduct2Color();
// product2.printProduct2Discount();

// let stuentDetails = {
//     name : "Amit kumar",
//     rollNumber : 40,
//     class : 10
// }

// console.log(product2);
// console.log(stuentDetails);



let arr = [3, 56, 78, 38, 89, 79, 23, 83, 19 ];

console.log(arr);
console.log(...arr);
console.log(Math.min(...arr));
console.log(Math.max(...arr));


let a = [1, 2];
let b = [3, 4];

let c = [...a, ...b];

console.log(c);

