const h2 = document.getElementById("title");
// console.log(tittle);

h2.textContent = "Welcome JavaScript";


const p = document.querySelector(".description");

p.textContent = "New description";


const list = document.querySelectorAll(".item");
// console.log(list);

list.forEach((l) => {
    l.style.color = "red";
})


const message = document.querySelector("#message");

message.textContent = "Welcome to JavaScript";

const container = document.querySelector("#container");

container.innerHTML = `<h2>My Website</h2> 
<p>Welcome to my website!</p> `



const profileImage = document.querySelector("#profileImage");

profileImage.setAttribute("src", "https://avatars.githubusercontent.com/u/289730644?s=400&u=05edeb2163e85d2e82c32b7e3082570cb8ab7e56&v=4")



const btn = document.querySelector("#btn");

btn.classList.add("red");
btn.classList.remove("red");



const heading = document.querySelector("#heading");

heading.style.color = "red";
heading.style.fontSize = "50px";
heading.style.backgroundColor = "skyblue";


const productBtn = document.querySelector("#productBtn");

const value = productBtn.dataset.id;

console.log(value);



const pTag = document.createElement("p")
pTag.textContent = ("This paragraph was created using JavaScript.")
const body = document.querySelector("body");
body.append(pTag);


const skills = document.querySelector("#skills")
const li1 = document.createElement("li")
const li2 = document.createElement("li")
const li3 = document.createElement("li")

li1.textContent = "HTML";
li2.textContent = "CSS";
li3.textContent = "JavaScript";


// skills.appendChild(li1)
// skills.appendChild(li2)
// skills.appendChild(li3)

skills.append(li1, li2, li3)


let skillsArr = ["HTML", "CSS", "JavaScript" , "React"];

skillsArr.forEach((skill) => {
    const li = document.createElement("li");
    li.style.color = "red"
    li.textContent = skill;
    skills.append(li)
})


skills2.children[2].remove




let skillsArr2 = ["HTML", "CSS", "JavaScript" , "React"];

skillsArr.forEach((skill) => {
    const li = document.createElement("li");
    li.textContent = skill;
    skills.prepend(li)
})




const skills2 = document.querySelector("#skills2")

const CSS = document.createElement("li")
CSS.textContent = "CSS";
skills2.insertBefore(CSS, skills2.children[1])