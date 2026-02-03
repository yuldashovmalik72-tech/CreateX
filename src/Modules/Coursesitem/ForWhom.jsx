import React from 'react'
import Title from '../../Components/Title'
import Homecorrect from '../../Components/Homecorrect'

export default function ForWhom() {
  return (
    <div className='px-4 sm:px-8 md:px-12 lg:px-20 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12'>
      <div className='lg:col-span-5 flex items-center'>
        <Title title="For whom?" yozuv="Who will benefit from the course:" />
      </div>
      <div className='lg:col-span-7 flex flex-col gap-4 sm:gap-5'>
        <Homecorrect yoz="Specialists with more than 1 year of active work experience" />
        <Homecorrect yoz="Mobile app designers who want to improve their skills in solving business problems, creating and testing human-centered interfaces" />
        <Homecorrect yoz="Professional designers who want to feel more confident in UX" />
        <Homecorrect yoz="Specialists who would like to structure their knowledge, fill in the gaps" />
      </div>
    </div>
  )
}
