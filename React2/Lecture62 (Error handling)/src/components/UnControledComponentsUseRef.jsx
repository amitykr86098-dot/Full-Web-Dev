import { useRef } from "react";

function Uncontroledcomponentsuseref() {
  const reference = useRef("Amit");
 
  
  function signUp(e) {
    e.preventDefault();
    console.log(e.target);
    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData));
     console.log(reference);
  }

  return (
    <div>
      <h1>Form in React (Uncontroled Components - useRef)</h1>
      <form action="" onSubmit={signUp}>
        <label ref={reference} htmlFor="name">Name : </label>
        <input
          type="test"
          name="name"
          id="name"
          // onInput={(e) => setName(e.target.value)}
        />
        <br />

        <label htmlFor="email">Email : </label>
        <input
          type="text"
          name="email"
          id="email"
          // onInput={(e) => setEmail(e.target.value)}
        />
        <br />

        <label htmlFor="password">Password : </label>
        <input
          type="text"
          name="password"
          id="password"
          // onInput={(e) => setPassword(e.target.value)}
        />
        <br />

        <button>Summit</button>
      </form>
    </div>
  );
}

export default Uncontroledcomponentsuseref;
