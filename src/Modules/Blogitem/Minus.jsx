import React from 'react'
import Homecorrect from '../../Components/Homecorrect'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

export default function Minus() {
  return (
    <div className='flex flex-col gap-4 sm:gap-6 mt-12'>
      <p className='text-[#424551] text-sm sm:text-base mb-4 sm:mb-6'>
        Mauris amet arcu nisl vel dictum tellus. Sed rhoncus, ut sed id ut erat mattis. Vitae mus blandit in neque amet non fringilla blandit:
      </p>

      <div className='flex flex-col gap-2 sm:gap-3'>
        <Homecorrect yoz="A fermentum in morbi pretium aliquam adipiscing donec tempus." />
        <Homecorrect yoz="Vulputate placerat amet pulvinar lorem nisl." />
        <Homecorrect yoz="Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed." />
        <Homecorrect yoz="Etiam duis lobortis in fames ultrices commodo nibh." />
      </div>

      <p className='text-[#424551] text-sm sm:text-base mb-6 sm:mb-14 leading-relaxed'>
        Enim, vel massa odio diam. Blandit massa gravida feugiat elementum id nec sed leo. Nisi in ornare lectus eget. Urna, risus, consectetur volutpat lorem purus. Velit aliquet nibh vitae maecenas. Consectetur neque ut aliquam eros, purus enim dignissim aenean vitae. Ultrices fames augue mattis tortor est justo, pharetra nibh risus. Facilisi at porttitor volutpat natoque proin amet, nulla. Vivamus ut lobortis sagittis curabitur tellus convallis eget netus vitae.
      </p>

      <div className='flex flex-col sm:flex-row sm:justify-between gap-4 sm:gap-0 items-start sm:items-center w-full'>
        <div className='flex flex-wrap gap-2 sm:gap-3 items-center'>
          <p className='text-[#1E212C] font-bold text-sm sm:text-base'>Tags:</p>
          <p className='px-4 py-3 rounded border text-[#787A80] font-bold text-xs sm:text-sm'>#learning</p>
          <p className='px-4 py-3 rounded border text-[#787A80] font-bold text-xs sm:text-sm'>#HR</p>
          <p className='px-4 py-3 rounded border text-[#787A80] font-bold text-xs sm:text-sm'>#self-development</p>
        </div>
        <div className='flex items-center gap-2'>
          <p className='text-xs sm:text-sm'>Share:</p>
          <FaFacebookF className='text-b sm:text-lg' />
          <FaInstagram className='text-xs sm:text-lg' />
          <FaLinkedinIn className='text-xs sm:text-lg' />
        </div>
      </div>
    </div>
  )
}
