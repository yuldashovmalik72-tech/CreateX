import React from 'react'
import Royhat from '../Modules/Courses/Royhat'
import HomeTesmonial from '../Modules/Home/HomeTesmonial'
import HomeCertificate from '../Modules/Home/HomeCertificate'
import Homesubribe from '../Modules/Home/Homesubribe'

export default function Courses() {
  return (
    <div className='pt-44'>
      <Royhat />
      <div className='p-2 bg-[#F4F5F6]'>
        <HomeTesmonial />
      </div>
      <HomeCertificate/>
      <Homesubribe/>
    </div>
  )
}
