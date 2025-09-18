import React, { useState } from "react";
import { Check, SquarePen } from "lucide-react";

const Profile = () => {
  const data = [
    { id: 1, label: "name", text: "Full Name" },
    { id: 2, label: "status", text: "Employment Status" },
    { id: 3, label: "title", text: "Job Title" },
    { id: 4, label: "location", text: "Location" },
    { id: 5, label: "company", text: "Company" },
    { id: 6, label: "industry", text: "Industry" },
  ];

  const [isEdit, setIsEdit] = useState(false);
  const [values, setValues] = useState({
    name: "John Doe",
    status: "Employed",
    title: "UX Designer",
    location: "Bangalore",
    company: "Google",
    industry: "Information Technology",
  });

  const handleEdit = (label, value) => {
    setValues((prev) => ({ ...prev, [label]: value }));
  };

  return (
    <div className="flex flex-col gap-4 bg-[#FFFFFF] p-4 rounded-xl shadow-sm">
      <div className="flex gap-4 items-center font-inter-tight font-medium text-[20px]">
        <h1>My Information</h1>
        {
            isEdit ? <Check onClick={()=>setIsEdit(!isEdit)}/>:
            <SquarePen
              className="cursor-pointer hover:text-blue-500"
              onClick={() => setIsEdit(!isEdit)}
            />
        }
      </div>

      <div className="grid grid-rows-6 gap-4">
        {data.map((item, index) => (
          <div key={item.id} className="flex flex-col items-start">
            <h1 className="font-inter-tight font-normal text-[14px] text-[#737571]">
              {item.text}
            </h1>

            {isEdit ? (
              <input
                value={values[item.label]}
                onChange={(e) => handleEdit(item.label, e.target.value)}
                type="text"
                autoFocus={index === 0} // focus first input only
                className="border-b border-gray-300 focus:outline-none font-inter-tight text-[#0D0D0D] text-[16px]"
              />
            ) : (
              <h1 className="font-inter-tight font-normal text-[16px] text-[#0D0D0D]">
                {values[item.label]}
              </h1>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
