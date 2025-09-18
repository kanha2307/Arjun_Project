import React, { useState } from "react";
import img from "../assets/images/pfp5.png";
import {
  BellElectric,
  Building2,
  Heart,
  MapPin,
  MessageSquare,
  MoveDiagonal,
  MoveDiagonal2,
  MoveRight,
  Timer,
  TimerIcon,
  User,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { useAppContext } from "../context/Usercontext";
const Card2 = () => {
  const {setget} = useAppContext()
  const [isInput, setisInput] = useState(true)
    let data = [
    {
      id: 1,
      country: "Amazon",
      status:"Published",
      location: "Bengluru",
      dp: "lorem ipsum",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 12,
      comment:[
         {id:1,icon:img,user:"Frontend Developer",msg:"“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in",duration:"1m ago"},
         {id:2,icon:img,user:"Backend Developer",msg:"“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in",duration:"3m ago"},
         {id:3,icon:img,user:"Devops Engineer",msg:"“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in",duration:"4m ago"}

      ],
    },
 
  ];

  const [istrue, setistrue] = useState(true)
  
  return (
    <div className="w-full ">
     {
      data.map((item,index)=>(
         <div className="w-full  flex   flex-col gap-[24px] border p-[32px] bg-[#FFFFFF] border-[#E3E3E2] rounded-[24px]">
         {!item.view && <X onClick={()=>{
          setget(false)
         }} className="absolute top-3 right-3 text-[#2C2C2C]"/>}
        <div className="flex w-full justify-between items-center">
          <div className="flex gap-4 items-center">
            <img src={img} className="rounded-full w-[48px] h-[48px]" alt="" />
            <h1 className="font-medium text-[20px]">UX Designer</h1>
          </div>
          <div className="flex gap-4">
            {
              item.status == "Published" &&
            <h1 className="font-medium text-[16px] text-[#737571]">1m ago</h1> || 
              item.status == "Pending" &&
            <div className="flex gap-4 items-center">
              <div className="bg-[#FFEDD5] py-1 px-2 flex gap-1 font-normal text-[#EA580C] text-[12px] rounded-md">Pending</div>
                 <MoveRight />
              <div className="rounded-md py-1 px-2 flex gap-1 items-center bg-[#F2F2F2] text-[#737571]">
                <h1>Approved</h1>
                  <Timer />
              </div>
            </div> || 
              item.status == "Rejected" &&
           <div className="flex gap-4 items-center">
              <div className="bg-[#E3E3E2] py-1 px-2 flex gap-1 font-normal text-[##737571] text-[12px] rounded-md">Rejected</div>
              </div>

            }
          </div>
        </div>
        <div className="w-full flex  flex-col gap-6 items-start">
         {
          istrue &&
          <div className="w-full flex flex-col gap-4 items-center">
            <div className=" grid grid-cols-4 items-center w-full">
              <div className="flex flex-col items-start gap-[4px] ">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <Building2 />
                  <h1 className="">Company</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.country}
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <MapPin />
                  <h1 className="">Location</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.location}
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <BellElectric />
                  <h1 className="">Department</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                 {item?.dp}
                </div>
              </div>
              <div className="flex flex-col items-start  gap-[4px]">
                <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                  <UsersRound />
                  <h1 className="">Team Name</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.tn}
                </div>
              </div>
            </div>
            <div className=" grid grid-cols-4 items-center w-full">
              <div className="flex flex-col items-start gap-[4px] ">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <User />
                  <h1 className="">Job Role</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                 {item?.jr}
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <Timer />
                  <h1 className="">Job Venture</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.jt}
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <UserRound />
                  <h1 className="">Manager Name</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.mn}
                </div>
              </div>
              <div className="flex flex-col items-start  gap-[4px]">
                <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                  <TimerIcon />
                  <h1 className="">Last worked with team</h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]">
                  {item?.last}
                </div>
              </div>
            </div>
          </div>}
          {
            istrue &&
            <div className="w-full flex flex-col gap-4 items-center">
            <div className="  grid grid-cols-4 items-center w-full">
              <div className="flex flex-col items-start gap-[4px] ">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <h1 className="">Quality of work</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Good
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <h1 className="">Work life balance</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Average
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <h1 className="">Growth and learning</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Bad
                </div>
              </div>
              <div className="flex flex-col items-start  gap-[4px]">
                <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                  <h1 className="">Appraisal rating</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Bad
                </div>
              </div>
            </div>
            <div className=" grid grid-cols-4 items-center w-full">
              <div className="flex flex-col items-start gap-[4px] ">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <User />
                  <h1 className="">Job Role</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Amazon
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <Timer />
                  <h1 className="">Job Venture</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Amazon
                </div>
              </div>
              <div className="flex flex-col items-start gap-[4px]">
                <div className="flex gap-[6px] items-center  text-[#737571] text-[14px] font-inter-tight font-normal">
                  <UserRound />
                  <h1 className="">Manager Name</h1>
                </div>
                <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                  Amazon
                </div>
              </div>
              <div className="flex flex-col items-start  gap-[4px]">
                <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                  <h1 className=""></h1>
                </div>
                <div className="font-semibold text-[16px] text-[#0D0D0D]"></div>
              </div>
            </div>
          </div>}

         { 
          istrue &&
          <div className={`flex items-start gap-4`}>
            <div className="flex flex-col items-start  gap-[4px]">
              <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                <h1 className="">Toxicity with Manager</h1>
              </div>
              <div className="font-normal text-[14px] text-[#DC2626] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#FEF2F2]">
                Yes
              </div>
            </div>
            <div className="flex flex-col items-start  gap-[4px]">
              <div className="flex gap-[6px] items-center text-[#737571] text-[14px] font-inter-tight font-normal">
                <h1 className="">Toxicity with team</h1>
              </div>
              <div className="font-normal text-[14px] text-[#16A34A] py-[2px] px-[12px] flex items-center gap-[4px] bg-[#F0FDF4]">
                No
              </div>
            </div>
          </div>}
          { 
         
            <div
            className={`"flex flex-col items-center gap-[10px] font-normal text-[16px] font-inter-tight text-[#0D0D0D] w-[698px]"`}
          >
            “Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac
            nulla vitae ullamcorper. Egestas at elit elit at pellentesque.
            Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh
            feugiat lacus ut eleifend fames”.
          </div>}
        { item.view &&  <div className="w-full flex items-center justify-between">
            {
              item.status == "Published" &&
          istrue &&
         <div className="flex items-center gap-[32px] ">
              <div className="flex items-center gap-2">
                <Heart className="text-[#8F918D]" />
                <div className="flex items-center gap-[6px] font-normal text-[16px] font-inter-tight text-[#0D0D0D]">
                  <h1 className="">{item?.like}</h1>
                  <h1 className="">Likes</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare onClick={()=>{
                    setisInput(false)
                  }} className="text-[#8F918D]" />
                <div className="flex items-center gap-[6px] font-normal text-[16px] font-inter-tight text-[#0D0D0D]">
                  <h1 className="">{item?.comment?.length}</h1>
                  <h1 className="">Comment</h1>
                </div>
              </div>
            </div>
            }
         
            <div className="flex items-center gap-2 font-normal text-[16px] font-inter-tight text-[#0D0D0D]">
                {istrue ? <MoveDiagonal onClick={()=>setistrue(false)} />:<MoveDiagonal2 onClick={()=>setistrue(true)} />}
              <div className="">View Less Details</div>
            </div>
          </div>}   {
              item.status == "Published" && 
              item.view &&

              istrue &&
              <div className="flex flex-col  items-center gap-4 w-full ">
                <div className="flex gap-[16px]  items-start w-full">
                  <div className="flex gap-1 items-center ">
                    <img src={img} className="h-[24px] w-[24px] rounded-full" alt="" />
                    <h1 className="font-inter-tight font-medium text-[#000000]">You</h1>
                  </div>

                {
                isInput ? <div onClick={()=>{
                  setisInput(false)
                }} className="rounded-full py-2 px-4 flex gap-2 outline-none border border-[#E3E3E2] w-full text-[#737571] text-[14px] font-inter-tight font-normal ">Add Comment</div> : <div className="flex flex-col  gap-2 w-full">
                  <textarea placeholder="Add Comment" className="rounded-xl border border-[#E3E3E2] py-2 px-4 flex gap-4 w-full h-[80px] outline-none  "></textarea>
                  <div  className="flex gap-2 justify-end ">
                    <button onClick={()=>{
                    setisInput(true)
                  }} className="flex gap-2 items-center border border-[#E3E3E2] text-[#EF4444] font-normal font-inter-tight bg-white rounded-[4px] py-1 px-4">Cancel</button>
                    <button  className="flex gap-2 items-center border border-[#E3E3E2] text-white font-normal font-inter-tight bg-black rounded-[4px] py-1 px-4">Post</button>
                    
                  </div>
                </div>
                }
               </div>
            { item.comment.map((item,index)=>(
              <div className="flex flex-col rounded-2xl p-4 gap-4 w-full bg-[#F7F8F7]">
              
              <div className="flex gap-2 font-medium  w-full   font-inter-tight">
                <img src={item.icon}  className='h-[24px] w-[24px] rounded-full text-black'  alt="" />
                <h1>{item.user}</h1>
              </div>
              <h1 className="font-inter-tight font-normal  text-[#737571]  text-nowrap ">1m ago</h1>
            
              <div className="flex gap-[10px] items-center ">{item.msg}</div>
            </div>
            )) }
                
              </div>
            }
        </div>
      </div>
      ))
     }
    </div>
  );
};

export default Card2;
