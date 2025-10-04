import React from "react";
import { Carousel } from "flowbite-react";
import banner1 from"../assets/Illustration.png"
const Home =()=>{

    return(
        <div className="bg-neutralsilver " id="home"> 
        <div className=" px-4 lg:px-14 max-w-screen-2xl mx-auto min-h-screen h-screen">
 <Carousel className="w-full mx-auto" >
        <div className=" my-28 md:my-8 flex flex-col md:flex-row-reverse  items-center justify-center gap-12 ">
            <div>
                <img className="w-52 md:w-full"  src={banner1} alt="" />
            </div>
            {/* hero text */}
            <div className="md:w-1/2">
                <h1 className="text-5xl font-semibold mb-4 text-neutralDGrey leading-snug">Lessons and insights <span className="block text-brandprimary leading-snug">from 8 years</span></h1>
                <p className="text-neutralGrey text-base mb-8 ">Where to grow your business as a photographer: site or social media?</p>
                <button className="md:mb-1 mb-12 text-white bg-brandprimary px-6 py-3 rounded hover:bg-neutralGrey transition-all duration-300 hover:-translate-y-4 ">Register</button>
            </div>
        </div>

        <div className=" my-28 md:my-8 flex flex-col md:flex-row-reverse  items-center justify-center gap-12 ">
            <div className="">
                <img className="w-52 md:w-full" src={banner1} alt="" />
            </div>
            {/* hero text */}
            <div className="md:w-1/2">
                <h1 className="text-5xl font-semibold mb-4 text-neutralDGrey leading-snug">Learn and Earn Money <span className="block text-brandprimary leading-snug">in 4 Mounth</span></h1>
                <p className="text-neutralGrey text-base mb-8 ">Where to grow your business as a photographer: site or social media?</p>
                <button className="md:mb-1 mb-12 text-white bg-brandprimary px-6 py-3 rounded hover:bg-neutralGrey transition-all duration-300 hover:-translate-y-4 ">Register</button>
            </div>
        </div>
        
        </Carousel>
        </div>
            
        </div>
    )
}

export default Home