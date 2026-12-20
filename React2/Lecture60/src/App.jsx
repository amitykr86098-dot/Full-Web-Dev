import Counter from "./Components/Counter";
import Todo from "./Components/Todo";

function App() {
  function printCountValue(value) {
    console.log(value);
  }

  return (
    <div>
      {/* <Counter printCountValue={printCountValue} /> */}
      {/* <Counter/> */}
      <Todo/>
    </div>
  );
}

export default App;
