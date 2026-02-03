import React from 'react'
import { IoDocumentTextOutline } from 'react-icons/io5'

export default function Minitext() {
  return (
    <div>
      <div className='flex gap-2 items-center flex-wrap'>
        <IoDocumentTextOutline className='text-sm sm:text-base' />
        <p className='text-[#424551] text-sm sm:text-base'>Article</p>
        <p className='text-[#424551] hidden sm:block'>|</p>
        <p className='text-[#FF3F3A] font-bold text-sm sm:text-base'>HR & Recruiting</p>
      </div>
      <p className='text-[#1E212C] font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-4 leading-tight'>HR statistics: job search, interviews, hiring and recruiting</p>
    </div>
  )
}
