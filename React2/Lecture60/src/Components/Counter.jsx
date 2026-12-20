import { useState } from "react";

function Counter({printCountValue}) {
  // const result = useState(0);
  // const value = result[0];
  // const setValue = result[1];

  let [value, setValue] = useState(0);

    // let count  = 0;
  function increament() {
  //  setValue(value++);
  //  setValue(value++);
  //  setValue(value++);

  //  setValue(++value);
  //  setValue(++value);
  //  setValue(++value);

   setValue((prev) => prev + 1);
   printCountValue(value);
  //  setValue((prev) => prev + 1);
  //  setValue((prev) => prev + 1);
  }

  function decreament() {
  setValue(value--);
  }
  return (
    <div>
      <h1>Counter</h1>
      <button onClick={increament}>+</button>
      <p>{value}</p>
      <button onClick={decreament}>-</button>
    </div>
  );
}

export default Counter;
