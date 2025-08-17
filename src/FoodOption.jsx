import FoodCard from "./FoodCard";
import { imageGridCards } from "./utils/FoodData";
export default function FoodOption(){
    return (
        <>
     <div className="w-[80%] container mx-auto  flex flex-wrap gap-4.8 mt-20">
                {
                    imageGridCards.map(FoodData=><FoodCard key={FoodData.id} FoodData={FoodData}/>)
                }
     </div>
        </>
    )
}