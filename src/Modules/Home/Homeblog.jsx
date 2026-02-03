import React, { useState } from 'react'
import Title from '../../Components/Title'
import Button from '../../Components/Button'
import { AiOutlineClockCircle } from 'react-icons/ai'
import { CiCalendar } from 'react-icons/ci'
import MiniButton from '../../Components/MiniButton'
import { blogdata } from '../../data/Blogdata'

export default function Homeblog() {
  return (
    <div className='flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-40'>
      <div className='w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 lg:mb-16 gap-6'>
        <Title title="Our blog" yozuv="Latest posts" />
        <Button manzil="/blog" matn="Go to blog" />
      </div>

      <div className='w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-28'>
        {blogdata.slice(0, 3).map((item, index) => (
          <div key={index} className='w-full h-auto flex flex-col'>
            <div className='relative mb-4 aspect-[3/2]'>
              <img className='w-full h-full object-cover rounded' src={item.rasm} alt={item.matn} />
              <div className='px-2 py-1 flex items-center gap-1 absolute top-4 left-4 bg-white rounded'>
                <p className='text-[#424551] text-sm'>{item.type}</p>
              </div>
            </div>

            <div className='flex flex-col flex-grow'>
              <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-[#787A80] text-sm mb-3'>
                <span className='font-bold'>{item.disc}</span>
                <span>|</span>
                <div className='flex items-center gap-1'>
                  <CiCalendar className='text-lg' />
                  <span>{item.month} {item.day}, {item.year}</span>
                </div>
                <span>|</span>
                <div className='flex items-center gap-1'>
                  <AiOutlineClockCircle className='text-lg' />
                  <span>{item.time} min</span>
                </div>
              </div>

              <h3 className='text-[#1E212C] font-bold text-lg lg:text-xl mb-2 line-clamp-2'>{item.matn}</h3>
              <p className='text-[#424551] text-sm lg:text-base mb-6 line-clamp-3 flex-grow'>{item.yozuv}</p>
              <MiniButton manzil="/blog" matn={item.do} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}