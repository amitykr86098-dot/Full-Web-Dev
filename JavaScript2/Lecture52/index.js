// function Product(name, price){
//     this.name = name;
//     this.price = price;
//     return this; 
// }

// const p1= Product("Iphone pro max ", 834658349);
// const p2= Product("Iphone pro max ", 834658349);


// class User{
//     constructor(){
//        this.name = "nishat"       
//     }
// }

// const u1 = new User();
// console.log(u1);






class bankAccount {
    #balance;  //this is private property
    static totalBankAccount = 0 ;
    constructor(initialBalance) {
        bankAccount.totalBankAccount++;
        this.#balance = initialBalance;
    }

    get() {
        console.log(this.#balance);
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("Insufficient Balance");
            return
        }
        this.balance = this.#balance - amount;
    }

    deposite(amount) {
        if(amount <= 0){
            console.log("deposite amount must be greater than 0");
            
        }
        this.balance = this.#balance + amount;
    }

    static calculateTax(){
        console.log("Calcualting tax...");
        
    }
}

let acc1 = new bankAccount(500);
let acc2 = new bankAccount(500);
let acc3 = new bankAccount(500);
let acc4 = new bankAccount(500);
let acc5 = new bankAccount(500);
let acc6 = new bankAccount(500);

acc1.get();
acc1.deposite(-400);
acc1.get()
bankAccount.calculateTax();
console.log(bankAccount.totalBankAccount);
