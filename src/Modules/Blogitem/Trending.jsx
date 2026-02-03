import React from 'react'
import { blogdata } from '../../data/Blogdata'
import { CiCalendar } from 'react-icons/ci'

export default function Trending() {
    return (
        <div className="w-full flex flex-col gap-4">
            <p className="text-sm sm:text-base font-semibold">
                Trending Articles
            </p>
            {blogdata.slice(0, 3).map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                    <img src={item.rasm} alt="blog" className="w-full sm:w-24 h-40 sm:h-24 rounded object-cover"/>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1">
                            <CiCalendar className="text-[#424551] text-xs sm:text-sm" />
                            <p className="text-[#424551] font-bold text-xs sm:text-sm">
                                {item.month} {item.day}, {item.year}
                            </p>
                        </div>
                        <p className="text-[#1E212C] text-sm sm:text-base font-bold">
                            {item.matn}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
