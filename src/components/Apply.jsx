import React from 'react'
import { ExampleCombobox } from "../components/ui/combobox";
import { useAppContext } from '../context/Usercontext';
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
const Apply = () => {
 
  return (
    <div>
      <div className="flex gap-[16px]">
            {/* <h1 className="font-semibold font-erode text-[48px] text-center">Enter details to see the reviews.</h1> */}
            <div className="flex gap-4 items-center">
              <ExampleCombobox item={item} frameworks={frameworks1}/>
            <ExampleCombobox item={item2}  frameworks={frameworks2}/>
            <ExampleCombobox item={item3} frameworks={frameworks3}/>
            <ExampleCombobox item={item4}   frameworks={frameworks4}/>
            <ExampleCombobox item={item5} frameworks={frameworks5}/>
            <button className="rounded-lg font-inter-tight font-semibold text-[16px] gap-[8px] py-[12px] px-[16px] bg-[#2C2C2C] text-white border border-[#2C2C2C]">Apply</button>
            </div>
        </div>
    </div>
  )
}

export default Apply
