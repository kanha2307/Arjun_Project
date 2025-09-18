import React from "react";
import Nav2 from "../components/Nav2";
import Sidebar from "../components/Sidebar";
import Card2 from "../components/Card2";
import { useAppContext } from "../context/Usercontext";
import Publish from "../components/Publish";
import Pending from "../components/Pending";
import Rejected from "../components/Rejected";
import Profile from "./Profile";
import Setting from "../components/Setting";

const Published = () => {
  let items = [
    {
      id: 1,
      country: "Amazon",
      status:"Pending",
      location: "Bengluru",
      dp: "lorem ipsum",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 12,
      comment: 8,
    },
    {
      id: 2,
      country: "IBM",
      status:"Published",
      location: "Bengluru",
      dp: "lorem ipsum",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 13,
      comment: 6,
    },
    {
      id: 3,
      country: "Microsoft",
      status:"Rejected",
      location: "Bengluru",
      dp: "lorem ipsum",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 16,
      comment: 2,
    },
    {
      id: 4,
      country: "Google",
      status:"Pending",
      dp: "lorem ipsum",
      location: "Bengluru",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 2,
      comment: 4,
    },
  ];
  const {review} = useAppContext()
  console.log("review",review);
  const {sidebar} = useAppContext()
  return (
    <div className="h-screen flex flex-col flex-1 overflow-hidden w-full">
      <Nav2 />
      <div className="w-full flex items-center gap-6 pt-10 px-[64px]">
        <div className="w-full flex  border-t border-r rounded-tl-3xl  border-l rounded-tr-3xl border-[#E3E3E2] overflow-hidden">
          <Sidebar />
          <div className="flex flex-col h-[700px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 w-full py-[32px] px-[48px] gap-[48px]">
            <div className="font-erode font-semibold text-[36px]">
              {sidebar=="Reviews" ? <div className="">{review} Review</div>:sidebar } 
            </div>
            <div>
              {
                sidebar == "Profile" && <Profile/>||
                (sidebar == "Reviews") && 
               

                 (review == "Published" && <Publish/> ||
                 review == "Pending" && <Pending/> ||
                 review == "Rejected" && <Rejected/>) ||
                 sidebar == "Setting" && <Setting/>
                 
               
              }                       
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Published;
