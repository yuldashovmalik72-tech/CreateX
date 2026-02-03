import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'
import { CiStar } from 'react-icons/ci'
import { AiOutlineLike } from 'react-icons/ai'
import { RiBookOpenLine } from 'react-icons/ri'
import { FaComments } from 'react-icons/fa'

export default function Homebenefit() {

    return (
        <div className='mx-4 sm:mx-8 md:mx-12 lg:mx-20 mb-36'>
            <div className='flex flex-col justify-center items-center'>
                <Titlecenter title="Our benefits" yozuv="That's how we do it" />
            </div>
            <div className='max-w-7xl mx-auto'>
                <div className='flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 sm:mb-16 px-4'>
                    <div>
                        <button className='flex items-center gap-3 sm:gap-5 text-[#9A9CA5] font-bold text-center px-4 sm:px-8 py-2 rounded border border-white hover:cursor-pointer hover:border-[#FF3F3A] group hover:text-[#FF3F3A] whitespace-nowrap text-sm sm:text-base'>
                            <CiStar className='group-hover:text-[#FF3F3A] text-[#9A9CA5] font-bold text-xl' />
                            Experienced Tutors
                        </button>
                    </div>
                    <div>
                        <button className='flex items-center gap-3 sm:gap-5 text-[#9A9CA5] font-bold text-center px-4 sm:px-8 py-2 rounded border border-white hover:cursor-pointer hover:border-[#FF3F3A] group hover:text-[#FF3F3A] whitespace-nowrap text-sm sm:text-base'>
                            <AiOutlineLike className='group-hover:text-[#FF3F3A] text-[#9A9CA5] font-bold text-xl' />
                            Feedback & Support
                        </button>
                    </div>
                    <div>
                        <button className='flex items-center gap-3 sm:gap-5 text-[#9A9CA5] font-bold text-center px-4 sm:px-8 py-2 rounded border border-white hover:cursor-pointer hover:border-[#FF3F3A] group hover:text-[#FF3F3A] whitespace-nowrap text-sm sm:text-base'>
                            <RiBookOpenLine className='group-hover:text-[#FF3F3A] text-[#9A9CA5] font-bold text-xl' />
                            24/7 Online Library
                        </button>
                    </div>
                    <div>
                        <button className='flex items-center gap-3 sm:gap-5 text-[#9A9CA5] font-bold text-center px-4 sm:px-8 py-2 rounded border border-white hover:cursor-pointer hover:border-[#FF3F3A] group hover:text-[#FF3F3A] whitespace-nowrap text-sm sm:text-base'>
                            <FaComments className='group-hover:text-[#FF3F3A] text-[#9A9CA5] font-bold text-xl' />
                            Community
                        </button>
                    </div>
                </div>

                <div className='flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-28 px-4'>
                    <div className='flex flex-col items-start max-w-2xl'>
                        <h2 className='font-black text-[#1E212C] text-2xl sm:text-3xl lg:text-4xl mb-6'>Only practicing tutors</h2>
                        <p className='text-[#424551] text-sm sm:text-base leading-relaxed'>
                            Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames{' '}
                            dictum suspendisse. Morbi mauris cras massa ut dolor quis sociis mollis{' '}
                            augue. Nunc, sodales tortor sit diam mi amet massa. Fermentum diam diam{' '}
                            sociis vestibulum. Nulla nisl accumsan, id dignissim massa ut amet.{' '}
                            Amet enim, nisi tempus vehicula.
                        </p>
                    </div>
                    <div className='w-full lg:w-auto'>
                        <img 
                            className='w-full h-auto object-contain max-w-lg mx-auto' 
                            src="/Images/homeslider.png" 
                            alt="Practicing tutors illustration" 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}