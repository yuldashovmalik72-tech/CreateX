import React from 'react'
import { IoPlay } from 'react-icons/io5'

export default function Play() {
    return (
        <div className="relative flex justify-center items-center w-16 h-16">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-300 to-red-500 opacity-80"></div>
            <div className="absolute inset-2 rounded-full bg-red-500"></div>
            <IoPlay className="relative text-white text-xl" />
        </div>
    )
}
