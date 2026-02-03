import React from 'react'
import HomeTesmonial from '../Home/HomeTesmonial'
import Courseitemsubcribe from './Courseitemsubcribe'

export default function CourseItemTesmonial() {
    return (
        <div className='bg-[url(/Images/Backg-gray.png)] px-4 sm:px-8 md:px-12 lg:px-20 py-10'>
            
            <div className='max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-12 flex flex-col gap-16'>
                <HomeTesmonial />
            </div>
            
            <div className='max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-12 flex flex-col gap-16'>
                <Courseitemsubcribe />
            </div>
            
        </div>
    )
}
