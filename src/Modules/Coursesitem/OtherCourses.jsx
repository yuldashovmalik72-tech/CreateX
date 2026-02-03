import React from 'react'
import Title from '../../Components/Title'
import Button from '../../Components/Button'
import { CoursesData } from '../../data/Coursesdata'
import Right from '../../Components/Right'
import Left from '../../Components/Left'

export default function OtherCourses() {
    return (
        <div className='
            w-full
            px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32
            py-8 md:py-12 lg:py-16
            mb-20 lg:mb-44
        '>

            <div className='max-w-7xl mx-auto
                            flex flex-col sm:flex-row
                            justify-between items-start sm:items-end
                            mb-8 lg:mb-10 gap-4 sm:gap-6'>
                <Title title="Ready to learn?" yozuv="Featured Courses" />
                <div className='flex items-center gap-2 sm:gap-3'>
                    <Left />
                    <Right />
                </div>
            </div>

            <div className="max-w-7xl mx-auto
                            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
                            gap-6 md:gap-8 lg:gap-12">

                {CoursesData.slice(0, 2).map((item) => (
                    <div
                        key={item.id}
                        className='
                            col-span-1 lg:col-span-2
                            flex flex-col sm:flex-row
                            gap-4 sm:gap-6 md:gap-8
                            items-start sm:items-center
                            rounded-lg border
                            shadow-md bg-white
                            overflow-hidden
                            hover:shadow-lg transition-shadow duration-300
                        '>

                        <div className='w-full sm:w-48 lg:w-60 flex-shrink-0'>
                            <img
                                className='w-full h-48 sm:h-full
                                           object-cover
                                           hover:brightness-90 transition-all duration-300
                                           rounded-t-lg sm:rounded-l-lg sm:rounded-t-none'
                                src={item.image}
                                alt={item.title}
                            />
                        </div>

                        <div className='flex flex-col justify-between
                                        p-6 sm:p-0 sm:pr-6
                                        py-6 flex-grow'>
                            <div>
                                <span className='inline-block
                                                 rounded-full py-1 px-3
                                                 bg-[#03CEA4]
                                                 mb-4
                                                 text-white text-sm sm:text-sm md:text-base'>
                                    {item.category}
                                </span>
                                <p className='font-bold
                                              text-base sm:text-lg md:text-xl lg:text-2xl
                                              text-[#1E212C]
                                              mb-4 line-clamp-2'>
                                    {item.title}
                                </p>

                                <p className='text-sm sm:text-base md:text-lg text-[#787A80]'>
                                    <span className='text-[#FF4242] font-semibold'>
                                        ${item.price}
                                    </span>
                                    {' '} | {item.instructor}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex flex-col sm:flex-row
                            items-center justify-center
                            gap-4 sm:gap-5
                            mt-12 sm:mt-16'>
                <p className='text-[#1E212C]
                              font-bold
                              text-xl sm:text-2xl md:text-3xl
                              text-center'>
                    Do you want more courses?
                </p>
                <Button manzil="/courses" matn="View all courses" />
            </div>

        </div>
    )
}
