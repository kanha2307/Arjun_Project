import React, { useState } from 'react'
import Nav2 from '../components/Nav2'
import { ChevronDown, CrossIcon, Search, X } from 'lucide-react'
import BlogCard from '../components/BlogCard'
import img from '../assets/images/blog.png'
import { ExampleCombobox } from "../components/ui/combobox";
import { useAppContext } from '../context/Usercontext'
const Blogs = () => {
    const [item, setItem] = useState("sdhcej")
    let {category} = useAppContext()
    let {catname} = useAppContext()
    console.log("category",category);
    console.log("catname",catname);
    
    
    let framework = [
        
        {
            value:"interviews",
            label:"Interviews"
        },
        {
            value:"offers",
            label:"Offers"
        },
        {
            value:"manager",
            label:"Managers"
        },
        {
            value:"work culture",
            label:"Work culture"
        },
        {
            value:"appraisals",
            label:"Appraisals"
        },
        {
            value:"exits",
            label:"Exits"
        },
        {
            value:"hr",
            label:"Hr"
        },
        {
            value:"mental health",
            label:"Mental health"
        },
        {
            value:"leadership",
            label:"Leadership"
        }
    ]
    let data = [
        {id:1,
         icon:img,
         tag:"Interview",
         title:"Knowing when to leave is underrated.",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
        {id:2,
         icon:img,
         tag:"Offers",
         title:"One of the most underrated mental health hacks that I have learnt over the years",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
        {id:3,
         icon:img,
         tag:"Work Culture",
         title:"In my first job, many people in my office were all about brands.",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
        {id:4,
         icon:img,
         tag:"Exits",
         title:"Set your boundaries.",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
        {id:5,
         icon:img,
         tag:"interviews",
         title:"Cut Your Losses.",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
        {id:6,
         icon:img,
         tag:"Mental Health",
         title:"Losing a job is very scary.",
         label : "Workplaces thrive when employees feel safe to speak up without fear of ridicule or punishment. Psychological safety builds trust, encourages innovation, and strengthens team cohesion. Le"
        },
    ]
  return (
    <div className='w-full h-screen'>
        <Nav2/>
        <div className="flex flex-col items-center pt-10 px-[64px] pb-20 gap-16  w-full">
            <div className="flex px-16 gap-8 items-center text-center "><h1 className='text-[48px] font-semibold font-erode  text-black'>Blogs on work culture</h1></div>
            <div className="flex flex-col gap-[32px] items-center  ">
                <div className="flex justify-between items-center w-full">
                    <div className="flex gap-[24px] items-center">
                        <div className="rounded-lg border border-[#E3E3E2] py-3 px-6 flex gap-[16px] text-[#8F918D] font-normal font-erode">
                            <Search />
                            <input type="text" placeholder='Search any blog...' className='outline-none' />
                        </div>
                        {/* <div className="rounded-lg border border-[#E3E3E2] py-3 px-6 flex gap-[16px]  font-normal font-erode">
                           <h1>Category</h1>
                               <ChevronDown />
                        </div> */}
                        <ExampleCombobox item={item} frameworks={framework}/>
                       
                        
                       {
                         <div className="rounded-lg py-2 px-4 flex gap-1 bg-[#FBEFF9] items-center">
                            <h1 className="font-inter-tight font-normal text-black text-[14px]">{catname}</h1>
                              <X />
                        </div> 
                       }
                    
                    </div>
                    <button className="rounded-lg border border-[] py-3 px-4 flex gap-2 bg-[#2C2C2C] border-[#2C2C2C] text-white">Apply</button>
                </div>
                <div className="grid grid-cols-3 justify-between gap-4 ">
                    {
                        data.filter(t=>t.tag.includes(catname)).map((item,index)=>(
                            <BlogCard item={item}/>
                        ))
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Blogs