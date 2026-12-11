let pro1Name = "tshirts";
let pro1Price = 5432;

let pro2Name = "lower";
let pro2Price = 433;

let pro3Name = "cap";
let pro3Price = 40;

// let productName = ["tshirts", "lower", "cap"]
// console.log(productName);
// console.log(typeof productName);
// console.log(productName[1]);
// console.log(productName.length);
// console.log(productName[productName.length - 1]);
// console.log(productName.at(-1));

let productName = [["tshirts", 1500], ["lower", 1400], ["cap", 1100], ["shoes",  1000]];
for(let i = 0; i < productName.length; i++){
    // console.log(productName[i][1]);    
    console.log(productName[i][0], productName[i][1]);    
}


