import React, { useState } from "react";
import img from "../assets/logos/CompanyLogo.png";
import { CircleUserRound } from "lucide-react";
import { Plus } from "lucide-react";
import line from "../App";
import Apply from "../components/Apply";
import { Progress } from "../components/ui/progress";
import Homecard from "../components/Homecard";
import { useAppContext } from "../context/Usercontext";

const Homepage = () => {
  const {dialog,setdialog} = useAppContext()
  const [steps, setsteps] = useState(1)

  return (
    <div className="h-screen relative  w-full bg-[#FBEFF9] ">
      {
        dialog? <Homecard/>: <h1></h1>
      }
      {/* {
        <div className="bg-white h-8 w-7 ">
            
        </div>

    } */}
      <div className="flex  py-[24px] px-[64px] gap-[64px] ">
        <div className="flex 200 w-full  justify-between items-center">
          <img src={img} alt="" className="h-[34px] w-[148px]" />
          <div className="flex gap-[24px] font-normal font-erode text-[16px]">
            <h1>Home</h1>
            <h1>Community Guidelines</h1>
          </div>

          <div className="flex items-end">
            <CircleUserRound className="w-[148px]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10 items-center  mt-8 ">
        <div className="flex flex-col gap-6 items-center">
          <h1 className="font-erode font-semibold text-[48px] text-center">
            Share your thoughts by
            <br />
            contributing
          </h1>
          <button onClick={()=>{
            setdialog(true)
          }} className="h-[48px] bg-[#2C2C2C] rounded-[8px] border p-4 gap-2 flex  items-center">
            <Plus className="text-white" />
            <h1 className=" text-white font-inter-tight font-semibold text-[16px] text-center">
              Contribute Now
            </h1>
          </button>
        </div>

        <div className="flex gap-2 items-center ">
          <div className="w-[256px] h-[2px]  bg-gradient-to-r from-white to-[#D762C1]"></div>

          <div className="font-inter-tight text-[20px] font-semibold">or</div>
            
          <div className="w-[256px] h-[2px]  bg-black   bg-gradient-to-r from-[#D762C1] to-white"></div>
        </div>
        <Apply />
      </div>
    </div>
  );
};

export default Homepage;
