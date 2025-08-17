import DineCard from "./DineCard";
import { dineoutRestaurants } from "./utils/DineData";

export default function DineOp(){
    return (
        <div className=" w-[80%] mx-auto mt-20 mb-30">
                <h1 className=" text-2xl font-bold">Discover Best restaurant on DineOut</h1>
                <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
                            {
                                dineoutRestaurants.map(val=><DineCard key={val?.info?.id} val={val} />)
                            }
                </div>
                
        </div>
    )
}