import React from "react";
import{motion} from'framer-motion'
import {fadein} from'../variants'   
import { FaArrowRightLong } from "react-icons/fa6";

import imag from'../assets/image 18.png'
import imag2 from'../assets/image 19.png'
import imag3 from'../assets/image 20 (1).png'

const Blog=()=>{
const blogs=[
    {id:1,title:"Creating Streamlined Safeguarding Processes with OneRen",image:imag},
    {id:2,title:"What are your safeguarding responsibilities and how can you manage them?",image:imag2},
    {id:3,title:"Revamping the Membership Model with Triathlon Australia",image:imag3},
]
    return(
        <div className="px-4 lg:px-14 max-w-screen-2xl mx-auto my-12" id="testimonial"> 
            <motion.div 
             variants={fadein("right",0.4)}
            initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.7}}
            className="text-center md:w-1/2 mx-auto">
                <h4 className="font-semibold text-4xl text-neutralDGrey mb-4">Caring is the new marketing</h4>
                <p className=" text-neutralGrey  mb-8 text-sm md:w-3/4 mx-auto">The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.</p>
            </motion.div>
            {/* all blogs */}
            <motion.div 
             variants={fadein("left",0.4)}
initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.7}}
            className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-8 ">
                {
                    blogs.map(blog=> <div key={blog.id} className="mx-auto relative mb-12 cursor-pointer ">
                        <img className="hover:scale-95 transition-all duration-300" src={blog.image} alt="" />
                        <div className="text-center bg-white md:w-3/4 mx-auto px-4 py-6  shadow-lg rounded-md absolute -bottom-14 left-0 right-0 ">
                            <h3 className="mb-3 text-neutralGrey font-semibold">{blog.title}</h3>
                            <div className="flex items-center justify-center gap-8">
                                <a href="/" className="icon font-bold text-brandprimary duration-300 hover:text-neutral-700">Readmore <FaArrowRightLong className="right inline-block ml-1"/></a>
                            </div>
                        </div>
                    </div>)
                }
            </motion.div>
        </div>
    )
}
export default Blog