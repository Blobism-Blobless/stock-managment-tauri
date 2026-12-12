
import "./App.css";
import { Nav } from "./components/nav";
import { Stockblock } from "./components/stock-container";
import { useState } from "react";
import { useEffect } from "react";

type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  description: string;
  image_url: string;
};

function App() {

  const [Items, SetItems] = useState <Item[]>([]);

  const [Search, SetSearch] = useState("")

  useEffect(() => {
    fetch("http://127.0.0.1:8000/items")
    .then((Response) => Response.json())
    .then((data) => SetItems(data));

  }, []);

    const SearchStock = Items.filter((Item) => 
    Item.name.toLowerCase().includes(Search.toLowerCase()) //Sets the text to lowercase for both the results and search itself
  );


  return (
    <main >
      <Nav />

      <div className="flex justify-center gap-2 mt-2">
          <button className="bg-blue-200 w-18 rounded-[0.4rem] border border-gray-300 hover:bg-blue-400">Filters</button>
          <input value={Search} onChange={(event) => SetSearch(event.target.value)} type="text" placeholder="Search our stock" className="h-10 w-100 px-2.5 bg-white border border-gray-300 rounded-[0.4rem] shrink-0 "/>
          
      </div>

      <div className=" flex flex-wrap ">
      {SearchStock.map((Item) => (
        <Stockblock key={Item.id} Name={Item.name} Quantity={Item.quantity} Price={Item.price} Image={Item.image_url} />
      ))}
      </div>

      
    </main>
  );
}

export default App;
