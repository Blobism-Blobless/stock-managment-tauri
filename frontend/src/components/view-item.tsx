
import { API_IP } from "../config";
import type {Item} from "../types"

//Pop up menu which shows the details of an item
export function ViewItem({ Close, Item }: { Close: () => void; Item: Item}) {

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className=" h-120 w-80 bg-white p-4  rounded-[0.4rem] flex flex-col gap-2 border border-gray-300">
                <div className="flex justify-between">
                    <h1 className="font-semibold">Current item</h1>
                <button className="self-end" onClick={Close}>Close</button>
                </div>

                <div className=" h-52">
                <div className="flex justify-between">
                    <h2 className="h-10 w-33 bg-white border border-gray-300 rounded-[0.4rem] px-1 py-1.5 truncate"  >{Item.name} </h2>
                    
                    
                        <h2 className="h-10 w-16 bg-white border border-gray-300 rounded-[0.4rem] px-1 py-1.5"  >£{Item.price} </h2>
                    
                    <h2 className="h-10 w-20 bg-white border border-gray-300 rounded-[0.4rem] px-1 py-1.5"  >{Item.quantity} </h2>
                    
                </div>
            
                    
                    <h2 className="h-30 w-full bg-white border border-gray-300 rounded-[0.4rem] px-1 py-1.5 my-1.5 resize-none overflow-y-auto break-words" >{Item.description} </h2>
                    <div className="flex justify-center">
                        {/* uses the placeholder image if theres an error with the image */}
                        <img onError={(event) => (event.currentTarget.src = "/Stock/placeholder.jpg")} src={API_IP +Item.image_url} alt={Item.name} className="w-60 h-60 object-contain"/> 
                    </div>
                 </div>   
                    
                
            </div>
        </div>
    )

}

