import React from 'react'
import { DataTable } from './DataTable'
import { useAppContext } from '../context/Usercontext';
import Card2 from './Card2';

const invoices = [
  {
   id:1,
   company:"Google",
   location:"Pune",
   dept:"IT",
   job:"UI/UX Designer",
   email:"kew@gmail.com",
   review:"lorem23",
   status:"Approved",
  },
  {
   id:2,
   company:"Microsoft",
   location:"Pune",
   dept:"IT",
   job:"Backend Devloper",
   email:"Rahul@gmail.com",
   review:"lorem24",
   status:"Rejected",
  },
  {
   id:3,
   company:"Apple",
   location:"Indore",
   dept:"IT",
   job:"Frontend developer",
   email:"soni@gmail.com",
   review:"lorem65",
   status:"Rejected",
  },
  {
   id:4,
   company:"Netflix",
   location:"Hydrabad",
   dept:"IT",
   job:"Full stack developer",
   email:"dev@gmail.com",
   review:"lorem34",
   status:"Approved",
  },
  {
   id:5,
   company:"Disney",
   location:"Pune",
   dept:"IT",
   job:"Devops Developer",
   email:"all@gmail.com",
   review:"lorem",
   status:"Rejected",
  },
  
]
let item = [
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
      view:false
      
    },
 
  ];
  const Allreview = () => {
  const {get} = useAppContext()
  console.log(get);
  return (
   <div className='w-full h-screen flex flex-col py-[48px] px-4 rounded-tl-2xl rounded-tr-2xl gap-8'>
         {
                !get &&
        <><div className="font-bold text-[36px] text-[#000000]">All Reviews</div>
        <DataTable invoices={invoices}/> </> }
          <div className="  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2   backdrop-blur-md  "> {get && <Card2
           item={item} />}</div>
    

    </div>
  )
}

export default Allreview