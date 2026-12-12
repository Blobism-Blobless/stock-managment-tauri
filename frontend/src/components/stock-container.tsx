
export function Stockblock ({Name, Quantity, Price, Image}: {Name: string; Quantity: number; Price: number; Image: string}) {

    return (
        <div className="w-47 h-72 bg-white m-2 p-2 border border-gray-300 rounded-[0.4rem] shrink-0">
             <img src={Image} alt={Name} className="w-41 h-41 object-contain"/>
             <h2 className="font-semibold">{Name}</h2>

             <div className="h-0.5 w-full bg-gray-300"/>

            <div className="flex justify-between">
                <button className="h-8 w-20.5 my-1 bg-amber-300 rounded-[0.4rem] hover:bg-yellow-500">
                    View
                </button>

                <button className="h-8 w-20.5 my-1 bg-red-500 rounded-[0.4rem] hover:bg-red-700">
                    Delete
                </button>
            </div>
            <div className="h-0.5 w-full bg-gray-300"/>

             <div className="flex justify-between">
                <h2 className="">in stock: {Quantity}</h2>
                <h2 className="font-semibold">£{Price}</h2>
             </div>
        </div>
    );
}