import React from 'react'
import Title from '../../Components/Title'
import Buttonbtn from '../../Components/Buttonbtn'
import Button from '../../Components/Button'

export default function Aboutheader() {
    return (
        <div>
            <div className='mt-12 md:mt-20 lg:mt-28 px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-44'>
                <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0'>
                    <div className='col-span-1 lg:col-span-6 flex flex-col justify-between'>
                        <div className='mb-8 lg:mb-12'>
                            <Title title="About us" yozuv="Createx Online School" />
                        </div>
                        <div className='flex flex-col gap-6'>
                            <p className='font-bold text-lg sm:text-xl text-[#1E212C] leading-relaxed'>
                                Createx Online School is a leader in online studying. We have lots of courses and programs from the main market experts.
                            </p>
                            <p className='text-[#424551] text-sm sm:text-base leading-relaxed'>
                                We provide relevant approaches to online learning, internships and employment in the largest companies in the country. Our educational programs help you get a new specialty from scratch. During your studies, we will help you find a job. Check the courses and online events that we organise.
                            </p>
                        </div>

                        <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mt-10 lg:mt-14'>
                            <Buttonbtn manzil="/events" matn="Explore events" />
                            <Button manzil="/courses" matn="Browse courses" />
                        </div>
                    </div>

                    <div className='col-span-1 lg:col-span-6 flex items-center justify-center'>
                        <img
                            className='w-full max-w-lg lg:max-w-none h-auto object-contain'
                            src="/Images/aboutheader.png"
                            alt="Createx Online School"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}