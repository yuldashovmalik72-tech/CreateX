import React from 'react'

export default function Titlecenter({ title, yozuv }) {
  return (
    <div className='mb-5'>
      <p className='font-bold text-sm sm:text-base lg:text-lg text-center uppercase text-[#1E212C] mb-3'>{title}</p>
      <p className='font-black text-center text-[#1E212C] text-3xl sm:text-4xl md:text-5xl lg:text-6xl'>{yozuv}</p>
    </div>
  )
}