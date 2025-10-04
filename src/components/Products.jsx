import React from "react";
import{motion} from'framer-motion'
import {fadein} from'../variants'
import { FaArrowRightLong } from "react-icons/fa6";
import tesla from'../assets/image 9.png'
import pana from'../assets/pana.png'
import logo1 from'../assets/icons/Logo (1).png'
import logo2 from'../assets/icons/Logo (2).png'
import logo3 from'../assets/icons/Logo (4).png'
import logo4 from'../assets/icons/Logo (5).png'
import logo5 from'../assets/icons/Logo (6).png'
import logo6 from'../assets/icons/Logo (7).png'
import logo7 from'../assets/icons/Logo (2).png'

const Products=()=>{

    return(
  <div className="max-w-screen-2xl  mx-auto my-8" id="product">
        <div className="md:mx-16 mx-auto  lg-px-14 md:flex-row flex-col flex justify-between  items-center gap-12">
            <motion.div 
             variants={fadein("right",0.4)}
                                    initial="hidden"
                                    whileInView={"show"}
                                    viewport={{once:false,amount:0.7}}
            className=" flex-1  flex justify-center items-center"><img className="w-[300px]" src={pana} alt="" /></motion.div>
            <motion.div
            variants={fadein("left",0.4)}
                                    initial="hidden"
                                    whileInView={"show"}
                                    viewport={{once:false,amount:0.7}}
            className="flex-1">
                <h4 className="font-semibold text-4xl text-neutralDGrey w-full mb-4">How to design your site footer like we did</h4>
                <p className=" text-neutralGrey text-base mb-5">Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
                <button className="bg-brandprimary text-white py-3 px-5 rounded mb-3 hover:-translate-y-4 duration-300 hover:bg-neutralGrey">Learn More</button>
            </motion.div>
        </div>
{/* company stats */}
            <div className="max-w-screen-2xl lg:px-14 px-4 mx-auto my-8 bg-neutralsilver py-16"  >
        <div className="ms-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.div
            variants={fadein("right",0.4)}
                                    initial="hidden"
                                    whileInView={"show"}
                                    viewport={{once:false,amount:0.7}}
            className="flex-[.5_1_0%] ">
                <img className="w-[350px]" src={tesla} alt="" />
            </motion.div>
            {/* stats */}
            <motion.div 
            variants={fadein("left",0.4)}
                                    initial="hidden"
                                    whileInView={"show"}
                                    viewport={{once:false,amount:0.7}}
            className="flex-1">
                <div>
                    <p className="text-sm text-neutralGrey mb-8 leading-7">Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>
                    <h5 className="text-brandprimary text-xl font-semibold mb-2">Tim Smith</h5>
                    <p className="text-base text-neutralGrey mb-8">British Dragon Boat Racing Association</p>
                    <div >
                        <div className="flex items-center gap-8 flex-wrap" >
                       <img src={logo1} alt="" />
                                      <img src={logo2} alt="" />
                                      <img src={logo3} alt="" />
                                      <img src={logo4} alt="" />
                                      <img src={logo5} alt="" />
                                      <img src={logo6} alt="" />
                                      <img src={logo7} alt="" />
                            <div className="flex items-center gap-8">
                                <a href="/" className="icon font-bold text-brandprimary duration-300 hover:text-neutral-700">Meet all customers <FaArrowRightLong className="right inline-block"/></a>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
        </div>
        </div>
    )
}

export default Products