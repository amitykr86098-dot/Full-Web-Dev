let colors = ["red", "yellow", "green", "blue"];
  const User = {
    name : "Amit kumar",
    isOnline : true
  }
 function printName(){
  console.log(User.name);
  
 }


function App() {
  return (
    <>
      <div>Hello</div>
      <div>Hello</div>
      <p>{5 + 6}</p>
      <p>5 + 6</p>
      <ul>
        {colors.map((c) => {
          return <li>{c}</li>;
        })};
      </ul>

      <p>{}</p>

      <p>{User.isOnline ? `${User.nameame} is Online` :  `${User.name } is Offline`}</p>

      <button onClick={printName}>Click on me</button>
    </>
  );
}

export default App;
