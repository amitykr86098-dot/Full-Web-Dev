let user1 = {
    name : "Amit",
    country : "India" ,
    age : 25,
    printName(){
        console.log(`hii, I am ${this.name} from ${this.country}`);  
    }
}

let user2 = {
    name : "Prity", 
 country : "America" ,
    age : 19,
    printName(){
        console.log(`hii, I am ${this.name} from ${this.country}`);  
    }
}

let user3 = {
    name : "Lovely", 
     country : "Astralia" ,
    age : 28,
    printName(){
        console.log(`hii, I am ${this.name} from ${this.country}`);  
    }
}

user1.printName();
// user2.printName();
user1.printName.call(user2);
user1.printName.call(user3);