
// let user = {
//     name : "Amit kumar",
//     age : 34
// }


// Array.prototype.printItem = function (){
// for(let i =0; i < this.length; i++){
//     console.log(this[i]);    
// }
// }

// let arr =[1, 2, 3]
// console.log(arr.__proto__);


// arr.printItem();

// let colors = ["red", "green", "blue"]

// colors.printItem()


// String.prototype.firstTwoLetters = function (){
//     console.log(this[0]+this[1]);
//     return this[0]+this[1];
// }

// "nishnat".firstTwoLetters();




// shadowing


// let user = {
//     name : "Amit kumar",
//     toString(){
//         console.log("Ye method apna hi hai");        
//     }
// }

// // console.log(user.toString);
// user.toString()



// let common = {
//     eat(){
// console.log("eat");
//     }
// }

// let person = Object.create(common)

// person.walk = function(){
//     console.log("walk");    
// }


// let student = Object.create(person)

// student.study = function(){
//     console.log("study");    
// }

// console.log(person);
// console.log(student);


// console.log(student.hasOwnProperty("study"));
// console.log(student.hasOwnProperty("eat"));

// let obj = Object.create({})

// console.log(obj);



class User{
country = "india";
constructor(name, country2){
    this.name = name,
    this.country2 = country2
}

printName (){
    console.log(this.name);    
}
}

const u1 = new User("Nishant", "India");
const u2 = new User("Amit", "India");


console.log(u1);
console.log(u2);


u1.printName();
u2.printName();