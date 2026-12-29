import { useState } from "react";

function Controledcomponents() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function signUp(e) {
    e.preventDefault();
    console.log("Form Summitted");
    // console.log({name, email, password});    
    console.log(form);
  }

  function handleInput(e){
    // let value = e.target.value;
    // let name = e.target.name;
    // console.log(name, value);  
    const {value, name} = e.target;      
    setForm((prev) => ({...prev, [name] : value}))
  }

  return (
    <div>
      <h1>Form in React (Controled Components)</h1>
      <form action="" onSubmit={signUp}>
        <label htmlFor="name">Name : </label>
        <input value={form.name}
          type="test"
          name="name"
          id="name"
          // onInput={(e) => setName(e.target.value)}
          onInput={handleInput}
        />
        <br />

        <label htmlFor="email">Email : </label>
        <input value={form.email}
          type="text"
          name="email"
          id="name"
          // onInput={(e) => setEmail(e.target.value)}
          onInput={handleInput}
        />
        <br />

        <label htmlFor="password">Password : </label>
        <input
          type="text"
          name="password"
          id="password"
          // onInput={(e) => setPassword(e.target.value)}
          onInput={handleInput}
        />
        <br />

        <button>Summit</button>
      </form>
    </div>
  );
}

export default Controledcomponents;
