import React from 'react'

const Blogsreview = () => {
    invoices = [
        {
            id:1,
            
        }
    ]
  return (
      <div className='w-full h-screen flex flex-col py-[48px] px-4 rounded-tl-2xl rounded-tr-2xl gap-8'>
            <div className="font-bold text-[36px] text-[#000000]">All Reviews</div>
            <DataTable invoices={invoices}/>
        </div>
  )
}

export default Blogsreview