import React from 'react'
import { CiCalendar } from 'react-icons/ci'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { IoMdTime } from 'react-icons/io'

export default function Rasm() {
    return (
        <div className='mt-7 w-full'>
            <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-4'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5'>
                    <div className='flex gap-2 items-center'>
                        <CiCalendar className='text-[#787A80]' />
                        <p className='text-[#787A80] text-sm sm:text-base'>
                            August 3, 2020
                        </p>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <IoMdTime className='text-[#787A80]' />
                        <p className='text-[#787A80] text-sm sm:text-base'>
                            4 min read
                        </p>
                    </div>
                </div>
                <div className='flex items-center gap-3'>
                    <p className='text-sm sm:text-base'>Share:</p>
                    <FaFacebookF className='text-sm sm:text-base' />
                    <FaInstagram className='text-sm sm:text-base' />
                    <FaLinkedinIn className='text-sm sm:text-base' />
                </div>
            </div>
            <div className='w-full h-52 sm:h-72 md:h-96 rounded mt-4'>
                <img className='w-full h-full rounded object-cover' src='/Images/blog4.jpg' alt=''/>
            </div>

        </div>
    )
}
