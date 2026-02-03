import React from 'react'

export default function EventHeader() {
    return (
        <section
            className='banner flex flex-col items-center justify-center text-center
                 px-4 sm:px-6 md:px-10 lg:px-20
                 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                 mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48'
        >
            <div className='max-w-7xl mx-auto flex flex-col items-center'>
                <p
                    className='text-[#FF3F3A] uppercase tracking-wide
                     font-semibold sm:font-bold
                     text-xs sm:text-sm md:text-base
                     mb-2 sm:mb-3 md:mb-4'
                >
                    Online lecture
                </p>

                <h1
                    className='text-[#1E212C] font-extrabold
                     text-2xl sm:text-3xl md:text-4xl lg:text-5xl
                     leading-snug sm:leading-tight
                     max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl'
                >
                    Formation of the organizational structure of the company in the face of uncertainty
                </h1>
            </div>
        </section>
    )
}
