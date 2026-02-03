import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'

export default function AboutValues() {

    const[items , setItems] =useState(
        [
            {
                rasm:"/Images/ic-structure.png",
                title:"Structured Approach",
                matn:"Aenean urna dictum adipiscing nec cras quisque. Nunc in mauris."
            },
            {
                rasm:"/Images/ic-chat.png",
                title:"Professional Feedbacks",
                matn:"Culpa nostrud commodo ea consequat reprehenderit aliquip."
            },
            {
                rasm:"/Images/ic-target.png",
                title:"Efficiency",
                matn:"Viverra scelerisque consequat net. Adipisicing esse consequat. "
            },
            {
                rasm:"/Images/ic-calendar.png",
                title:"Flexible Shedule",
                matn:"Aute eiusmod dolore dolore deserunt veniam ad deserunt."
            },
        ]
    )

  return (
    <div className='px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-44'>
        <div className='mb-10 lg:mb-14 text-center'>
            <Titlecenter title="We always stand for" yozuv="Our core values"/>
        </div>

        <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16'>
            {items.map((item, index) => (
                <div key={index} className='shadow-xl flex flex-col items-center gap-6 p-8 rounded-lg bg-white'>
                    <img 
                        className='w-16 h-16 object-contain' 
                        src={item.rasm} 
                        alt={item.title} 
                    />
                    <div className='text-center'>
                        <p className='text-[#1E212C] text-lg sm:text-xl font-bold mb-2'>{item.title}</p>
                        <p className='text-[#787A80] text-sm sm:text-base leading-relaxed'>{item.matn}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}