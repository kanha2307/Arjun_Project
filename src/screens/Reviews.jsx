import React, { useState } from "react";
import Nav2 from "../components/Nav2";
import Apply from "../components/Apply";
import Card2 from "../components/Card2";

const Reviews = () => {
  
  let data = [
    {
      id: 1,
      country: "Amazon",
      location:"Bengluru",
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
            location:"Bengluru",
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
            location:"Bengluru",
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
      dp: "lorem ipsum",
            location:"Bengluru",
      tn: "lorem ipsum",
      jr: "UX Designer",
      jt: "5 months",
      mn: "Lorem ipsum",
      last: "2 months",
      like: 2,
      comment: 4,
    },
  ];
  return (
    <div className="h-screen w-full">
      <Nav2 />
      <div className="  flex w-full justify-center items-center gap-10 pt-[40px] pb-[80px] px-[64px]">
        <div className=" w-fit flex flex-col items-center gap-[24px]">
          <Apply />
          <div className=" w-full flex flex-col gap-[8px] items-start ">
            <h1 className="font-normal text-[16px] font-inter-tight text-[#737571]">
              Showing 1k results for “IBM”
            </h1>
            <div className="flex  w-[1200px] flex-col gap-6">
              {data.map((item, index) => (
                <Card2 item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
