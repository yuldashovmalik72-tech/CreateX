import React from 'react'
import Titlecenter from '../../Components/Titlecenter'

export default function MainSteps() {
    return (
        <div className='
            mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48
            px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20
            py-12 md:py-16 lg:py-20
        '>

            <div className='mb-10 sm:mb-12 md:mb-14 lg:mb-16'>
                <Titlecenter title="Main steps" yozuv="Online learning process" />
            </div>

            <div className='
                grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                gap-6 sm:gap-7 md:gap-8 lg:gap-6 xl:gap-8 w-full
            '>
                <div className='flex flex-col gap-4 sm:gap-5'>
                    <div className='flex items-center gap-3 sm:gap-4'>
                        <p className='
                            text-[#D7DADD] font-black
                            text-5xl sm:text-6xl lg:text-7xl
                            hover:text-orange-500 hover:cursor-pointer
                            transition-colors duration-300
                        '>
                            01
                        </p>
                    </div>
                    <p className='text-[#1E212C] font-bold
                                  text-lg sm:text-xl lg:text-2xl'>
                        Watching video lectures
                    </p>
                    <p className='text-[#787A80] text-sm sm:text-base lg:text-lg
                                  leading-relaxed'>
                        Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt.
                    </p>
                </div>

                <div className='flex flex-col gap-4 sm:gap-5'>
                    <div className='flex items-center gap-3 sm:gap-4'>
                        <p className='
                            text-[#D7DADD] font-black
                            text-5xl sm:text-6xl lg:text-7xl
                            hover:text-orange-500 hover:cursor-pointer
                            transition-colors duration-300
                        '>
                            02
                        </p>
                    </div>
                    <p className='text-[#1E212C] font-bold
                                  text-lg sm:text-xl lg:text-2xl'>
                        Passing test
                    </p>
                    <p className='text-[#787A80] text-sm sm:text-base lg:text-lg
                                  leading-relaxed'>
                        Anim reprehenderit sint voluptate exercitation adipisicing laborum adipisicing. Minim ad tempor est ea.
                    </p>
                </div>

                <div className='flex flex-col gap-4 sm:gap-5'>
                    <div className='flex items-center gap-3 sm:gap-4'>
                        <p className='
                            text-[#D7DADD] font-black
                            text-5xl sm:text-6xl lg:text-7xl
                            hover:text-orange-500 hover:cursor-pointer
                            transition-colors duration-300
                        '>
                            03
                        </p>
                    </div>
                    <p className='text-[#1E212C] font-bold
                                  text-lg sm:text-xl lg:text-2xl'>
                        Curator’s feedback
                    </p>
                    <p className='text-[#787A80] text-sm sm:text-base lg:text-lg
                                  leading-relaxed'>
                        Adipisicing esse aliqua aliquip qui amet. Aute eiusmod dolore dolore et ad et veniam ad deserunt.
                    </p>
                </div>

                <div className='flex flex-col gap-4 sm:gap-5'>
                    <div className='flex items-center gap-3 sm:gap-4'>
                        <p className='
                            text-[#D7DADD] font-black
                            text-5xl sm:text-6xl lg:text-7xl
                            hover:text-orange-500 hover:cursor-pointer
                            transition-colors duration-300
                        '>
                            04
                        </p>
                    </div>
                    <p className='text-[#1E212C] font-bold
                                  text-lg sm:text-xl lg:text-2xl'>
                        Corrections if needed
                    </p>
                    <p className='text-[#787A80] text-sm sm:text-base lg:text-lg
                                  leading-relaxed'>
                        Sit veniam aute dolore adipisicing nulla sit culpa. Minim mollit voluptate ullamco proident ea ad.
                    </p>
                </div>

            </div>
        </div>
    )
}
