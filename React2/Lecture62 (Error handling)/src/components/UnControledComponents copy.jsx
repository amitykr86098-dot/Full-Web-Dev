function Uncontroledcomponents() {
  function signUp(e) {
    e.preventDefault();
    console.log(e.target);
    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData));
  }

  return (
    <div>
      <h1>Form in React (Uncontroled Components)</h1>
      <form action="" onSubmit={signUp}>
        <label htmlFor="name">Name : </label>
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

export default Uncontroledcomponents;
