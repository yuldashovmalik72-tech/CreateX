import React from 'react'
import MiniButton from '../../Components/MiniButton'
import { AiOutlineClockCircle } from 'react-icons/ai'
import { CiCalendar } from 'react-icons/ci'
import { blogdata } from '../../data/Blogdata'
import { FaLongArrowAltRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Blogs() {
  return (
    <section className='w-full px-4 sm:px-6 md:px-10 lg:px-20 mb-20 lg:mb-40'>
      <div className='mx-auto max-w-7xl'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16'>
          {blogdata.map((item, index) => (
            <article
              key={index}
              className='flex flex-col h-full'
            >
              <div className='relative mb-4 aspect-[3/2] overflow-hidden rounded'>
                <img
                  src={item.rasm}
                  alt={item.matn}
                  className='w-full h-full object-cover transition-transform duration-500 hover:scale-105'
                />

                <div className='absolute top-4 left-4 flex items-center gap-1 bg-white px-2 py-1 rounded text-sm text-[#424551]'>
                  {item.type}
                </div>
              </div>

              <div className='flex flex-col flex-grow'>
                <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-[#787A80] text-xs sm:text-sm mb-3'>
                  <span className='font-bold'>{item.disc}</span>
                  <span>|</span>

                  <div className='flex items-center gap-1'>
                    <CiCalendar className='text-base sm:text-lg' />
                    <span>
                      {item.month} {item.day}, {item.year}
                    </span>
                  </div>

                  <span>|</span>

                  <div className='flex items-center gap-1'>
                    <AiOutlineClockCircle className='text-base sm:text-lg' />
                    <span>{item.time} min</span>
                  </div>
                </div>

                <h3 className='text-[#1E212C] font-bold text-base sm:text-lg lg:text-xl mb-2 line-clamp-2'>
                  {item.matn}
                </h3>
                <p className='text-[#424551] text-sm sm:text-base mb-6 line-clamp-3 flex-grow'>
                  {item.yozuv}
                </p>

                <Link
                  to={`/blog/${item.id}`}
                  className='group inline-flex items-center gap-2 sm:gap-3 font-bold text-[#1E212C] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 transition-all duration-500 hover:bg-[#FF3F3A]'
                >
                  <span className='group-hover:text-white'>{item.do}</span>
                  <FaLongArrowAltRight className='text-lg sm:text-xl text-[#FF3F3A] group-hover:text-white transition-colors' />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
