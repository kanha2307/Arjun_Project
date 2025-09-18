import React from "react";

const Basic = ({item}) => {
     let data = [
        {id:1,
         title:"Your Company Name",
        },
        {id:2,
         title:"Your Location",
        },
        {id:3,
         title:"Departure Name",
        },
        {id:4,
         title:"Team Name",
        },
        {id:5,
         title:"Job Role",
        },
        {id:6,
         title:"Job Tenure",
        },
        {id:7,
         title:"Last Worked with the team",
        },
        {id:8,
         title:"Manager Name (Optional)",
        },
    ]
  return (
   <div className="w-full grid grid-col gap-4">
              <div className="flex  items-center gap-[16px] ">
                <div className="grid  w-full grid-cols-2  items-center gap-2">
                    {

                    data.map((item)=>(

                  <div className="flex flex-col gap-1">
                    <h1 className="font-medium font-inter-tight ">
                      {item.title}
                    </h1>
                    <input type="text" placeholder="value" className="rounded-[8px] border py-[12px] px-[16px] bg-[#FFFFFF] border-[#D9D9D9] text-[#8F918D] font-normal " />
                  </div>
                    ))
                    }
                </div>
              </div>
            </div>
  );
};

export default Basic;
