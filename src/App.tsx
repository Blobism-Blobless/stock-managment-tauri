
import "./App.css";
import { Nav } from "./components/nav";
import { Stockblock } from "./components/stock-container";
import { useState } from "react";

const Items = [
        {id: 1, name: "ELEGOO Carbon PTEG", quantity: 320, price: 11.04, image: "/Stock/carbon.webp" },
        {id: 2, name: "ESUN Matt Mint Green PETG", quantity: 21, price: 12.60, image: "/Stock/esun-petg-matte-mint-green-850042-en.webp" }
    ]



function App() {

  const [Search, SetSearch] = useState("")

  const SearchStock = Items.filter((Item) =>
    Item.name.toLowerCase().includes(Search.toLowerCase()) 
  );


  return (
    <main >
      <Nav />

      <div className="flex justify-center gap-2 mt-2">
          <button className="bg-blue-200 w-18 rounded-[0.4rem] border border-gray-300 hover:bg-blue-400">Filters</button>
          <input value={Search} onChange={(event) => SetSearch(event.target.value)} type="text" placeholder="Search our stock" className="h-10 w-100 px-2.5 bg-white border border-gray-300 rounded-[0.4rem] shrink-0 "/>
          <button className="bg-gray-200 w-18 rounded-[0.4rem] border border-gray-300 hover:bg-gray-400">Search</button>
      </div>

      <div className=" flex flex-wrap ">
      {SearchStock.map((Item) => (
        <Stockblock key={Item.id} Name={Item.name} Quantity={Item.quantity} Price={Item.price} Image={Item.image} />
      ))}
      </div>

      
    </main>
  );
}

export default App;
