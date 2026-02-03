import React from 'react'

export default function Button({ matn, manzil }) {
  return (
    <button className="hover:cursor-pointer border-2 border-orange-500 hover:bg-none hover:text-orange-500 transition-transform duration-700  text-white font-normal sm:font-medium md:font-medium lg:font-bold flex justify-center items-center px-4 sm:px-5 md:px-6 lg:px-7 xl:px-9 py-2 sm:py-2 md:py-2.5 lg:py-3 rounded-md bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-xs sm:text-sm md:text-xs lg:text-lg">
      <a href={manzil}>{matn}</a>
    </button>
  )
}