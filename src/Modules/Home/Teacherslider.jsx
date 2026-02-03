import React, { useState } from 'react'
import Title from '../../Components/Title'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import HomeTesmonial from './HomeTesmonial'
import Right from '../../Components/Right'
import Left from '../../Components/Left'

export default function Teacherslider() {

    const [humans, setHumans] = useState(
        [
            {
                rasm: "/Images/teacher3.png",
                name: "Dianne Russell",
                job: "Founder and CEO"
            },
            {
                rasm: "/Images/teacher1.png",
                name: "Jerome Bell",
                job: "Founder and Program Director"
            },
            {
                rasm: "/Images/teacher5.png",
                name: "Dianne Russell",
                job: "Marketer, Curator of Marketing Course"
            },
            {
                rasm: "/Images/teacher4.png",
                name: "Marvin McKinney",
                job: "PM, Curator of Management Course"
            },
        ]
    )

    return (
        <div className="px-4 sm:px-8 md:px-12 lg:px-20 bg-[url('src/assets/Images/Backg-gray.png')] bg-cover bg-no-repeat py-16 md:py-24 lg:py-40 mb-20 lg:mb-32">
            <div className='max-w-7xl mx-auto'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 lg:mb-12 gap-6'>
                    <Title title="Best tutors are all here" yozuv="Meet our team" />
                    <div className='flex justify-center items-center gap-4'>
                        <Left/>
                        <Right/>
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10'>
                    {humans.map((item, index) => (
                        <div key={index} className='flex flex-col'>
                            <div className='p-1 mb-4'>
                                <img 
                                    className='w-full h-auto aspect-[3/4] object-cover rounded-lg' 
                                    src={item.rasm} 
                                    alt={item.name} 
                                />
                            </div>
                            <div className='text-center px-2'>
                                <p className='text-lg sm:text-xl font-bold text-[#424551]'>{item.name}</p>
                                <p className='text-[#787A80] text-sm sm:text-base mt-1'>{item.job}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className='mt-20 lg:mt-32'>
                <HomeTesmonial/>
            </div>
        </div>
    )
}