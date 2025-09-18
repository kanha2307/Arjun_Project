import React, { useState } from "react";
import img from "../assets/images/Review_Image.png";
import {
  CircleUserRound,
  Columns2,
  icons,
  LogOut,
  Settings,
} from "lucide-react";
import { useAppContext } from "../context/Usercontext";
const Sidebar = () => {
  const [select, setselect] = useState(1);
  const [activeBar, setActiveBar] = useState(false);
  const [selectrev, setselectrev] = useState(1);
  const {setreview} = useAppContext()
  console.log("sel",selectrev);
   const {setsidebar} = useAppContext()
  let data = [
    {
      id: 1,
      label: "Profile",
      icon: <CircleUserRound />,
    },
    {
      id: 2,
      label: "Reviews",
      icon: <Columns2 />,
    },
    {
      id: 3,
      label: "Setting",
      icon: <Settings />,
    },
    {
      id: 4,
      label: "Sign",
      icon: <LogOut />,
    },
  ];
  const color = {
    Profile: "#171717",
    Review: "",
    Setting: "",
    "Sign Out": "",
  };

  let review = [
    {
      id: 1,
      label: "Published",
    },
    {
      id: 2,
      label: "Pending",
    },
    {
      id: 3,
      label: "Rejected",
    },
  ];
  return (
    <div className="w-[270px] flex flex-col items-center  py-[32px]   gap-10 border-r   border-[#E3E3E2] ">
      <div className="flex flex-col gap-4 items-center">
        <img src={img} alt="" className="h-[96px] w-[96px] rounded-[99px]" />
        <h1 className="font-semibold text-[24px] font-erode">John Doe</h1>
      </div>
      <div className="w-full border border-[#E3E3E2]"></div>
      <div className="flex flex-col gap-[24px] items-center py-[32px] ">
        {data.map((item, index) => (
          <div className={`flex   flex-col   w-full `}>
            <button
              onClick={() => {
                setsidebar(item.label)
                setselect(item.id);
                {
                  if (item.id != 2) {
                    setActiveBar(false);
                  } else {
                    setActiveBar(true);
                  }
                }
              }}
              className={`flex py-2 px-4 gap-2 rounded-md ${
                item.id == select && "bg-[#171717] text-white"
              } text-[#0D0D0D] font-inter-tight font-medium`}
            >
              {item.icon}
              <h1 className="">{item.label}</h1>
            </button>
            <div>
              {item.id == 2 &&
                activeBar &&
                review.map((item) => (
                  <button
                    onClick={() => {
                      setreview(item.label)
                      setselectrev(item.id);
                      console.log(item.id);
                      console.log(selectrev);
                    }}
                    className={` text-[#737571] flex ${
                      item.id == selectrev && "text-black"
                    } `}
                  >
                    {item.label}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
