import React, { useState } from 'react'
import Title from '../../Components/Title'
import Buttonbtn from '../../Components/Buttonbtn'
import { homecourses } from '../../data/Homecourse'

export default function Homecourses() {
    return (
        <div>
            <div className='w-full px-4 sm:px-8 md:px-12 lg:px-20 py-8 md:py-12 lg:py-16 mb-20 lg:mb-44'>
                <div className='max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 lg:mb-10 gap-6'>
                    <Title title="Ready to learn?" yozuv="Featured Courses" />
                    <Buttonbtn manzil="/courses" matn="View all courses" />
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-20">
                    {homecourses.map((item, index) => (
                        <div key={index} className='col-span-1 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center rounded-lg border shadow-md bg-white overflow-hidden hover:shadow-lg transition-shadow'>
                            <div className='w-full sm:w-48 lg:w-60 h-60'>
                                <img
                                    className='w-full h-full object-cover hover:brightness-75 transition-all rounded-t-lg sm:rounded-l-lg sm:rounded-t-none'
                                    src={item.image}
                                    alt={item.tog}
                                />
                            </div>
                            <div className='flex flex-col justify-between p-6 sm:p-0 sm:pr-6 py-6 flex-grow'>
                                <div>
                                    <div className='inline-block rounded py-1 px-3 bg-[#03CEA4] mb-4 text-white text-sm'>
                                        {item.yonal}
                                    </div>
                                    <p className='font-bold text-lg lg:text-xl text-[#1E212C] mb-4 line-clamp-2'>{item.tog}</p>
                                    <p className='text-base lg:text-lg text-[#787A80]'>
                                        <span className='text-[#FF4242]'>${item.narx}</span>
                                        {' '} | {item.ism}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}