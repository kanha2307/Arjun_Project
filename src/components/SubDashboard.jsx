import { Columns3, Eye, Key } from 'lucide-react'
import React from 'react'

const SubDashboard = () => {
  
    const data = [
        {
            id:1,
            title:"Total Page Views",
            total:1024,
            color:'bg-[#E6FFDA]',
            icon:<Eye/>
        },
        {
            id:2,
            title:"Total Signups",
            total:836,
            color:'bg-[#FFF0DA]',
            icon:<Key/>
        },
        {
            id:3,
            title:"Total Page Views",
            total:1024,
            color:'bg-[#DBF0FF]',
            icon:  <Columns3 />

        },
    ]
    const subData = [
        {
            id:1,
            name:'Avg. Landing Page Session Time',
            content:'12min 02sec'
        },
        {
            id:2,
            name:'Number of Reviews Searched',
            content:'256'
        },
        {
            id:3,
            name:'Click on See Reviews',
            content:'387'
        },
        {
            id:4,
            name:'Total Engagement',
            content:  <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <h1 className="font-inter-tight font-medium text-[24px] text-[#000000]">3246</h1>
            <h1 className="font-inter-tight font-normal text-[16px] text-[#4E4E4E]">Likes</h1>
        </div>
        <div className="flex items-center gap-2">
            <h1 className="font-inter-tight font-medium text-[24px] text-[#000000]">843</h1>
            <h1 className="font-inter-tight font-normal text-[16px] text-[#4E4E4E]">Comment</h1>
        </div>
    </div>
        },
        {
            id:5,
            name:'Click on Contibute',
            content:'652'
        },
        {
            id:6,
            name:'Avg. Session Time on Seeing Reviews',
            content:'30min 05sec'
        },
    ]
  return (
    <div className='w-full h-screen flex flex-col py-[48px] px-4 rounded-tl-2xl rounded-tr-2xl gap-8'>
        <div className="font-bold text-[36px] text-[#000000]">Dashboard</div>
        <div className="flex flex-col gap-4 items-start w-full">
            <div className="flex gap-4 items-center w-full">
             {
                data.map((item,index)=>(
                       <div className={`flex flex-col items-start rounded-2xl py-[24px] px-[32px] ${item.color} gap-4 w-1/3`}>
                   <div className="flex gap-3 items-center ">
                    {item.icon}
                    <div className="font-inter-tight font-medium text-[20px] text-[#000000]">{item.title}</div>
                   </div>
                   <div className="font-semibold text-[32px] text-[#000000]">{item.total}</div>
                </div>
                ))
             }
                 
            </div>
            <div className="grid grid-cols-2 gap-4 items-center w-full">
               {
                subData.map((item,index)=>(
                     <div className="rounded-2xl flex flex-col items-start  py-6 px-8 gap-4  bg-[#F7F7F7] w-full">
                    <div className="font-inter-tight text-[#4E4E4E] text-[20px] font-medium">{item.name}</div>
                    <div className="font-medium font-inter-tight text-2xl text-[#000000]">{item.content}</div>
                </div>
                ))
               }
            </div>
        </div>
    </div>
  )
}

export default SubDashboard