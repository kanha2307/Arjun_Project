import React from "react";
import img from "../assets/logos/CompanyLogo.png";
import "../App";
import img2 from "../assets/images/COM.png";
import { MoveRight } from "lucide-react";
import Nav from "../components/Nav";
import review from "../assets/icons/Reviews.png";
import Engage from "../assets/icons/Engage.png";
import view from "../assets/icons/Views.png";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

const Home = () => {
 const navigate = useNavigate()
  let data = [
    {
      id: 1,
      image: review,
      num: "500+",
      disc: "Reviews Submitted",
      color: "bg-greenn",
    },
    {
      id: 2,
      image: view,
      num: "1000+",
      disc: "User Registered",
      color: "bg-orangee",
    },
    {
      id: 3,
      image: Engage,
      num: "5000+",
      disc: "People Engaged",
      color: "bg-bluee ",
    },
  ];
  let data1=[
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
    {
      id:1,
      title:'UX DESIGNER',
      duration:'1m ago',
      disc:'“Lorem ipsum dolor sit amet consectetur. Hac aliquet at netus ac nulla vitae ullamcorper. Egestas at elit elit at pellentesque. Ullamcorper in eget dignissim senectus cursus dui. At vitae nibh feugiat lacus ut eleifend fames”.',
      like:'12',
      comment:'8'
    },
  ]
  return (
    <div className="w-full h-screen pb-20 flex flex-col gap-10 gradient-background ">
      <Nav />
      <div className=" py-16 px-16 flex flex-col gap-16">
        <div className="flex flex-col items-center">
          <div className="font-semibold font-erode text-7xl">
            Empowering people to choose the
          </div>
          <div className="font-semibold font-erode text-7xl text-[#B754A4] ml">
            Right team for their career
          </div>
        </div>
        <div className="flex gap-10  justify-between font-inter-tight ">
          <div className="w-1/2 rounded-[24px] border-2 p-6 flex flex-col gap-4 bg-pink bord">
            <div className="flex flex-col items-start justify-between gap-12 ">
              <div>
                <div className="text-[40px]">How was your team?</div>
                <div className="text-[20px]">
                  <h1>Share a review in 90 seconds.</h1>
                  <h1>It's anonymous. It's Impactful.</h1>
                  <h1>Help others to choose the right team.</h1>
                </div>
              </div>
              <div>
                {" "}
                <button onClick={()=>{
                  navigate("/homepage")
                }} className="flex justify-between items-center  rounded-[9999px] pt-2 pr-2 pl-[20px] pb-2 bg-[#D762C1] border-[#FF33993D] gap-3">
                  <h1 className="font-semibold text-[20px]  text-white">
                    Contribute
                  </h1>
                  <button className="bg-white rounded-[999px] p-[10px] gap-[10px] ">
                    {" "}
                    <MoveRight className="text-[#D762C1]" />
                  </button>
                </button>
              </div>
            </div>
          </div>
          <div className="w-1/2 rounded-[24px] border-2 p-6 flex flex-col gap-4 bg-pink bord">
            <div className="rounded-[20px] justify-between">
              <div className="flex flex-col items-start justify-between gap-12 ">
                <div>
                  <div className="text-[40px]">How was your team?</div>
                  <div className="text-[20px]">
                    <h1>Share a review in 90 seconds.</h1>
                    <h1>It's anonymous. It's Impactful.</h1>
                    <h1>Help others to choose the right team.</h1>
                  </div>
                </div>
                <div>
                  {" "}
                  <button onClick={()=>{
                    navigate("/reviews")
                  }} className="flex justify-between items-center  rounded-[9999px] pt-2 pr-2 pl-[20px] pb-2 bg-[#D762C1] border-[#FF33993D] gap-3">
                    <h1 className="font-semibold text-[20px]  text-white">
                      See Reviews
                    </h1>
                    <button className="bg-white rounded-[999px] p-[10px] gap-[10px] ">
                      {" "}
                      <MoveRight className="text-[#D762C1]" />
                    </button>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center justify-between">
          <h1>Unfiltered Reviews by Former Insiders of</h1>
          <div className="">
            <marquee className="" behavior="scroll" direction="left">
              <img src={img2} alt="" />
            </marquee>
          </div>
        </div>

        <div className="flex justify-center items-center gap-4">
          {data.map((item, index) => (
            <div
              className={`rounded-[24px] py-[20px] px-[24px] ${item.color}  flex gap-4  items-center`}
            >
              <img src={item.image} alt="" className="size-[48px]" />

              <div className="flex flex-col">
                <h1 className="font-semibold text-[24px]">{item.num}</h1>
                <h1 className="font-normal text-[16px">{item.disc}</h1>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className=" pt-[80px] pb-[80px] gap-[40px] flex flex-col items-center ">
        <div className="flex flex-col pr-[64px] pl-[64px] items-center">
          <h1 className="font-semibold text-[48px] ">
            Check out our top <span className="text-[#D762C1]">10 reviews</span>
          </h1>
        </div>

        {
          data1.map((item,index)=>(
            <Card item={item} />
          )
          )
        }
      </div>

      <div className=" py-10 px-16 gap-[10px] bg-black">
        <div className="flex justify-between">
          <img className="w-[148px]k h-[34px]" src={img} alt="" />
          <div className="flex  gap-10 ">
            <div className="flex flex-col gap-4 text-white">
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
            </div>
            <div className="flex gap-4 flex-col text-white">
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
            </div>
            <div className="flex gap-4 flex-col text-white">
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
              <h1>link</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
