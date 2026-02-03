import React from 'react'
import { BsPerson } from 'react-icons/bs'

export default function IconButton({ yozuv, manzil }) {
  return (
    <button className='hover:cursor-pointer hover:text-white hover:bg-orange-600 hover:border-orange-500 border-gray-100 border-2 text-[#424551] font-bold flex justify-center items-center lg:px-9 md:px-7 sm:px-6 px-5 lg:py-3 md:py-2.5 sm:py-2 py-2 rounded-md lg:text-lg md:text-xs text-xs sm:text-sm h-auto lg:gap-3 md:gap-2 gap-1'>
      <BsPerson className='lg:text-2xl md:text-2xl sm:text-xl text-lg' />
      <a href={manzil}>{yozuv}</a>
    </button>
  )
}