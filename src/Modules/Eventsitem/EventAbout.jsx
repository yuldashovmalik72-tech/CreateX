import React from 'react'
import Title from '../../Components/Title'
import Lessons from '../../Components/Lessons'

export default function EventAbout() {
    return (
        <section
            className='mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48
                 px-4 sm:px-6 md:px-10 lg:px-20
                 py-12 lg:py-20'
        >
            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12'>

                {/* LEFT CONTENT */}
                <div className='lg:col-span-7 flex flex-col gap-10'>
                    <Title title="In this event" yozuv="What will talk about" />

                    <div className='flex flex-col gap-4'>
                        <Lessons
                            dars={1}
                            matn="Aliquet lectus urna viverra in odio."
                            content="Nulla amet, sagittis potenti rhoncus sit. Elit lectus nec pulvinar aliquet donec enim, ornare. Lacus facilisi curabitur turpis varius mauris. Nisi, tempus risus, odio mi suscipit sed. Curabitur faucibus porttitor quis sem lacus, arcu feugiat facilisis. Commodo nunc orci vitae accumsan id."
                        />
                        <Lessons dars={2} matn="Orci commodo, viverra orci mollis ut euismod." />
                        <Lessons dars={3} matn="Sagittis vitae facilisi rutrum amet mauris quisque vel." />
                        <Lessons dars={4} matn="In id dolor quis nunc, urna hendrerit pharetra." />
                    </div>
                </div>

                {/* RIGHT CARD */}
                <div className='lg:col-span-5 flex justify-center lg:justify-end'>
                    <div
                        className='w-full max-w-md border
                       p-5 sm:p-6 lg:p-8
                       flex flex-col gap-6
                       rounded-lg bg-white shadow-sm'
                    >
                        <div className='flex flex-col gap-1'>
                            <p className='text-[#1E212C] text-sm'>TIME</p>
                            <p className='text-[#FF3F3A] font-bold text-lg sm:text-xl md:text-2xl'>
                                August 5, 11:00 – 14:00
                            </p>
                            <p className='text-[#787A80] text-sm sm:text-base'>
                                Metus turpis sit lorem lacus, in elit tellus lacus.
                            </p>
                        </div>

                        <div className='flex flex-col gap-1'>
                            <p className='text-[#1E212C] text-sm'>PRICE</p>
                            <p className='text-[#FF3F3A] font-bold text-lg sm:text-xl md:text-2xl'>
                                FREE
                            </p>
                            <p className='text-[#787A80] text-sm sm:text-base'>
                                Nulla sem adipiscing adipiscing felis fringilla. Adipiscing mauris quam ac elit tristique dis.
                            </p>
                        </div>

                        <a
                            href="#"
                            className='text-[#FF3F3A] font-bold text-base sm:text-lg underline hover:opacity-80 transition'
                        >
                            Event on Facebook
                        </a>

                        <a
                            href="courses/"
                            className='block text-center border-2 border-orange-500
                         bg-gradient-to-r from-[#FF3F3A] to-[#F75E05]
                         text-white font-semibold
                         px-6 py-3 sm:py-3.5
                         rounded-md
                         hover:bg-transparent hover:text-orange-500
                         transition-all duration-300'
                        >
                            Join the course
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}
