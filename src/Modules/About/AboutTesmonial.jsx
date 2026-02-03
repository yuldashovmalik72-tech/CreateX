import React from 'react'
import HomeTesmonial from '../Home/HomeTesmonial'
import AboutJobs from './AboutJobs'

export default function AboutTesmonial() {
  return (
    <div className="bg-[url('/Images/Backg-gray.png')] bg-cover bg-no-repeat px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-20 lg:py-24 mb-20 lg:mb-44">
        <div className='max-w-7xl mx-auto mb-20 lg:mb-44'>
            <HomeTesmonial/>
        </div>
        
        <div className='flex items-center justify-center w-full'>
            <div className='w-full max-w-7xl'>
                <AboutJobs/>
            </div>
        </div>
    </div>
  )
}