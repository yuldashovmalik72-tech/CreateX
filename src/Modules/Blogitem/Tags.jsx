import React from 'react'

export default function Tags() {
    return (
        <div className="w-full flex flex-col gap-4 sm:gap-5">
            <p className="text-sm sm:text-base font-semibold">
                Tags
            </p>

            <div className="flex w-full gap-2 sm:gap-3 flex-wrap">
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #marketing
                </p>
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #recruiting
                </p>
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #coding
                </p>
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #learning
                </p>
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #HR
                </p>
                <p className="px-2 sm:px-3 py-1 border text-[#787A80] font-bold text-xs sm:text-sm">
                    #self-development
                </p>
            </div>
        </div>
    )
}
