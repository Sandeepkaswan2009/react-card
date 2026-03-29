import React, { useState } from 'react'

function Cards({data}) {
    
    const [val, setVal] = useState(data);
    const handleClick = (index) => {
        const updated = [...val];
        updated[index].isfrind = !updated[index].isfrind;
        setVal(updated);
     }

  return (
    <div className='flex flex-wrap'>
        {
            data.map((item, index) => 
        <div key={index} className='w-85 h-80 rounded-md m-5 p-3 bg-gray-400'>
                <div className='w-full h-[58%] rounded-md overflow-hidden'>
                    <img className='w-full h-full object-cover' src={item.image} />
                </div>

                <h1 className='mt-5 pl-2 font-semibold text-white'>{item.name}</h1>
                <h2 className='mb-2 pl-2 text-sm text-white'>{item.profession}</h2>
                <button onClick={()=> handleClick(index) } className={`px-4 py-2 mt-1 ${item.isfrind === false ? "bg-green-500" : "bg-red-500"} text-white text-sm font-medium rounded-md`}>
                    {item.isfrind === false ? "Add Friend" : "Remove Friend"}
                </button>
        </div>
        )}

    </div>
  )
}

export default Cards