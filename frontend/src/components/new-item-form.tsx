import { useState } from "react";
import { API_IP } from "../config";


export function AddItemForm({ Refresh, Close }: {Refresh: () => void; Close: () => void}) {

    const [Name, SetName] = useState("");
    const [Price, SetPrice] = useState("");
    const [Quantity, SetQuantity] = useState("");
    const [Description, SetDescription] = useState("");

    const [ImageURL, SetImageURL] = useState <File>();

    const AddItem = (ImageURL: string) => {
        fetch(API_IP + "/item", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                name: Name,
                price: Number(Price),
                quantity: Number(Quantity),
                description: Description,
                image_url: ImageURL,
            }),
        })
        .then(() => {
            Refresh()
            Close();
            SetName("");
            SetPrice("");
            SetQuantity("");
            SetDescription("");
            
        });
    };

    const Save = () => {
        if (!ImageURL) {
            AddItem("");
            return;
        }

        const formData = new FormData();
        formData.append("file", ImageURL);

        fetch(API_IP + "/upload", {method: "POST", body: formData})
        .then((response) => response.json())
        .then((data) => AddItem(data.image_url));
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <form onSubmit={Save} className=" h-80 w-80 bg-white p-4  rounded-[0.4rem] flex flex-col gap-2 border border-gray-300">
                <div className="flex justify-between">
                    <h1 className="font-semibold">Add new Item to stock</h1>
                <button className="self-end" onClick={Close}>Close</button>
                </div>

                <div className=" h-52">
                <div className="flex justify-between">
                    <input required className="h-10 w-33 bg-white border border-gray-300 rounded-[0.4rem] px-1" placeholder="Name" value={Name} onChange={(e) => SetName(e.target.value)}/>
                    
                    <input required className="h-10 w-16 bg-white border border-gray-300 rounded-[0.4rem] px-1" placeholder="Price" value={Price} onChange={(e) => SetPrice(e.target.value)}/>
                    <input required className="h-10 w-20 bg-white border border-gray-300 rounded-[0.4rem] px-1" placeholder="Quantity" value={Quantity} onChange={(e) => SetQuantity(e.target.value)}/>
                    
                </div>
            
                    
                    <textarea className="h-30 w-full bg-white border border-gray-300 rounded-[0.4rem] px-1 my-1.5 resize-none" placeholder="Description" value={Description} onChange={(e) => SetDescription(e.target.value)}/>
                    <input className="h-10 w-full bg-white border border-gray-300 rounded-[0.4rem] file:bg-blue-100 file:border file:border-gray-300 file:rounded-[0.4rem] file:w-25 pt-1.5 px-9" type="file" accept="image/*" onChange={(e) => SetImageURL(e.target.files?.[0])}/>
                 </div>   
                    
                <div className="flex justify-center">
                    <button type="submit" className="bg-green-500 h-7 w-full border px-1 mt-3 border-gray-300 rounded-[0.4rem]" >Add Item to stock</button>
                </div>
            </form>
        </div>
    )

}

