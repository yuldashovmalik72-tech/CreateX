import React, { useState } from 'react'
import Play from '../../Components/Play'

export default function Aboutwatch() {

    const[number ,setNumber] =useState(
        [
            {
                number:1200,
                matn:"students graduated"
            },
            {
                number:84,
                matn:"completed courses"
            },
            {
                number:16,
                matn:"qualified tutors"
            },
            {
                number:5,
                matn:"years of experience"
            },
        ]
    )

    return (
        <div className='px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-44'>
            <div className='flex items-center gap-4 mb-8'>
                <Play />
                <p className='text-[#1E212C] font-bold text-sm'>Watch Video</p>
            </div>

            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center'>
                <div className='col-span-1 lg:col-span-8 order-2 lg:order-1'>
                    <img 
                        className='w-full h-auto rounded-lg object-cover shadow-lg' 
                        src="/Images/watch-img.png" 
                        alt="Watch our video" 
                    />
                </div>

                <div className='col-span-1 lg:col-span-4 order-1 lg:order-2 flex flex-col items-start gap-8 lg:gap-9'>
                    {number.map((item, index) => (
                        <div key={index} className='flex flex-col sm:flex-row items-start sm:items-center gap-4'>
                            <p className='font-black text-[#FF3F3A] text-4xl sm:text-5xl'>{item.number}</p>
                            <p className='font-bold text-[#1E212C] text-base sm:text-lg'>{item.matn}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}