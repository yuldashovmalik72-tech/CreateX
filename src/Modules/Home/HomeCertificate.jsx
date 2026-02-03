import React from 'react'
import Title from '../../Components/Title'

export default function HomeCertificate() {
  return (
    <div>
      <div className='px-4 sm:px-8 md:px-12 lg:px-20 py-8 md:py-12 lg:py-16'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-20'>
          <div className='w-full lg:w-1/2 text-center lg:text-left'>
            <div className='mb-8 md:mb-12'>
              <Title title="Createx Certificate" yozuv="Your expertise will be confirmed" />
            </div>
            <p className='text-[#424551] text-sm md:text-base mb-8 md:mb-10'>
              We are accredited by international professional organizations and institutes:
            </p>
            <div className='flex flex-wrap justify-center lg:justify-start items-center gap-6 md:gap-10'>
              <div className='w-28 sm:w-32 md:w-36 h-24 sm:h-28 md:h-32 flex items-center justify-center bg-white rounded'>
                <img className='max-w-full max-h-full object-contain' src="/Images/delmar.png" alt="Delmar accreditation" />
              </div>
              <div className='w-28 sm:w-32 md:w-36 h-24 sm:h-28 md:h-32 flex items-center justify-center bg-white rounded'>
                <img className='max-w-full max-h-full object-contain' src="/Images/sentinal.png" alt="Sentinal accreditation" />
              </div>
              <div className='w-28 sm:w-32 md:w-36 h-24 sm:h-28 md:h-32 flex items-center justify-center bg-white rounded'>
                <img className='max-w-full max-h-full object-contain' src="/Images/national.png" alt="National accreditation" />
              </div>
            </div>
          </div>
          <div className='w-full lg:w-1/2 max-w-lg'>
            <div className='shadow-lg border border-[#E5E8ED] rounded-lg overflow-hidden'>
              <img
                className='w-full h-auto rounded-lg object-cover'
                src="/Images/certificate.jpg"
                alt="Createx Certificate example"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}