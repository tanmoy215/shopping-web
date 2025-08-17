
export default function DineCard({val}){
    return (
        <div className=" max-w-sm flex-none bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
  <a href={val?.cta?.link} target="_blank" >
    {/* Image Section */}
    <div className="relative">
      <img 
        src={`https://media-assets.swiggy.com/swiggy/image/upload/${val?.info?.mediaFiles?.[0]?.url}`} 
        alt="Restaurant Image" 
        className="h-48 w-full object-cover rounded-t-2xl"
      />
      {/* Name & Rating Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 rounded-b-2xl flex justify-between">
        <p className="text-white font-bold text-xl">{val?.info?.name || "Unknown"}</p>
        <p className="text-yellow-400 font-semibold">{val?.info?.rating?.value || "N/A"} ⭐</p>
      </div>
    </div>




    {/* Details Section */}
    <div className="p-4 flex flex-col gap-2">
      {/* Cuisine & Cost */}
      <div className="flex justify-between text-gray-700 text-sm">
        <p>{val?.info?.cuisines?.join(", ") || "Cuisines not available"}</p>
        <p className="font-semibold">{val?.info?.costForTwo}</p>
      </div>

      {/* Address & Distance */}
      <div className="flex justify-between text-gray-500 text-xs">
        <p>{val?.info?.locationInfo?.formattedAddress || "Address not available"}</p>
        <p>{val?.info?.locationInfo?.distanceString || "N/A"}</p>
      </div>

      {/* Table Booking */}
      <div className="text-center text-blue-600 font-medium underline cursor-pointer">
        <p>Table Booking Available</p>
      </div>

      {/* Offer Section */}
      {val?.info?.offerInfoV2?.otherOffers?.offers?.[0]?.header && (
        <div className="flex justify-between items-center w-full p-2 border rounded-xl bg-green-600 text-white font-bold">
          <p>{val?.info?.offerInfoV2?.otherOffers?.offers[0]?.header}</p>
          <p className="text-xs">+3 more</p>
        </div>
      )}

      {/* Bank Offers */}
      <div className="w-full p-2 border rounded-xl bg-green-200 text-green-800 text-center">
        <p>Up to 10% off with bank offers</p>
      </div>
    </div>
  </a>
</div>

    )
}
