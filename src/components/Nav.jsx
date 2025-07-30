import React from 'react'
import img from "../assets/logos/CompanyLogo.png"
import { CircleUserRound } from 'lucide-react';
const Nav = () => {
  return (
    
      <div className='py-6 px-16 flex gap-16 items-center justify-between'>
        <div ><img src={img} alt="" className='w-42 h-8'/></div>
        <div className='flex gap-6 justify-between'>
        <h1>Home</h1>
        <h1>About Us</h1>
        <h1>Community Guidelines</h1>
        <h1>Write Us</h1>
        <h1>Blog</h1>
        </div>
        <div className='flex gap-4 items-center'>
            <button className='rounded-full border py-2 px-4 flex gap-2  border-[#E3E3E2]'>Sign Up</button>
            <CircleUserRound  />
        </div>
      </div>
   
  )
}

export default Nav
