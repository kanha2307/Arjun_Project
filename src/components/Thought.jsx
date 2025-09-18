import React, { useState } from "react";

const Thought = () => {
  const [check, setcheck] = useState(false);
  
  const [selected, setselected] = useState({
    toxicity: "",
    experience:"",
    email:""
  });
  console.log(selected);
  
  let data = [
    {
      id: 1,
      label:"toxicity",
      title: "Did you experience any toxicity with your manager?",
      res: ["Yes", "No"],
    },
    {
      id: 2,
      label:"experience",
      title: "Did you experience any toxicity with your team? ",
      res: ["Yes", "No"],
    },
    {
      id: 3,
      label:"email",
      title: "Email ID (If you want to receive updates on your review) :?",
      res: ["Yes", "No"],
    },
  ];


  const handelSelect = (label,value)=>{
   setselected((prev)=>({...prev,[label]:value}))
  }

  const color = {
    "Yes":"",
    "No":"#EFF6FF"
  }
  const bcolor={
    "Yes":"#B753A4",
    "No":"#2563EB"
  }
  const textcolor={
    "Yes":"#B753A4",
    "No":"#2563EB"
  }

  return (
    <div className="flex flex-col gap-4 items-start font-inter-tight font-medium w-full">
      <div className="flex  h-[300px] overflow-y-auto flex-col gap-4 items-start w-full">
        {data.map((item, index) => (
          <>
            <div className="w-full flex flex-col gap-2">
              {item.title}

              <div className="flex gap-4 items-center font-normal ">
                {item.res.map((items, index) => (
                  <button
                  style={{
                    backgroundColor: selected[item.label] == items && color[items],
                    borderColor: selected[item.label] == items && bcolor[items],
                    color:selected[item.label] == items && textcolor[items]
                  }}

                    onClick={() => {
                      handelSelect(item.label,items)
                      setcheck(true);
                     
                    }}
                    className={`rounded-[8px] border border-[#E3E3E2]
                    
                    flex gap-2 py-2 px-4`}
                  >
                    {items}
                  </button>
                ))}
              </div>
            </div>
          </>
        ))}
        <div className="w-full flex flex-col gap-4 items-start">
          <div className="w-full flex flex-col gap-2 ">
            <div className="font-medium text-[#0D0D0D]">Review</div>
            <input
              type="text"
              placeholder="Value"
              className="py-3 px-4 h-[118px] rounded-[8px] border w-full font-normal text-[#0D0D0D]"
            ></input>
          </div>
          <div className="w-full flex flex-col gap-2">
            <div className="font-medium text-[#0D0D0D]">
              Linkedin Profile Link (Optional)
            </div>
            <input
              type="text"
              placeholder="Value"
              className="py-3 px-4  rounded-[8px] border w-full font-normal text-[#0D0D0D]"
            ></input>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thought;
