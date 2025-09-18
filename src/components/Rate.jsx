import React, { useState } from 'react'

const Rate = () => {
  const [selected, setselected] = useState({
        Quality:"",
        work:"",
        growth:"",
        rating:"",
        manager:"",
        team:"",
        overall:""

  })
    let data = [
        {
            id:1,
            label:"Quality",
            title:"Quality of work",
            rate:["Good","Average","Bad"]
        },
        {
            id:2,
            label:"work",
            title:"Work life balance",
              rate:["Good","Average","Bad"]
        },
        {
            id:3,
            label:"growth",
            title:"Growth and learning",
              rate:["Good","Average","Bad"]
        },
        {
            id:4,
            label:"rating",
            title:"Appraisal ratings",
              rate:["Good","Average","Bad"]
        },
        {
            id:5,
            label:"manager",
            title:"Experience with your manager",
              rate:["Good","Average","Bad"]
        },
        {
            id:6,
            label:"team",
            title:"Experience with your team",
              rate:["Good","Average","Bad"]
        },
        {
            id:7,
            label:"overall",
            title:"Overall experience",
              rate:["Good","Average","Bad"]
        },
    ]
    const handleSelect=(label,value) =>{
      setselected((prev)=>({...prev,[label]:value}))
    }
    const Color = {
      "Good":"#22C55E",
      "Average":"#0EA5E9",
      "Bad":"#EF4444"
    }

   
  return (
    <div className="w-full flex flex-col items-center  gap-[16px] ">
        
        <div className="w-full  grid grid-cols-2 items-center gap-4">
           {
            data.map((item,index)=>(
               <div className="w-full  flex flex-col items-start gap-2">
                <h1 className="font-medium text-[16px] font-inter-tight text-[#1E1E1E]">{item.title}</h1>
                <div className="flex  gap-4 items-center">
                   {
                    item.rate?.map((items,index)=>(
                         <button
                         style={
                          {
                            borderColor:selected[item.label] == items && Color[items], 
                            color:selected[item.label] == items && Color[items], 
                          }
                         }
                         onClick={()=>{
                              handleSelect(item.label,items)
                         }} className="rounded-[8px] border py-[12px] px-[16px] flex gap-[8px] border-[#E3E3E2] font-normal font-inter-tight text-[16px]">{items}</button>
                    ))
                   }
                </div>
            </div>
            ))
           }
        </div>
    </div>
  )
}

export default Rate