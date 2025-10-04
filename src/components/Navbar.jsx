import React,{useState,useEffect} from 'react'
import logo from"../assets/Icon.png"
import { Link } from "react-scroll";
import { FaXmark,FaBars } from "react-icons/fa6";
const Navbar = () => {
const [ismenuopen,setismenuopen]=useState(false)
const [issticky,setissticky]=useState(false)

const togglemenu=()=>{
    setismenuopen(!ismenuopen)
}

useEffect(()=>{
    const handellscrol=()=>{
        if(window.scrollY>100){
            setissticky(true)
        }else{
            setissticky(false)
        }
    }
    window.addEventListener('scroll',handellscrol);
    return()=>{
            window.addEventListener('scroll',handellscrol);
    }
})

const naveitems=[
    {link:"Home",path:"home"},
    {link:"Service",path:"service"},
    {link:"About",path:"about"},
    {link:"Product",path:"product"},
    {link:"Testimonial",path:"testimonial"},
    {link:"FAQ",path:"faq"},
]

  return (
    <header className='w-full bg-white md:bg-transparent fixed top-0 left-0 right-0'>
        <nav className={`py-4 lg:px-14 px-4 ${issticky?"sticky top-0 left-0 right-0 border-b bg-white  duration-1000":""}`}>
            <div className='flex justify-between items-center text-base gap-8'>
            <a href="" className='text-2xl font-semibold flex items-center space-x-3 '><img src={logo} alt="" className='w-10  items-center' /><span className='text-[#263238]'>NEXCENT</span></a>
                {/* nav items for large devices */}
                <ul className='hidden md:flex space-x-12 cursor-pointer '>{
                    naveitems.map(({link,path})=> <Link to={path}  key={path} className='  text-gray900 hover:text-brandprimary first:font-medium ' >{link} </Link>)
                }
                </ul>
                {/* btn for large devices */}
                <div className='space-x-12  hidden lg:flex items-center '>
                    <a href='/' className='text-brandprimary items-center'>Login</a>
                    <button className='bg-brandprimary text-white py-2 px-4 transition-all duration-300 rounded-md hover:bg-neutralGrey'>
                        Sign up
                    </button>
                </div>
                {/* menu btn for  only mobile*/}
                <div className='md:hidden '>
                    <button 
                    onClick={togglemenu}
                    className='text-neutralGrey focus:outline-none focus:text-gray-500'>
                    {
                        ismenuopen?(<FaXmark className=' h-6 w-6 text-neutralGrey' />):(<FaBars className='h-6 w-6 text-neutralGrey'/>)
                    }
                    </button>
                </div>
        </div>
        {/* nav items for mobile  */}
        <div className={` space-y-4  px-4 mt-16 py-7  bg-brandprimary ${ismenuopen?"block fixed top-0 right-0 left-0":"hidden"}`}>{
                    naveitems.map(({link,path})=> <Link to={path}  key={path} className='block cursor-pointer  text-white hover:text-neutralDGrey first:font-medium' >{link} </Link>)
        }
            </div>
        </nav>
        
    </header>
  )
}

export default Navbar

