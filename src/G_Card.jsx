export default function G_Card({val}){
    return (
        <> 
        <div className=" flex-none  font-bold">
          <a href={val?.action?.link} target="_blank">
            <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+val?.imageId} className=" w-40 h-50"></img>
           </a>
           <h1 className=" text-center">{val?.action.text}</h1>
        </div>
           
        </>
    )
}