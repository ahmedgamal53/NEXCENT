import React from "react";
import{motion} from'framer-motion'
import {fadein} from'../variants'
import rafiki from'../assets/rafiki.png'
import vector from'../assets/icons/Vector.png'
import vector1 from'../assets/icons/Group 2.png'
import vector2 from'../assets/icons/Vector(1).png'
import vector3 from'../assets/icons/vector(4).png'
const About=()=>{

    return(
        <div className="max-w-screen-2xl  mx-auto my-8" id="about">
        <div className="md:mx-16 mx-auto  lg-px-14 md:flex-row flex-col flex justify-between  items-center gap-12">
            <motion.div
            variants={fadein("right",0.4)}
                        initial="hidden"
                        whileInView={"show"}
                        viewport={{once:false,amount:0.7}}
            className="w-full flex-1 flex justify-center items-center"><img src={rafiki} alt="" /></motion.div>
            <motion.div 
            variants={fadein("left",0.4)}
            initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.7}}
            className="flex-1">
                <h4 className="font-semibold text-4xl text-neutralDGrey w-full  mb-4">The unseen of spending three years at Pixelgrade</h4>
                <p className=" text-neutralGrey text-base mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                <button className="bg-brandprimary text-white py-3 px-5 rounded mb-3 hover:-translate-y-4 duration-300 hover:bg-neutralGrey">Learn More</button>
            </motion.div>
        </div>
{/* company stats */}
            <div className="max-w-screen-2xl lg:px-14 px-4 mx-auto my-8 bg-neutralsilver py-16"  >
        <motion.div
        variants={fadein("up",0.4)}
        initial="hidden"
        whileInView={"show"}
        viewport={{once:false,amount:0.7}}
        className="ms-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="">
                <h4 className="font-semibold text-4xl text-neutralDGrey  mb-4">Helping a local <span className="text-brandprimary block mt-3">business reinvent itself</span></h4>
                <p className=" text-neutralGrey text-base mb-5">We reached here with our hard work and dedication</p>
            </div>
            {/* stats */}
            <div className="w-1/2 flex sm:flex-row flex-col justify-around sm:items-center gap-6 " >
            <div className="space-y-8 ">
                <div className="flex items-center gap-4">
                    <img src={vector} alt="" />
                <div>
                    <h4 className="text-2xl text-neutralDGrey font-semibold">2,245,341</h4>
                    <p>Members</p>
                    </div>
            </div>
                <div className="flex items-center gap-4">
                    <img src={vector1} alt="" />
                <div>
                    <h4 className="text-2xl text-neutralDGrey font-semibold">46,328</h4>
                    <p>Clubs</p>
                    </div>
            </div>
        </div>
            <div className="space-y-8">
                <div className="flex items-center gap-4">
                    <img src={vector2} alt="" />
                <div>
                    <h4 className="text-2xl text-neutralDGrey font-semibold">828,867</h4>
                    <p>Event Bookings</p>
                    </div>
            </div>
                <div className="flex items-center gap-4">
                    <img src={vector3} alt="" />
                <div>
                    <h4 className="text-2xl text-neutralDGrey font-semibold">1,926,436</h4>
                    <p>Payments</p>
                    </div>
            </div>
        </div>
            </div>
        </motion.div>
        </div>
        </div>
    )
}
export default About 