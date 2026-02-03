import React from 'react'
import Button from '../../Components/Button'
import Buttonbtn from '../../Components/Buttonbtn'
import Play from '../../Components/Play'

export default function Kirish() {
  return (
    <div>
      <div className='w-full banner px-4 sm:px-8 md:px-12 lg:px-20 py-14 md:py-24 lg:py-28 mb-20 lg:mb-48'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-0 mb-10 lg:mb-16'>
            <div className='flex flex-col lg:items-start items-center text-center lg:text-left'>
              <div className='flex gap-2 items-center mb-6 justify-center lg:justify-start'>
                <Play/>
                <p className='font-bold text-[#1E212C] text-sm'>Play showreel</p>
              </div>
              
              <h1 className='font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-8 lg:mb-14'>
                Enjoy studying <br className='hidden sm:block' />with Createx <br className='hidden lg:block' />Online Courses
              </h1>
              
              <div className='flex flex-col sm:flex-row items-center justify-start gap-4 sm:gap-6 w-full sm:w-auto'>
                <Buttonbtn manzil="/about" matn="About us"/>
                <Button manzil="/courses" matn="Explore courses" />
              </div>
            </div>
            
            <div className='w-full lg:w-auto flex justify-center'>
              <img 
                className='w-full max-w-md lg:max-w-none h-auto object-contain' 
                src="/Images/home-kirish-rasm.png" 
                alt="Createx Online Courses" 
              />
            </div>
          </div>

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:justify-between items-center text-center lg:text-left'>
            <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 py-4 lg:py-1'>
              <p className='font-black text-4xl sm:text-5xl lg:text-6xl'>1200</p>
              <p className='text-[#1E212C] text-sm sm:text-base'>Students graduated</p>
              <div className='hidden lg:block h-2 w-2 rounded-full bg-red-500'></div>
            </div>
            
            <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 py-4 lg:py-1'>
              <p className='font-black text-4xl sm:text-5xl lg:text-6xl'>84</p>
              <p className='text-[#1E212C] text-sm sm:text-base'>Completed courses</p>
              <div className='hidden lg:block h-2 w-2 rounded-full bg-red-500'></div>
            </div>
            
            <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 py-4 lg:py-1'>
              <p className='font-black text-4xl sm:text-5xl lg:text-6xl'>16</p>
              <p className='text-[#1E212C] text-sm sm:text-base'>Qualified tutors</p>
              <div className='hidden lg:block h-2 w-2 rounded-full bg-red-500'></div>
            </div>
            
            <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 py-4 lg:py-1'>
              <p className='font-black text-4xl sm:text-5xl lg:text-6xl'>5</p>
              <p className='text-[#1E212C] text-sm sm:text-base'>Years of experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}