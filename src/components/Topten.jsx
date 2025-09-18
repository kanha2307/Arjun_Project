import React from 'react'
import { DataTable } from './DataTable'
import { useAppContext } from '../context/Usercontext'
import Card from './Card'
import Card2 from './Card2'

const Topten = () => {
    const invoices = [
  {
   id:1,
   company:"Google",
   location:"Pune",
   dept:"IT",
   job:"UI/UX Designer",
   email:"kew@gmail.com",
   review:"lorem23",
   status:"Remove",
  },
  {
   id:2,
   company:"Microsoft",
   location:"Pune",
   dept:"IT",
   job:"Backend Devloper",
   email:"Rahul@gmail.com",
   review:"lorem24",
   status:"Remove",
  },
  {
   id:3,
   company:"Apple",
   location:"Indore",
   dept:"IT",
   job:"Frontend developer",
   email:"soni@gmail.com",
   review:"lorem65",
   status:"Remove",
  },
  {
   id:4,
   company:"Netflix",
   location:"Hydrabad",
   dept:"IT",
   job:"Full stack developer",
   email:"dev@gmail.com",
   review:"lorem34",
   status:"Remove",
  },
  {
   id:5,
   company:"Disney",
   location:"Pune",
   dept:"IT",
   job:"Devops Developer",
   email:"all@gmail.com",
   review:"lorem",
   status:"Remove",
  },
  
]


  return (
     <div className={`w-full h-screen flex flex-col py-[48px] px-4 rounded-tl-2xl rounded-tr-2xl gap-8  `}>
           
           
            <><div className="font-bold text-[36px] text-[#000000] relative">Top 10 Reviews </div><DataTable invoices={invoices} /></>
              
            
             </div>
  )
}

export default Topten