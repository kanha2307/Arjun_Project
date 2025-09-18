import React from 'react'
import img from "../assets/images/blog.png"
const BlogCard = ({item}) => {
  return (
    <div className=' rounded-3xl pb-6 flex flex-col  drop-shadow-md gap-4 bg-[#FFFFFF] overflow-hidden'>
      <img src={item.icon} alt="" className='w-[368px] h-[260px] relative'/>
      <div className=" rounded-full py-1 px-2 flex gap-1 items-center bg-[#FFFFFF] drop-shadow-md font-inter-tight font-normal text-[14px] text-black absolute top-5 left-5">{item.tag}</div>
       <div className="flex flex-col px-6 gap-2 items-center w-[368px] ">
        <h1 className='font-erode font-semibold text-[24px] text-black'>{item.title}</h1>
        <p className='font-inter-tight font-normal '>{item.label}<span className='text-[#2563EB] font-erode font-normal'>...read more</span></p>
       </div>
    </div>
  )
}

export default BlogCard