import { useState } from "react";

export function AddItemForm({ Refresh }: {Refresh: () => void}) {

    const [Name, SetName] = useState("");
    const [Price, SetPrice] = useState("");
    const [Quantity, SetQuantity] = useState("");
    const [Description, SetDescription] = useState("");

    const [ImageURL, SetImageURL] = useState <File>();

    const AddItem = (ImageURL: string) => {
        fetch("http://127.0.0.1:8000/item", {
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

        fetch("http://127.0.0.1:8000/upload", {method: "POST", body: formData})
        .then((response) => response.json())
        .then((data) => AddItem(data.image_url));
    }

    return (
        <div className="flex gap-1">
            <input className="h-10 w-13 bg-white border border-gray-300 px-1" placeholder="Name" value={Name} onChange={(e) => SetName(e.target.value)}/>
            <input className="h-10 w-23 bg-white border border-gray-300 px-1" placeholder="Description" value={Description} onChange={(e) => SetDescription(e.target.value)}/>
            <input className="h-10 w-13 bg-white border border-gray-300 px-1" placeholder="Price" value={Price} onChange={(e) => SetPrice(e.target.value)}/>
            <input className="h-10 w-20 bg-white border border-gray-300 px-1" placeholder="Quantity" value={Quantity} onChange={(e) => SetQuantity(e.target.value)}/>
            <input className="h-10 w-40 bg-white border border-gray-300 px-1 py-1.5" type="file" accept="image/*" placeholder="Image" onChange={(e) => SetImageURL(e.target.files?.[0])}/>
            <button className="bg-green-500 h-10 border px-1 border-gray-300 " onClick={Save}>Add Item to stock</button>
        </div>
    )

}

