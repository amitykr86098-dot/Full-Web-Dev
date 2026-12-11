
class User {
    constructor(name, email) {

        this.name = name;
        this.email = email;
    }
    logIn() { console.log("Login"); }
    logOut() { console.log("Logout"); }
}

class Customer extends User {
    cart = [];
    constructor(name, email) {
        super(name, email);
        // this.name = name;
        // this.email = email;
    }
    buyProduct() { console.log("Buy Product"); }
    addToCard(item) { this.cart.push(item) }
    showCartItem() { console.log(this.cart); }
    // logIn() { }
    // logOut() { }
}

class Seller extends User {
    constructor(name, email) {
        super(name, email);
        // this.name = name;
        // this.email = email;
    }
    addProduct() { console.log("Add Product"); }
    // logIn() { }
    // logOut() { }
}

class Admin extends User {
    constructor(name, email , password) {
        super(name, email);
        // this.name = name;
        // this.email = email;
    }
    hideProduct() { console.log("Hide Product"); }
    // logIn() { }
    // logOut() { }
}


const c1 = new Customer("Amit", "amit@example.com")
const s1 = new Seller("Prity", "prity@example.com")
const a1 = new Admin("Kiran", "kiran@example.com")
console.log(c1);
console.log(s1);
console.log(a1);

c1.logOut

c1.addToCard("macBook");
c1.showCartItem();


class PremiumCustomer extends Customer {
    constructor(name, email, password) {
        super(name, email, password);
    }

    getDiscount(){}
}

const pc1 = new PremiumCustomer("ashfh", "hdskhg", "jkhask");
console.log(pc1);
