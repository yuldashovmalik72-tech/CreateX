import React from 'react'

export default function Title({title , yozuv}) {
  return (
    <div>
        <p className='font-bold text-sm sm:text-base lg:text-lg uppercase text-[#1E212C] mb-3'>{title}</p>
        <p className='font-black text-[#1E212C] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2'>{yozuv}</p>
    </div>
  )
}