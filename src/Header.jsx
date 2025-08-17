export default function Header(){
    return (
        <>
            <header className=" font-serif bg-[#ff5200]">
             {/* div number one */}
            <div className=" flex justify-between px-20 py-8 "> 
                <img className="h-12 w-40" src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" ></img>
                
                <div className="  text-white text-base font-bold flex gap-15 items-center"> 
                        <a href="https://www.swiggy.com/corporate/" target="_blank">Swiggy Corporate</a>
                        <a href="https://partner.swiggy.com/login#/swiggy" target="_blank">Partner with us</a>
                        <a href="#" className=" border px-4 py-3 rounded-2xl">Get the App  &nbsp;       
                                <i class="fa-solid fa-arrow-up-right-from-square"></i>    
                               
                        </a>
                        
                            <a href="#" className=" border border-black px-4 py-3 bg-black rounded-2xl">Sign In</a>
                        

                </div>
            </div>

             {/*  second box */}

            <div className="pt-16 pb-8 relative">
            <img className=" h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
            <img className=" h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>

            
                    <div className=" text-5xl text-white font-bold max-w-[60%] container mx-auto text-center">
                    Order food & groceries. Discover best restaurants. Swiggy it!
                    </div>
                    <div className=" max-w-[70%] container mx-auto flex gap-5 py-16 px-8">
                            {/* <input placeholder="Delhi, India" type="text" className=" bg-white px-7 py-4 w-[40%] rounded-2xl"></input>
                            <input className=" bg-white px-7 py-4 w-[55%] rounded-2xl" placeholder="Search for restaurant and items for more"></input> */}
                            <select className="bg-white px-7 py-4 w-[40%] rounded-2xl">
                             <option value="null" selected disabled>Delhi, India</option>
                                 <option value="kolkata">Kolkata, India</option>
                                 <option value="Delhi">Delhi, India</option>
                                 <option value="Mumbai">Mumbai, India</option>
                                 <option value="channai">Channai, India</option>
                                 <option value="Bangaluru">Bangaluru, India</option>
                                 <option value="joypur">Jaypur, India</option>
                            </select>
                            

                <div className="border border-black bg-white rounded-2xl min-w-[55%] py-3 px-3.5">
            <input 
                type="text" 
                placeholder="Search for restaurant and items for more" 
                className=" border-none outline-none w-[95%]"
            />
            <i className="fa-solid fa-magnifying-glass text-gray-500 text-lg cursor-pointer"></i>
                </div>


                    </div>
            </div>


              {/* thired box */}
            <div className=" max-w-[80%] container mx-auto flex">
              <a href="https://www.swiggy.com/restaurants"><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" ></img></a>  

                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1"><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/16/ca34e375-f1bd-4a2e-a3e7-0a20833be83b_IM4BU1.png" ></img></a>

                <a href="https://www.swiggy.com/dineout"> <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/76c30e5a-8adb-4795-bf5b-fa64e9e9e1d3_DO4BU.png" ></img></a>

                <a href="https://www.swiggy.com/genie"><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/31/14033c0b-8907-420b-b72a-d26cfa68dc7b_Genie4BU.png" ></img></a>
            </div>

            </header>

        </>
    )
}