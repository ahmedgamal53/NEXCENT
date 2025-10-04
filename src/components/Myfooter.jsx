import React from 'react';
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsDribbble, BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import logo from "../assets/Icon.png";

const Myfooter=()=>{

    return(
         <Footer container className="rounded-none">
      <div className="w-full " id='faq'>
        <div className="px-20 grid w-full justify-between sm:flex md:flex-row flex-col sm:justify-between md:flex md:grid-cols-1">
          <div className='space-y-5 mb-8 mt-5'>
            <a href="" className='mb-12 text-2xl font-semibold flex items-center space-x-3 '><img src={logo} alt="" className='w-10  items-center' /><span className='text-[#263238]'>NEXCENT</span></a>
          <div>
            <p className='mb-1 text-white'>Copyright © 2020 Landify UI Kit.</p>
            <p className='text-white'>All rights reserved</p>
          </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 md:grid-cols-3 sm:grid-cols-2 sm:gap-6">
            <div>
              <FooterTitle title="Company" />
              <FooterLinkGroup col>
                <FooterLink href="#">About us</FooterLink>
                <FooterLink href="#">Blog</FooterLink>
                <FooterLink href="#">Contact us</FooterLink>
                <FooterLink href="#">Pricing</FooterLink>
                <FooterLink href="#">Testimonials</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Support" />
              <FooterLinkGroup col>
                <FooterLink href="#">Help center</FooterLink>
                <FooterLink href="#">Terms of service</FooterLink>
                <FooterLink href="#">Legal</FooterLink>
                <FooterLink href="#">Privacy policy</FooterLink>
                <FooterLink href="#">Status</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Stay up to date" />
              <FooterLinkGroup col>
                <input type="email" name="" placeholder='Your email address' id=""  className='bg-neutral-700  w-[190px] '></input>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <FooterDivider />
        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <FooterCopyright href="#" by="Flowbite™" year={2022} />
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon href="#" icon={BsFacebook} />
            <FooterIcon href="#" icon={BsInstagram} />
            <FooterIcon href="#" icon={BsTwitter} />
            <FooterIcon href="#" icon={BsGithub} />
            <FooterIcon href="#" icon={BsDribbble} />
          </div>
        </div>
      </div>
    </Footer>
    )
}
export default Myfooter
