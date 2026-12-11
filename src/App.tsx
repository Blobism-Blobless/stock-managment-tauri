
import "./App.css";
import { Nav } from "./components/nav";
import { Stockblock } from "./components/stock-container";

const Items = [
        {id: 1, name: "ELEGOO Carbon PTEG", quantity: 320, price: 11.04, image: "/Stock/carbon.webp" },
        {id: 2, name: "ESUN Matt Mint Green PETG", quantity: 21, price: 12.60, image: "/Stock/esun-petg-matte-mint-green-850042-en.webp" }
    ]

function App() {

  

  return (
    <main >
      <Nav />
      <div className=" flex flex-wrap ">
      {Items.map((Item) => (
        <Stockblock key={Item.id} Name={Item.name} Quantity={Item.quantity} Price={Item.price} Image={Item.image} />
      ))}
      </div>

      
    </main>
  );
}

export default App;
