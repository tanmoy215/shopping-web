import G_Card from './G_Card';
import {GrocerGridCard} from './utils/Grocery';
export default function Glocery(){
    return (
        <>
            <div className=' w-[80%]  container mx-auto  flex flex-wrap gap-4.8 mt-20'> 
                <div className=' text-2xl text-black font-extrabold pt-4 pb-15'>
                    <h1>
                    Shop groceries on Instamart
                    </h1>
                </div>
                <div className="flex flex-nowrap overflow-x-auto gap-6 object-cover">
                    {
                        GrocerGridCard.map(val=><G_Card key={val.id} val={val}/>)
                    }
                </div>
            </div>
        </>
    )
}