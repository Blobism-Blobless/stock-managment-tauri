import { FaTrashAlt } from "react-icons/fa";
import { useState } from "react";
import { EditItemForm } from "./edit-item-form";
import { ViewItem } from "./view-item";
import type {Item} from "../types"
import { API_IP } from "../config";

export function Stockblock ({Name, Id, Quantity, Price, Image_url, Refresh, Item}: {Name: string; Id: number; Quantity: number; Price: number; Image_url: string; Refresh: () => void; Item: Item}) {

    const [ShowEdit, SetShowEdit] = useState(false);
    const [ShowView, SetShowView] = useState(false);

    return (
        <div className="w-47 h-67 bg-white m-2 p-2 border border-gray-300 rounded-[0.3rem] shrink-0">

             <img onError={(event) => (event.currentTarget.src = "/Stock/placeholder.jpg")} src={Image_url} alt={Name} className="w-41 h-41 object-contain"/>
             
             <div className="flex justify-between">
             <h2 className="font-semibold truncate">{Name}</h2>
             <h2 className="w-15 h-5 justify-end flex">ID: {Id}</h2>
             </div>
             
             <div className="h-0.5 w-full bg-gray-300"/>

            <div className="flex justify-between">
                <button onClick={() => SetShowEdit(true)} className="h-8 w-15.5 my-1 bg-green-400 rounded-[0.3rem] hover:bg-green-500 flex justify-around items-center pt-0.5">
                    Edit
                </button>

                <button className="h-8 w-15.5 my-1 bg-amber-300 rounded-[0.3rem] hover:bg-yellow-500 flex justify-around items-center pt-0.5" onClick={() => SetShowView(true)}>
                    View
                </button>

                <button onClick={() => fetch(API_IP + "/item/" + Id, { method: "DELETE"})
                                        .then(() => Refresh())} 
                                        className="flex justify-around items-center h-8 w-8 my-1 bg-red-500 rounded-[0.3rem] hover:bg-red-700">
                    <FaTrashAlt />
                </button>
            </div>
            <div className="h-0.5 w-full bg-gray-300"/>

             <div className="flex justify-between">
                <h2 className="">in stock: {Quantity}</h2>
                <h2 className="font-semibold">£{Price}</h2>
             </div>
             {ShowEdit && <EditItemForm Item={Item} Refresh={Refresh} Close={() => SetShowEdit(false)} />}
             {ShowView && <ViewItem Item={Item} Close={() => SetShowView(false)} />}
        </div>
    );
}