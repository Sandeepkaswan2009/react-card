import React from 'react'

function Btncomp({content, color}) {
  return (
    <>
        <button className={`px-3 py-2 m-2 rounded-md text-white ${color} cursor-pointer`}>{content}</button>
    </>
  )
}

export default Btncomp