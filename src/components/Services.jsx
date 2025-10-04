import React from "react";
import{motion} from'framer-motion'
import {fadein} from'../variants'
import icon from"../assets/icons/Icon.png"
import icon1 from"../assets/icons/Icon (1).png"
import icon2 from"../assets/icons/Icon (2).png"

import logo1 from'../assets/icons/Logo (1).png'
import logo2 from'../assets/icons/Logo (2).png'
import logo3 from'../assets/icons/Logo (4).png'
import logo4 from'../assets/icons/Logo (5).png'
import logo5 from'../assets/icons/Logo (6).png'
import logo6 from'../assets/icons/Logo (7).png'
import logo7 from'../assets/icons/Logo (2).png'


const Service=()=>{
const service=[
    {id:1,title:"Membership Organisations",descreption:"Our membership management software provides full automation of membership renewals and payments",image:icon },
    {id:2,title:"National Associations ",descreption:"Our membership management software provides full automation of membership renewals and payments",image:icon1},
    {id:3,title:"Clubs And Groups ",descreption:"Our membership management software provides full automation of membership renewals and payments",image:icon2 },
]


    return(
        <div className="md:px-14 px-4 py-16 max-w-screen-2xl mx-auto" id="service">
            <motion.div 
            variants={fadein("up",0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.7}}
            className="text-center my-8">
            <h2 className="text-4xl text-neutralDGrey font-semibold mb-2 ">Our Clients</h2>
            <p className="text-neutralDGrey ">We have been working with some Fortune 500+ clients</p>
            {/* company logo */}

            <div className="my-12 flex flex-wrap justify-between items-center gap-8">
                <img src={logo1} alt="" />
                <img src={logo2} alt="" />
                <img src={logo3} alt="" />
                <img src={logo4} alt="" />
                <img src={logo5} alt="" />
                <img src={logo6} alt="" />
                <img src={logo7} alt="" />
            </div>
        </motion.div>
        {/* services card */}
        <motion.div 
            variants={fadein("left",0.3)}
            initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.7}}
        className=" text-center mt-20 md:w-1/2 mx-auto ">
                        <h2 className="text-4xl text-neutralDGrey font-semibold mb-2">Manage your entire community in a single system</h2>
            <p className="text-neutralDGrey ">Who is Nextcent suitable for?</p>
        </motion.div>
        {/* cards */}
        <motion.div 
        
            variants={fadein("right",0.4)}
            initial="hidden"
            whileInView={"show"}
            viewport={{once:false,amount:0.5}}
        className="mt-14 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12 md:w-11/12">
            {
                service.map(service=> <div key={service.id} className=" px-4 py-8 text-center md:w-[300px] mx-auto md:h-80 rounded-md shadow cursor-pointer hover:-translate-y-5 hover:border-b-4 
                hover:border-brandprimary transition-all duration-300 flex items-center justify-center h-full">
                    <div>
                        <div className="bg-[#E8F5E9] mb-4 h-14 w-14 mx-auto rounded-tl-3xl"> <img src={service.image} alt="" /></div>
                        <h4 className="text-2xl font-bold text-neutralGrey mb-2 px-2">{service.title}</h4>
                        <p className="text-sm text-neutralGrey ">{service.descreption}</p>
                    </div>
                    </div>)
            }
        </motion.div>

        </div>
    )
}
export default Service