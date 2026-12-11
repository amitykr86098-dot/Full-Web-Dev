// localStorage.setItem("num1", 1);
// localStorage.setItem("num2", 2);
// localStorage.setItem("num3", 3);

//  let res =localStorage.getItem("num1");
//  console.log(res);

// //  localStorage.removeItem("num1")

// //  localStorage.clear()

//  document.querySelector("#local-storage").addEventListener("click", ()=>{
// localStorage.clear()    
//  })

async function getUser(username = "amitykr86098-dot") {
    const response = await fetch(`https://api.github.com/users/${username}`)
    const data = await response.json();
    return data;
}

document.querySelector("#GitHub-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    let username = document.querySelector("#GitHub-username").value;
    const data = await getUser(username);

    document.querySelector("#profile-show").innerHTML = `
     <img src=${data.avatar_url} alt="">
        <h2>${data.name}</h2>
        <i>username : ${data.login}</i>
        <p>bio : ${data.bio}</p>
        <p>followers : ${data.followers}</p>
        <p>following : ${data.following} </p>
        <p>Public repo : ${data.Public_repos}</p>
`
})