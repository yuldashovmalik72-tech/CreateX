import React, { useState } from 'react'
import Titlecenter from '../../Components/Titlecenter'
import Buttonbtn from '../../Components/Buttonbtn'
import Button from '../../Components/Button'

export default function Homevent() {

  const [events, setEvents] = useState(
    [
      {
        day:"05",
        month: "August",
        time: "11:00-14:00",
        name: "Formation of the organizational structure of the company in the face of uncertainty",
        type: "Online master-class"
      },
      {
        day: "24",
        month: "July",
        time: "11:00-12:30",
        name: "Building a customer service department. Best Practices.",
        type: "Online lecture"
      },
      {
        day: "16",
        month: "July",
        time: "10:00-13:00",
        name: "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
        type: "Online workshop"
      },
    ]
  )

  return (
    <div className='flex flex-col justify-between gap-8 md:gap-12 w-full bg-no-repeat bg-cover bg-center backg py-10 md:py-16 lg:py-20 px-4 sm:px-8 md:px-12 lg:px-20 mb-20 lg:mb-32'>
      <div className='text-center'>
        <Titlecenter title="Our Events" yozuv="Lectures & workshops" />
      </div>

      <div className='max-w-7xl mx-auto w-full flex flex-col gap-6 md:gap-8'>
        {events.map((item, index) => (
          <div key={index} className='grid grid-cols-12 gap-6 md:gap-10 px-4 sm:px-6 py-6 sm:py-8 items-center rounded-lg bg-white shadow-lg'>
            <div className='col-span-12 sm:col-span-3 md:col-span-2 flex flex-row sm:flex-col justify-center sm:justify-start items-center sm:items-start gap-4 sm:gap-2'>
              <p className='text-[#FF3F3A] font-bold text-4xl sm:text-5xl'>{item.day}</p>
              <div className='flex flex-col justify-center gap-1 text-center sm:text-left'>
                <p className='text-lg sm:text-xl font-bold text-[#1E212C]'>{item.month}</p>
                <p className='text-[#787A80] text-xs sm:text-sm'>{item.time}</p>
              </div>
            </div>

            <div className='col-span-12 sm:col-span-7 md:col-span-8 flex flex-col items-start justify-center gap-2'>
              <h4 className='font-bold text-lg sm:text-xl text-[#1E212C] line-clamp-3'>{item.name}</h4>
              <p className='text-[#787A80] text-sm sm:text-base'>{item.type}</p>
            </div>

            <div className='col-span-12 sm:col-span-2 md:col-span-2 flex justify-center sm:justify-end'>
              <Buttonbtn manzil="/events" matn="view more" />
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-10 mt-8'>
        <p className='font-bold text-[#1E212C] text-2xl sm:text-3xl text-center'>Do you want more?</p>
        <Button manzil="/events" matn="Explore all events" />
      </div>
    </div>
  )
}