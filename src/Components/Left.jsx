import React from 'react'
import { FaArrowLeft } from 'react-icons/fa'

export default function Left() {
    return (
        <div className='px-2 py-2 bg-none group hover:bg-[#FF3F3A] hover:cursor-pointer rounded-full transition-all duration-300'><FaArrowLeft className='text-black group-hover:text-white' /></div>
    )
}
