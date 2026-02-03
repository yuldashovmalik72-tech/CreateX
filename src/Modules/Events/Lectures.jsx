import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'
import { eventsData } from '../../data/Eventsdata'
import { Link } from 'react-router-dom'


export default function Lectures() {

    return (
        <div className='my-44 px-20'>
            <div className='mb-16'> <Titlecenter title="Our events" yozuv="Lectures, workshops & master-classes" /></div>
            <div className='grid grid-cols-12 lg:gap-6 md:gap-6 gap-4'>
                {
                    eventsData.map((item) => {
                        return (
                            <div
                                key={item.id}
                                className='grid grid-cols-12 lg:gap-6 md:gap-5 gap-4 lg:p-8 md:p-6 p-5 col-span-12 items-center border border-gray-300 rounded-lg bg-white shadow-sm'>
                                <div className='flex items-center lg:gap-5 md:gap-4 gap-3 col-span-12 lg:col-span-3 md:col-span-4'>
                                    <p className='text-[#FF3F3A] font-bold lg:text-5xl md:text-4xl sm:text-3xl text-2xl'>
                                        {item.day}
                                    </p>
                                    <div className='flex flex-col'>
                                        <p className='text-[#1E212C] font-semibold lg:text-xl md:text-lg sm:text-base text-sm'>
                                            {item.month}
                                        </p>
                                        <p className='text-[#787A80] lg:text-base md:text-sm text-xs'>
                                            {item.time}
                                        </p>
                                    </div>
                                </div>
                                <div className='col-span-12 lg:col-span-7 md:col-span-6'>
                                    <p className='text-[#1E212C] font-medium lg:text-xl md:text-lg sm:text-base text-sm leading-relaxed'>
                                        {item.matn}
                                    </p>
                                    <p className='text-[#787A80] lg:text-base md:text-sm text-xs mt-1'>
                                        {item.type}
                                    </p>
                                </div>
                                <Link to={`/events/${item.id}`} className="bg-[#FF3F3A] text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-600 transition shadow-md col-span-12 lg:col-span-2 md:col-span-2 flex lg:justify-end text-center">
                                    View more
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
