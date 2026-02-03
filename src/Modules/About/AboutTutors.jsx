import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'

export default function AboutTutors() {

    const[tutors, setTutors] =useState(
        [
            {
                rasm:"/Images/teacher1.png",
                name:"Dianne Russell",
                disc:"Founder and CEO",
            },
            {
                rasm:"/Images/teacher2.png",
                name:"Jerome Bell",
                disc:"Founder and Program Director`",
            },
            {
                rasm:"/Images/teacher3.png",
                name:"Kristin Watson",
                disc:"Marketer, Curator of Marketing Course",
            },
            {
                rasm:"/Images/teacher4.png",
                name:"Marvin McKinney",
                disc:"PM, Curator of Management Course",
            },
            {
                rasm:"/Images/teacher5.png",
                name:"Leslie Alexander Li",
                disc:"Curator of HR & Recruting Course",
            },
            {
                rasm:"/Images/teacher6.png",
                name:"Kathryn Murphy",
                disc:"Analyst and Marketing specialist",
            },
            {
                rasm:"/Images/teacher7.png",
                name:"Brooklyn Simmons",
                disc:"Curator of Development Course",
            },
            {
                rasm:"/Images/teacher8.png",
                name:"Cody Fisher",
                disc:"UX Designer, Curator of Design Course",
            },
        ]
    )

  return (
    <div className='px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-44'>
        <div className='mb-10 lg:mb-16 text-center'>
            <Titlecenter title="Best tutors are all here" yozuv="Meet our team"/>
        </div>

        <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8'>
            {tutors.map((item, index) => (
                <div key={index} className='rounded-lg overflow-hidden'>
                    <div className='bg-[#FFCF2D] mb-4'>
                        <img 
                            className='w-full h-64 sm:h-72 lg:h-96 object-cover rounded-t-lg' 
                            src={item.rasm} 
                            alt={item.name} 
                        />
                    </div>
                    <div className='flex items-center flex-col text-center py-4'>
                        <p className='font-bold text-[#424551] text-lg sm:text-xl mb-1'>{item.name}</p>
                        <p className='text-[#787A80] text-sm sm:text-base px-4'>{item.disc}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}