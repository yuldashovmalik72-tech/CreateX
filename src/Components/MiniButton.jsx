import React from 'react'
import { FaLongArrowAltRight } from 'react-icons/fa'

export default function MiniButton({ matn, manzil }) {
    return (
        <div>
            <button className='rounded-xl font-bold text-[#1E212C] flex items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 hover:bg-[#FF3F3A] group transition-all duration-700'>
                <p className='text-base sm:text-lg md:text-xl text-[#1E212C] group-hover:text-white'>
                    <a href={manzil}>{matn}</a>
                </p>
                <FaLongArrowAltRight className='text-lg sm:text-xl md:text-2xl text-[#FF3F3A] group-hover:text-white' />
            </button>
        </div>
    )
}