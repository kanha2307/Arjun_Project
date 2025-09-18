import React from 'react'
import Card2 from './Card2';

const Publish = () => {
      let data = [
    {
      id: 1,
      country: "Amazon",
      status:"Published",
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
      status:"Published",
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
      status:"Published",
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
  return (
    <div>
         {
            data.map((item)=>(
                <Card2 item={item}/>
            ))
        }
    </div>
  )
}

export default Publish