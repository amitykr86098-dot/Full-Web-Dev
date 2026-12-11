// console.log("Hello");

// let h1 = document.getElementById("h1");
// let h1 = document.querySelector("h1")
// let h1 = document.querySelector(".h1")
// let h1 = document.querySelector("#h1")
// console.log(h1);

// let p = document.getElementById()
// let p = document.querySelector("p");

// // p.textContent="Hi friends how are you?";
// p.innerHTML = "Hello friends";
// console.log(p);



let product = [
    {
        name: "Infinix",
        price: 465478,
    },
    {
        name: "SameSung 15",
        price: 46548,
    },
    {
        name: "Lava 53",
        price: 56378,
    },
    {
        name: "Iphone 18 pro",
        price: 465834,
    },
    {
        name: "MI",
        price: 65478,
    },
]

// let div = document.createElement("div")
// div.textContent = "Hello";
// let body = document.querySelector("body");
// // console.log(body);
// body.appendChild(div);


let productList = document.querySelector("#prduct-list");
// console.log(productList);

product.forEach((product) => {
    const card = document.createElement("p");
    card.textContent = `${product.name} - ${product.price}`;
    productList.append(card);
})
