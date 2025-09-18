import { FilePenLine, Pencil } from 'lucide-react'
import React, { useState } from 'react'

const Setting = () => {
    const [email, setemail] = useState("John123@gmail.com")
    const [password, setpassword] = useState("tonystark")
    const [isEmail, setisEmail] = useState(false)
    const [ispass, setispass] = useState(false)
  return (
    <div className='w-full flex items-start gap-[32px]'>
        <div className="w-full  flex flex-col gap-4 items-start">
            <div className=" flex flex-col gap-4 items-start  "><h1 className="font-medium text-[#000000] font-inter-tight text-[20px]">Email and Password</h1></div>
            <div className=" w-full flex flex-col gap-4">
                <div className="w-1/3 flex items-center justify-between ">
                    <div className=" flex flex-col items-start">
                        <h1 className="font-normal font-inter-tight text-[14px] text-[#737571] ">Email</h1>
                      {  isEmail ?  <input value={email} onChange={(e)=>setemail(e.target.value )}  type="text" autoFocus className=' outline-none font-normal font-inter-tight text-[#0D0D0D]' /> : <div className="font-normal font-inter-tight text-[#0D0D0D]">{email}</div>}
                    </div>
                        {
                            isEmail ? <Pencil onClick={()=>setisEmail(false)} /> :  <FilePenLine onClick={()=>setisEmail(true)} />
                        } 
                </div>
                <div className="w-1/3 flex items-center justify-between ">
                    <div className=" flex flex-col items-start">
                        <h1 className="font-normal font-inter-tight text-[14px] text-[#737571] ">Password</h1>
                     {   ispass ?  <input value={password} onChange={(e)=>setpassword(e.target.value )}  type="password" autoFocus className=' outline-none font-normal font-inter-tight text-[#0D0D0D]' /> : <div className="font-normal font-inter-tight text-[#0D0D0D]">{password}</div>}
                    </div>
                        { ispass ? <Pencil onClick={()=>setispass(false)} /> :  <FilePenLine onClick={()=>setispass(true)} />}
                </div>
            </div>
        </div>
      
    </div>
  )

}

export default Setting