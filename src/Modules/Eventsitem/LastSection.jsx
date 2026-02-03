import React from 'react'
import Right from '../../Components/Right'
import Left from '../../Components/Left'
import Title from '../../Components/Title'
import { eventsData } from '../../data/Eventsdata'
import { Link } from 'react-router-dom'
import Buttonbtn from '../../Components/Buttonbtn'

export default function LastSection() {
    return (
        <div className='bg-[url(/Images/Backg-gray.png)] w-full
                        px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32
                        py-8 md:py-12 lg:py-16'>

            <div className='max-w-7xl mx-auto
                            flex flex-col sm:flex-row
                            justify-between items-start sm:items-end
                            mb-8 lg:mb-10 gap-4 sm:gap-6'>
                <Title title="Check other online events" yozuv="You may be interested in" />
                <div className='flex items-center gap-2 sm:gap-3'>
                    <Left />
                    <Right />
                </div>
            </div>

            <div className='max-w-7xl mx-auto flex flex-col gap-4 sm:gap-5 md:gap-6'>
                {eventsData.slice(0, 3).map((item, index) => (
                    <div
                        key={index}
                        className='grid grid-cols-1 md:grid-cols-12
                                   gap-4 md:gap-5 lg:gap-6
                                   p-4 sm:p-5 md:p-6 lg:p-8
                                   items-center
                                   border border-gray-300
                                   rounded-lg bg-white shadow-sm
                                   transition hover:shadow-lg'>

                        <div className='flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5
                                        md:col-span-4 lg:col-span-3'>
                            <p className='text-[#FF3F3A] font-bold
                                          text-2xl sm:text-3xl md:text-4xl lg:text-5xl'>
                                {item.day}
                            </p>
                            <div className='flex flex-col'>
                                <p className='text-[#1E212C] font-semibold
                                              text-sm sm:text-base md:text-lg lg:text-xl'>
                                    {item.month}
                                </p>
                                <p className='text-[#787A80]
                                              text-xs sm:text-sm md:text-base'>
                                    {item.time}
                                </p>
                            </div>
                        </div>

                        <div className='md:col-span-6 lg:col-span-7'>
                            <p className='text-[#1E212C] font-medium
                                          text-sm sm:text-base md:text-lg lg:text-xl
                                          leading-relaxed'>
                                {item.matn}
                            </p>
                            <p className='text-[#787A80] text-xs sm:text-sm md:text-base mt-1'>
                                {item.type}
                            </p>
                        </div>

                        <div className='md:col-span-2 flex md:justify-end mt-3 md:mt-0'>
                            <Link
                                to={`/events/${item.id}`}
                                className="w-full md:w-auto text-center
                                           bg-[#FF3F3A] text-white
                                           px-4 sm:px-6 md:px-8 lg:px-10
                                           py-2 sm:py-3 md:py-4
                                           rounded-lg font-semibold
                                           hover:bg-red-600 transition shadow-md">
                                View more
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex flex-col sm:flex-row
                            justify-center items-center
                            gap-3 sm:gap-5 mt-8 md:mt-10'>
                <p className='text-[#1E212C] font-bold
                              text-lg sm:text-xl md:text-2xl lg:text-3xl
                              text-center'>
                    Do you want more?
                </p>
                <Buttonbtn manzil="/events" matn="Explore all events" />
            </div>
        </div>
    )
}
