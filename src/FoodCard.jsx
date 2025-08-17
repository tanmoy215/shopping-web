export default function FoodCard({FoodData}){
    return (
        <>
        <a href={FoodData?.action.link} target="_blank">
        <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+FoodData?.imageId} className="w-40 h-50 object-cover"></img>
        </a>
           
        </>
    )
}