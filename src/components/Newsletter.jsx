import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Newsletter=()=>{

    return(
        <div className="px-4 lg:px-14 max-w-screen-2xl mx-auto bg-neutralsilver py-16">
            <div>
                <div className="text-center">
                    <h4 className="font-semibold lg:text-5xl text-3xl  text-neutralDGrey mb-6 lg:leading-snug">Pellentesque suscipit fringilla libero eu.</h4>
                    <div className="flex items-center justify-center gap-8">
                        <a href="/" className="bg-brandprimary text-white py-3 px-4 rounded-md icon font-bold  duration-300 hover:text-neutral-700">Get a Demo <FaArrowRightLong className="right inline-block ml-1"/></a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Newsletter