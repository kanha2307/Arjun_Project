import React from "react";
import img from "../assets/logos/CompanyLogo.png";
import { CircleUserRound } from "lucide-react";
import { Plus } from 'lucide-react';
import line from '../App';
import { ExampleCombobox } from "../components/ui/combobox";
const item = "Company"
const item2 = "Location"
const item3 = "Department"
const item4 = "Team"
const item5 = "Job Role"
const frameworks1 = [
  {
    value: "microsoft",
    label: "Microsoft",
  },
  {
    value: "goggle",
    label: "Goggle",
  },
  {
    value:"tesla",
    label:"Tesla"
  },
  {
    value: "space x",
    label: "Space X"
  },
  {
   value:"open ai",
   label:"Open AI"
  },
  {
    value:"deepseek",
    label:"Deepseek"
  },
    {
    value:"ibm",
    label:"IBM"
  },
    {
    value:"deloitte",
    label:"Deloitte"
  },
 
]
const frameworks2 = [
  {
    value: "banglore",
    label: "Banglore",
  },
   {
    value: "kolkata",
    label: "Kolkata",
  },
    {
    value: "pune",
    label: "Pune",
  },
    {
    value: "mumbai",
    label: "Mumbai",
  },
    {
    value: "delhi ncr",
    label: "Delhi NCR",
  },
    {
    value: "indore",
    label: "Indore",
  },
    {
    value: "bhopal",
    label: "Bhopal",
  },
    {
    value: "noida",
    label: "Noida",
  }
]
const frameworks3 = [
  {
    value: "ui/ux",
    label: "UI/UX Designer",
  },
  {
    value: "fsd",
    label: "Full Stack Developer",
  },
    {
    value: "devop",
    label: "Devops Engineer",
  },
    {
    value: "automation Tester",
    label: "Automation Tester",
  },
    {
    value: "front",
    label: "Front-End Developer",
  },
   {
    value: "sales",
    label: "Sales Management",
  },
    {
    value: "product Manager",
    label: "Product Manager",
  },
  {
    value: "author",
    label: "Auditor",
  }
 
]
const frameworks4 = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
 
]
const frameworks5 = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
 
]

const Homepage = () => {
  return (
   <div className="h-screen w-full bg-[#FBEFF9] ">
    <div className="flex  py-[24px] px-[64px] gap-[64px] ">
        <div className="flex 200 w-full  justify-between items-center">
            <img src={img} alt="" className="h-[34px] w-[148px]" />
        <div className="flex gap-[24px] font-normal font-erode text-[16px]">
            <h1>Home</h1>
            <h1>Community Guidelines</h1>
        </div >
    
          <div className="flex items-end">
            
        <CircleUserRound className="w-[148px]"/>
        </div>
   
        </div>
       
    </div>

    <div className="flex flex-col gap-10 items-center  mt-8 ">
        <div className="flex flex-col gap-6 items-center">
            <h1 className="font-erode font-semibold text-[48px] text-center">Share your thoughts by<br />contributing</h1>
            <button className="h-[48px] bg-[#2C2C2C] rounded-[8px] border p-4 gap-2 flex  items-center" >
                 <Plus className="text-white" />
                <h1 className=" text-white font-inter-tight font-semibold text-[16px] text-center">Contribute Now</h1>
                </button>
        </div>

        <div className="flex gap-2 items-center ">
           <div className="w-[256px] h-[2px]  bg-gradient-to-r from-white to-[#D762C1]"></div>

           <div className="font-inter-tight text-[20px] font-semibold">or</div>

           <div className="w-[256px] h-[2px]  bg-black   bg-gradient-to-r from-[#D762C1] to-white"></div>
        </div>
        <div className="flex gap-[16px]">
            {/* <h1 className="font-semibold font-erode text-[48px] text-center">Enter details to see the reviews.</h1> */}
            <div className="flex gap-4">
              <ExampleCombobox item={item} frameworks={frameworks1}/>
            <ExampleCombobox item={item2}  frameworks={frameworks2}/>
            <ExampleCombobox item={item3} frameworks={frameworks3}/>
            <ExampleCombobox item={item4}   frameworks={frameworks4}/>
            <ExampleCombobox item={item5} frameworks={frameworks5}/>
            <button className="rounder-"></button>
            </div>
        </div>
    </div>
   </div>
  );
};

export default Homepage;
