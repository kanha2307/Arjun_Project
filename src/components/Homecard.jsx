import React, { useState } from "react";
import { Progress } from "./ui/progress";
import { useAppContext } from "../context/Usercontext";
import { Heading1 } from "lucide-react";
import Basic from "../components/Basic";
import Rate from '../components/Rate'
import Thought from '../components/Thought'
import Contribute from "./Contribute";
const Homecard = () => {
    const {setdialog} = useAppContext()
    const {count,setcount} = useAppContext()
    const [count2, setcount2] = useState(1)
    let step = [
        {id:1,
         count:33
        },
        {id:2,
         count:66
        },
        {id:3,
         count:100
        },

    ]
   
  return (
    <div className="absolute h-full w-full bg-black/70  z-10 inset-0">
        { count ? <Contribute /> :  <div className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] bg-[#FFFFFF] border border-[#E3E3E2] z-20 rounded-[16px] p-10 flex flex-col items-center gap-[32px]">
        <div className="flex flex-col items-center gap-[32px] w-[614px]">
          <div className="w-full flex flex-col  items-start gap-[4px] ">
            <h1 className="font-erode  font-semibold text-[#1E1E1E]">
              {
                  count2 == 1 && <div className="text-[32px]">Basic Info</div> || 
            count2==2 &&  <div className="text-[24px]">Rate your experience on following parameters</div> ||
            count2 ==3 && <div className="text-[24px]">Share your thoughts</div>
              }
            </h1>
            <div className="w-full  flex justify-end font-normal font-inter-tight  items-end">
              Step {count2}/3
            </div>
          
          {
  step.map((item, index) =>
    item.id === count2 ? (
      <Progress key={index} className="h-2" value={item.count} />
    ) : null
  )
}

           
          </div>

       <div className="w-full flex flex-col items-start gap-[48px]">
           {
            count2 == 0 && <Contribute/> ||
            count2 == 1 && <Basic/> || 
            count2==2 && <Rate/> ||
            count2 ==3 && <Thought />
           }
            <div className="w-full flex justify-between items-center">
              <button onClick={()=>{
                setdialog(false)
              }} className="flex gap-[8px] rounded-[8px] py-2 px-4  border border-[#E3E3E2] font-semibold font-inter-tight text-[#EF4444]">Cancel</button>
             <div className="flex items-center gap-4">
             {
              (count2 >1 && count2<=3 ) &&
              <button onClick={()=>{
                setcount2(count2-1)
              }} className="rounded-[8px] border border-[#E3E3E2] py-3 px-4 flex gap-2 items-center  font-inter-tight">Back</button>
             
             }
             {
               (count2 >=1 && count2 <3) &&
               <button onClick={()=>{
                setcount2(count2+1)    
              }}  className="flex gap-[8px] rounded-[8px] py-3 px-4 bg-[#2C2C2C] border border-[#2C2C2C] font-semibold font-inter-tight text-[#FFFFFF]">Next</button>
              ||
              count2==3 &&
               <button onClick={()=>{
                setcount2(1)
                setcount(true)  
              }}  className="flex gap-[8px] rounded-[8px] py-3 px-4 bg-[#2C2C2C] border border-[#2C2C2C] font-semibold font-inter-tight text-[#FFFFFF]">Submit</button>
             
          }
            </div>

             </div>
          </div> 
        </div>
      </div> }
    </div>
  );
};

export default Homecard;
