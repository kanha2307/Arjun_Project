import React from 'react'
import '../App'
import Nav from '../components/Nav'

const Login = () => {
  return (
    <div className=' w-full h-screen gradients-background font-inter-tight flex flex-col pr-[64px] pl-[64px] pb-[80px] gap-10'>
      <Nav/>

      <div className='flex flex-col gap-10 items-center'>

        <div className="flex flex-col gap-[16px] ">
            <h1 className='flex flex-col items-center gap-[10px] text-center font-erode font-semibold text-[48px] '>Login to see and create <br />reviews</h1>
            <div className="flex flex-col gap-[10px] items-center text-[#737571] font-medium text-[16px]">
            <h1 className='text-center'>Lorem ipsum dolor sit amet consectetur. Eu elit <br />viverra elit nunc tortor bibendum nulla felis morbi. </h1>
            
          </div>
        </div>

<div className="flex flex-col items-center gap-[16px]">
            
            <div className="flex flex-col items-center gap-[32px]">
               
              <div className=" flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-1">
                        <h1 className='gap-1 font-medium text-[16px]'>Email Address <span className='text-[#EF4444] font-medium text-[16px]'>*</span></h1>
                 <input type="text"  placeholder='john123@gmail.com' className="w-[566px] gap-2 rounded-[6px] border border-[#E3E3E2] py-2 px-3 bg-transparent" />
              
                  </div>
                  <div className="flex flex-col  gap-1">
                        <h1 className='gap-1 font-medium text-[16px]'>Password <span className='text-[#EF4444] font-medium text-[16px]'>*</span></h1>
                 <input type="password"  placeholder='************' className="w-[566px] gap-2 rounded-[6px] border border-[#E3E3E2] py-2 px-3 bg-transparent"  />
                  <h1 className='font-normal text-[14px] text-[#1E1E1E]'>Forgot Password?</h1>
                  </div>
                 
              </div>
               
               <div className="gap-[10px]">
                <button className='rounded-[8px] border py-2 px-4 gap-2  bg-[#2C2C2C] w-[566px]  font-semibold text-[16px] text-white'>Confirm</button>
               </div>
            </div>
            <div className="flex gap-1">
              <h1 className='font-normal text-4 text-[#0d0d0d]'>Don't have an account?</h1>
              <a href="" className=" font-medium font-inter-tight text-[16px] text-[#B753A4]">Signup</a>
            </div>

      </div>
        
      </div>
    </div>
  )
}

export default Login
