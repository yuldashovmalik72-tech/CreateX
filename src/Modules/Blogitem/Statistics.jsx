import React from 'react'
import Minitext from './Minitext'
import Rasm from './Rasm'
import Blogmatnlar from './Blogmatnlar'
import Minus from './Minus'
import Author from './Author'
import Trending from './Trending'
import Tags from './Tags'

export default function Statistics() {
  return (
    <div className='mt-40 px-4 sm:px-10 lg:px-20'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-6'>
        <div className='md:col-span-8'>
          <Minitext />
          <Rasm />
          <Blogmatnlar />
          <Minus />
        </div>
        <div className='border md:col-span-4 p-2 flex flex-col justify-between h-3/5'>
          <Author />
          <Trending />
          <Tags/>
        </div>
      </div>
    </div>
  )
}
