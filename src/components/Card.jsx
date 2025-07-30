import React from 'react'
import review from '../assets/images/Review_Image.png'
import { Heart } from 'lucide-react';
import { MessageSquare } from 'lucide-react';
import { Maximize2 } from 'lucide-react';

const Card = ({item}) => {

  return (
    <div className='w-[762px] flex flex-col rounded-[24px] border border-[#E3E3E2] p-[32px] gap-6' >
       <div className="flex  justify-between items-center">
          <div className="flex gap-4 items-center">
        <div className="flex gap-4 size-[48px] items-center">
            <img src={review} alt="" />
        </div>
        <div className="">{item.title}</div>
      </div>
        <div className="">{item.duration}</div>
       </div>



      <div className="">{item.disc}</div>
      <div className='flex justify-between'>
      <div className=" flex  gap-[32px] ">
        <div className="flex gap-[8px] ">
                 <Heart />
                 <h1>{item.like}</h1>
                 <h1>Likes</h1>
        </div>
        <div className="flex gap-[8px] ">
                    <MessageSquare />
                 <h1>{item.comment}</h1>
                 <h1>Comments</h1>
        </div>

       
      </div>
      <div className="flex gap-2">
            <Maximize2 />
        <h1>View More Details</h1>
      </div>
      </div>
    </div>
  )
}

export default Card
