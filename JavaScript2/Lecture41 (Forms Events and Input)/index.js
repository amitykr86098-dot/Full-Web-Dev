const forms = document.querySelector("#forms");
const btn = document.querySelector("#btn");
const userName = document.querySelector("#userName");
const bio = document.querySelector("#bio");
const charCount = document.querySelector("#char-count");
const checkbox = document.querySelector("#checkbox");
const country = document.querySelector("#country");
const Password = document.querySelector("#Password")
const Passwordhint = document.querySelector("#Password-hint")
const errormessage = document.querySelector("#error-message")

const LIMIT = 200;
charCount.textContent =`${LIMIT} character remaining`;

function ValidUserName (userName){
if(userName.value.trim().length === 0){
    errormessage.textContent = "Enter your name";
    return false;
}
if(userName.value.trim().length < 3){
    errormessage.textContent = "user name must be at least three letters";
    return false;
}
return true;
}


forms.addEventListener("submit", (e) =>{
    e.preventDefault();
    // console.log("Hii");
    // const name = document.querySelector("#name").value;

const isValidUserName = ValidUserName(userName);

    // const Email = document.querySelector("#Email").value;
    // const Password = document.querySelector("#Password").value;
    // console.log({userName : userName.value, Email, Password : Password.value});

    if(isValidUserName){
        console.log("Forms is Valid");        
    }else{
        console.log("Forms is Invalid");        
    }
})

// userName.addEventListener("input", (e) =>{
//     console.log(userName.value);    
// })

// bio.addEventListener("input", (e) =>{
//     // console.log(bio.value);
//     const remaining = 150 - bio.value.length;
//     // console.log(remaining);
//   charCount.textContent = `${remaining} character remaining`
    
    
// })

// checkbox.addEventListener("input", (e) =>{
//     // console.log("Hello");
          
// })

// checkbox.addEventListener("change", (e) =>{
//     console.log(checkbox.checked);    
// })


// country.addEventListener("change", (e => {
//     console.log(country.value);    
// }))


// userName.addEventListener("focus", (e) => {
//     console.log("focus");    
// })

// userName.addEventListener("blur", (e) => {
//     console.log("blur");    
// })


// Password.addEventListener("focus", (e) =>{
//     Passwordhint.classList.remove("hidden")
// })

// Password.addEventListener("blur", (e) =>{
//     Passwordhint.classList.add("hidden")
// })