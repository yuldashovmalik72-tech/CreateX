import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'
import MiniButton from '../../Components/MiniButton'

export default function Aboutdirections() {

    const [items, setItems] = useState(
        [
            {
                rasm: "/Images/ab1.png",
                type: "Marketing",
                yozuv: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
            },
            {
                rasm: "/Images/ab2.png",
                type: "Management",
                yozuv: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
            },
            {
                rasm: "/Images/ab3.png",
                type: "HR & Recruting",
                yozuv: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
            },
            {
                rasm: "/Images/ab4.png",
                type: "Design",
                yozuv: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
            },
            {
                rasm: "/Images/ab5.png",
                type: "Development",
                yozuv: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
            },
        ]
    )

    return (
        <div className='px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-44'>
            <div className='mb-10 lg:mb-16 text-center'>
                <Titlecenter title="our main directions" yozuv="What do we teach" />
            </div>

            <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7'>
                {items.map((item, index) => (
                    <div key={index} className='col-span-1 flex flex-col rounded-lg border border-[#E5E8ED] overflow-hidden bg-white'>
                        <img
                            className='w-full h-auto object-cover mb-6'
                            src={item.rasm}
                            alt={item.type}
                        />
                        <div className='flex items-center justify-center p-6'>
                            <div className='flex flex-col gap-5 text-center'>
                                <div className='inline-block max-w-32'>
                                    <p className='text-white rounded px-3 py-1 bg-[#7772F1] text-sm sm:text-base'>
                                        {item.type}
                                    </p>
                                </div>
                                <p className='text-[#787A80] text-sm sm:text-base leading-relaxed'>
                                    {item.yozuv}
                                </p>
                                <MiniButton manzil="/courses" matn="Check courses" />
                            </div>
                        </div>
                    </div>
                ))}

                <div className='col-span-1 bg-[#F4F5F6] rounded-lg border border-[#E5E8ED] flex items-center justify-center p-8'>
                    <p className='text-[#424551] font-bold text-lg sm:text-xl text-center'>
                        New studying program coming soon...
                    </p>
                </div>
            </div>
        </div>
    )
}