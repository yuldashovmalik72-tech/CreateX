import React from 'react'
import Title from '../../Components/Title'
import Homecorrect from '../../Components/Homecorrect'

export default function Eventwhom() {
    return (
        <div className='
            px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32
            py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32
            mb-12 sm:mb-16 md:mb-20 lg:mb-24 xl:mb-28 2xl:mb-32
            grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12
        '>
            <div className='
                lg:col-span-5 
                flex items-start lg:items-center 
                text-left lg:text-left
            '>
                <Title title="For whom?" yozuv="Who will benefit from the course:" />
            </div>

            <div className='
                lg:col-span-7 
                flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7
            '>
                <Homecorrect yoz="Specialists with more than 1 year of active work experience" />
                <Homecorrect yoz="Mobile app designers who want to improve their skills in solving business problems, creating and testing human-centered interfaces" />
                <Homecorrect yoz="Professional designers who want to feel more confident in UX" />
            </div>
        </div>
    )
}
