import React from 'react'
import Titlecenter from '../../Components/Titlecenter'
import Left from '../../Components/Left'
import Right from '../../Components/Right'

export default function HomeTesmonial() {
    return (
        <div className='px-4 sm:px-8 md:px-12 lg:px-20 py-10'>
            <div className='mb-10 lg:mb-16 text-center'>
                <Titlecenter title="Tesmonials" yozuv="What our students say" />
            </div>

            <div className='flex flex-col items-center gap-10 lg:gap-16 max-w-7xl mx-auto'>
                <div className='relative w-full flex justify-center items-center'>
                    <div className='hidden lg:block absolute left-0'>
                        <Left />
                    </div>

                    <div className='w-full px-6 sm:px-12 md:px-20 lg:px-28 py-8 lg:py-16 bg-white gap-6 sm:gap-8 rounded-lg shadow-2xl flex flex-col md:flex-row md:items-start'>
                        <div className='flex-shrink-0'>
                            <img
                                className='w-20 sm:w-24 md:w-auto'
                                src="/Images/braces.png"
                                alt="Quote icon"
                            />
                        </div>

                        <div className='flex flex-col justify-between gap-6 flex-grow'>
                            <p className='text-sm sm:text-base lg:text-lg leading-relaxed text-[#424551]'>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.
                            </p>

                            <div className='flex items-center gap-4 sm:gap-5'>
                                <img
                                    className='w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full hover:brightness-75 hover:cursor-pointer transition-all'
                                    src="/Images/round-girl.png"
                                    alt="Eleanor Pena"
                                />
                                <div>
                                    <p className='font-bold text-[#1E212C] text-base sm:text-lg'>Eleanor Pena</p>
                                    <p className='text-[#787A80] text-sm'>Position, Course</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='hidden lg:block absolute right-0'>
                        <Right />
                    </div>
                </div>

                {/* Mobil uchun strelkalar (ixtiyoriy, agar Left/Right komponentlari mobil ko'rsatilmasa) */}
                <div className='flex lg:hidden justify-between w-full px-4'>
                    <Left />
                    <Right />
                </div>

                <div className='flex items-center gap-3 sm:gap-4'>
                    <div className='w-8 sm:w-10 h-1 border-4 border-[#B3B7BC] hover:border-[#424551] hover:cursor-pointer rounded-3xl transition-all duration-100'></div>
                    <div className='w-8 sm:w-10 h-1 border-4 border-[#B3B7BC] hover:border-[#424551] hover:cursor-pointer rounded-3xl transition-all duration-100'></div>
                    <div className='w-8 sm:w-10 h-1 border-4 border-[#B3B7BC] hover:border-[#424551] hover:cursor-pointer rounded-3xl transition-all duration-100'></div>
                    <div className='w-8 sm:w-10 h-1 border-4 border-[#B3B7BC] hover:border-[#424551] hover:cursor-pointer rounded-3xl transition-all duration-100'></div>
                    <div className='w-8 sm:w-10 h-1 border-4 border-[#B3B7BC] hover:border-[#424551] hover:cursor-pointer rounded-3xl transition-all duration-100'></div>
                </div>
            </div>
        </div>
    )
}