import React from 'react'

export default function Buttonbtn({ matn, manzil }) {
  return (
    <button className="hover:cursor-pointer hover:text-white hover:bg-orange-600 text-[#F75E05] font-medium sm:font-semibold md:font-bold flex justify-center items-center px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 rounded-md bg-none border-2 border-[#F75E05] text-xs sm:text-sm md:text-xs lg:text-lg h-9 sm:h-10 md:h-11 lg:h-12 transition-colors duration-300">
      <a href={manzil} className="w-full text-center">{matn}</a>
    </button>
  )
}