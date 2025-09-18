import React, { useState } from 'react'
import img from "../assets/logos/CompanyLogo.png"
import { LayoutDashboard , Trophy, Grid2x2, FolderKanban, Rss, ClockArrowUp } from 'lucide-react'
import SubDashboard from '../components/SubDashboard'
import Allreview from '../components/Allreview'
import PendingReview from '../components/PendingReview'
import { useAppContext } from '../context/Usercontext'
import Topten from '../components/Topten'

const Dashboard = () => {
    
    const {select,setselect} =useAppContext()
    const data = [
        {
            id:1,
            name:"Dashboard",
            icon:    <LayoutDashboard />
        },
        {
            id:2,
            name:"All Reviews",
            icon:   <Grid2x2 /> 

        },
        {
            id:3,
            name:"Pending Reviews",
            icon: <ClockArrowUp />
        },
        {
            id:4,
            name:"Top 10 Reviews",
            icon: <Trophy />
        },
        {
            id:5,
            name:"Blogs",
            icon:   <Rss />
        },
        {
            id:6,
            name:"Manager Review",
            icon:   <FolderKanban />
        },
     
    ]
  return (
    <div className='h-screen w-full flex '>
       <div className="w-[217px] h-screen py-[48px] px-[16px] bg-[#F7F8F7] border border-[#E3E3E2] flex flex-col items-center gap-[32px]">
            <img src={img} className='w-[148px] flex gap-[10px] ' alt="" />
            <div className="flex flex-col items-center gap-6">
              {
                data.map((item,index)=>(
                      <button onClick={()=>{
                        setselect(item.id)
                        
                      }} className={`rounded-md w-[182px] flex text-nowrap items-center py-2 px-4 gap-2 font-medium font-inter-tight ${ 
                        item.id ==select && "bg-[#171717] text-[#FFFFFF]"
                      } text-[#737571] ` }>
                    {item.icon}
                    <div className="">{item.name}</div>
                </button>
                ))
              }
            </div>

       </div>
     {
        select == 1 && <SubDashboard/> ||
        select == 2 &&  <Allreview/> ||
        select == 3 &&  <PendingReview/> ||
        select == 4 &&  <Topten/>
      }

    </div>
  )
}

export default Dashboard