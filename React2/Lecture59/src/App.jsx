// function Navbar() {
//   return (
//     <ul>
//       <li>Home</li>
//       <li>About</li>
//       <li>Contact us</li>
//       <li>LogIn</li>
//     </ul>
//   );
// }

import Footer from "./components/footer";
import Navbar from "./components/Navbar";
import { Product } from "./components/Product";

// const User = {
//   name: "Amit kumar",
//   isActive: true,
// };

const products = [
  {
    title: "Nime ka shoes",
    price: 1500,
  },
  {
    title: "Pumma ka shoes",
    price: 1300,
  },
  {
    title: "GoldStar ka shoes",
    price: 1000,
  },
];

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ backgroundColor: "white", color: "black" }}>
        {products.map(({title, price},  i) => {
           return  <Product key={i} title={title} price={price}/>
          // (
          //   <article key={i}>
          //     <p>{product.title}</p>
          //     <p>{product.price}</p>
          //   </article>
          // );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default App;
