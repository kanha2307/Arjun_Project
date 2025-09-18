import React from 'react'
import img from '../assets/images/Review_Image.png'
import { Cross, Plus } from 'lucide-react'
import { useAppContext } from '../context/Usercontext'

const Contribute = () => {
    const {setcount} = useAppContext()
    const {setdialog} = useAppContext()
  return (
    <div className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] bg-[#FFFFFF] border border-[#E3E3E2] z-20 rounded-[16px] p-10 flex flex-col  gap-[32px] '>
       <Cross onClick={()=>{
        
          setdialog(false)
       }} className='top-4 right-4 absolute cursor-pointer'/>
        <div className="flex flex-col items-center gap-2">
            <h1 className="flex items-center gap-[10px] font-semibold font-erode text-[36px] ">Review Submitted</h1>
            <div className="flex flex-col items-center ">
                <h1 className="font-normal font-inter-tight text-[#737571] w-[494px]">Thank you for writing this review & helping others choose the right team. We will go through it and publish it within the next 48 hours. </h1>
                <h1 className="font-erode font-normal">You are an angel 😊</h1>
            </div>
        </div>
        <div className=" w-full flex flex-col items-center gap-6 border rounded-2xl border-[#E3E3E2] p-[32px]">
            <div className="w-full flex items-center justify-between">
                <div className=" flex items-center gap-3">
                    <img src={img} className='h-[48px] w-[48px] ' alt="" />
                    <div className="flex flex-col items-start    gap-1">
                        <h1 className="text-[#0D0D0D] font-inter-tight font-medium text-[20px] ">You</h1>
                        <h1 className="text-[#737571] font-normal font-inter-tight">UX Designer</h1>
                    </div>
                </div>
                <div className=""></div>
            </div>
            <div className="font-inter-tight font-normal">Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames.</div>
        </div>
        <div className="flex items-start gap-4">
            <button onClick={()=>{
                setcount(false)
            }} className='flex items-center justify-between rounded-lg py-3 px-4 gap-2 bg-[#2C2C2C] font-inter-tight font-semibold text-[#FFFFFF]'>
                <Plus/>
                <h1 className="">Contribute Again</h1>
            </button>
        </div>
    </div>
  )
}

export default Contribute