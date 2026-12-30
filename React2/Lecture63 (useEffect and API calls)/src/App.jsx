import { useEffect, useState } from "react";
import {useEffect} from "react"
import axios from "axios"

function Timer(){
   useEffect(() =>{
    const id = setInterval(() => {
      console.log("data.....");      
    }, 1000);

    return () => {
      console.log("timer clean up");      
      clearInterval(id)
    }
  }, [])

  return (
    <div style={{backgrounColor: "red"}}>
      <h2>Timer Components</h2>
    </div>
  )
}

function App({ title = "App Components" }) {
  const [productCount, setProductCount] = useState(0);
  const [name, setName] = useState("");
  const [product, setProduct] = useState([]);
  // const [showTimer, setShowtimer] =useState(true)
  const [showTimer, setShowTimer] = useState(true);
  const [isLoading, setIsloading] =useState(true);


  // console.log(productCount);

  console.log("1st");

  

  useEffect(() => {
       // fetch("https://dummyjson.com/products")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     // console.log(data);
    //     // setProductCount(data.total);
    //     setProduct(data.products)


    async function getProducts() {
      // let response = await fetch("https://dummyjson.com/products?limit=0");
      // let data = await response.json();
      // console.log(data);

      let {data} = await axios.get("https://dummyjson.com/products?limit=0")
      setProductCount(data.total);
      setProduct(data.products);
      setIsloading(false);
    }
    
    getProducts();

    console.log("2nd");
    console.log("hii");

    return () =>{
      console.log("clean up function");      
    }
    
  }, [name]);

    // console.log("3rd");

  // if(isLoading){
  //   return <div class="loader"></div>
  // }

  return (
    <div>
      {showTimer && <Timer />}
      <button onClick={() => setShowTimer((prev) => !prev)}>
        Toggle Timer Component
      </button>
      <br />
      Product - {productCount}
      <br />
      <input type="text" onInput={(e) => setName(e.target.value)} />
      <ul>
        {isLoading ? (
          <div className="loader"></div>
        ) : (
          product.map((p) => <li key={p.id}>{p.title}</li>)
        )}
      </ul>
    </div>
  );
}

export default App;
