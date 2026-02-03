import React from 'react'
import Title from '../../Components/Title'
import Homecorrect from '../../Components/Homecorrect'
import Button from '../../Components/Button'

export default function AboutHome() {
  return (
    <div>
      <div className='w-full px-4 sm:px-8 md:px-12 lg:px-20 py-10 mb-48'>
        <div className='flex flex-col lg:flex-row gap-10 justify-center items-center max-w-7xl mx-auto'>
          <div className='w-full lg:w-1/2 rounded'>
            <img className='rounded w-full h-auto object-cover' src="/Images/home-about.png" alt="About us" />
          </div>
          <div className='w-full lg:w-1/2 flex flex-col justify-between'>
            <Title title="Who we are" yozuv="Why Createx?" />
            <div className='my-8 md:my-12 lg:my-20'>
              <Homecorrect yoz="A fermentum in morbi pretium aliquam adipiscing donec tempus." />
              <Homecorrect yoz="Vulputate placerat amet pulvinar lorem nisl." />
              <Homecorrect yoz="Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed." />
              <Homecorrect yoz="Etiam duis lobortis in fames ultrices commodo nibh." />
              <Homecorrect yoz="Tincidunt sagittis neque sem ac eget." />
              <Homecorrect yoz="Ultricies amet justo et eget quisque purus vulputate dapibus tortor." />
            </div>
            <div>
              <Button manzil="/about" matn="More about us" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}