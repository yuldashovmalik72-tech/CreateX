import React from 'react'
import { FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'

export default function Author() {
    return (
        <div className="w-full">
            <p className="mb-3 text-sm sm:text-base font-medium">Author</p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <img src="/Images/teacher5.png" alt="Author" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
                <div>
                    <p className="text-[#424551] font-bold text-base sm:text-lg">
                        Kristin Watson
                    </p>
                    <p className="text-[#787A80] text-xs sm:text-sm mb-2">
                        Curator of Marketing Course
                    </p>
                    <div className="flex items-center gap-3">
                        <FaInstagram className="text-base sm:text-lg hover:text-orange-500 cursor-pointer" />
                        <FaTwitter className="text-base sm:text-lg hover:text-orange-500 cursor-pointer" />
                        <FaLinkedinIn className="text-base sm:text-lg hover:text-orange-500 cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    )
}
