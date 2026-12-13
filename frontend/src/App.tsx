
import "./App.css";
import { IoAddOutline } from "react-icons/io5";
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

  const LoadItems = () => {
    fetch("http://127.0.0.1:8000/items")
    .then((Response) => Response.json())
    .then((data) => SetItems(data));
  }

  const [Search, SetSearch] = useState("")

  useEffect(() => {
    LoadItems();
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
          <button className="bg-green-200 w-10 flex justify-around items-center rounded-[0.4rem] border border-gray-300 hover:bg-green-400 text-[1.4rem]"><IoAddOutline /></button>
      </div>

      <div className=" flex flex-wrap justify-center">
      {SearchStock.map((Item) => (
        <Stockblock key={Item.id} Id={Item.id} Name={Item.name} Quantity={Item.quantity} Price={Item.price} Image_url={"http://127.0.0.1:8000" + Item.image_url} Refresh={LoadItems} />
      ))}
      </div>

      
    </main>
  );
}

export default App;
