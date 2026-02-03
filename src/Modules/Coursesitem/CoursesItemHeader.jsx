import React from 'react'
import Titlecenter from '../../Components/Titlecenter'

export default function CoursesItemHeader() {
    return (
        <div className="banner flex flex-col items-center justify-center px-5 sm:px-8 md:px-12 lg:px-20 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48">
            <p className="text-[#FF3F3A] font-semibold sm:font-bold uppercase text-sm sm:text-base tracking-wide mb-2 sm:mb-3 md:mb-4 text-center">
                course
            </p>
            <h1 className="text-[#1E212C] font-extrabold text-3xl sm:text-4xl md:text-4xl lg:text-5xl leading-tight sm:leading-snug text-center max-w-4xl">
                User Experience. Principles of Human-Centered
                <br className="hidden sm:block" />
                Design
            </h1>
        </div>
    )
}
