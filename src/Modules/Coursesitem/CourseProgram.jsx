import React from 'react'
import Title from '../../Components/Title'
import Lessons from '../../Components/Lessons'

export default function CourseProgram() {
    return (
        <div className='mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48 px-4 sm:px-8 md:px-12 lg:px-20 py-12 lg:py-20 grid grid-cols-12 gap-5'>
            
            <div className='col-span-12 lg:col-span-6 flex flex-col gap-16'>
                <div>
                    <Title title="Course program" yozuv="What will you learn" />
                </div>
                <div className='flex flex-col gap-4'>
                    <Lessons dars={1} matn="Aliquet lectus urna viverra in odio." content="Nulla amet, sagittis potenti rhoncus sit. Elit lectus nec pulvinar aliquet donec enim, ornare. Lacus facilisi curabitur turpis varius mauris. Nisi, tempus risus, odio mi suscipit sed. Curabitur faucibus porttitor quis sem lacus, arcu feugiat facilisis. Commodo nunc orci vitae accumsan id." />
                    <Lessons dars={2} matn="Orci commodo, viverra orci mollis ut euismod." />
                    <Lessons dars={3} matn="Sagittis vitae facilisi rutrum amet mauris quisque vel." />
                    <Lessons dars={4} matn="In id dolor quis nunc, urna hendrerit pharetra." />
                    <Lessons dars={5} matn="Est, ut tempus id rutrum facilisi." />
                    <Lessons dars={6} matn="Amet nec in pellentesque." />
                    <Lessons dars={7} matn="Massa vel arcu mauris, id vel rhoncus mattis quis." />
                    <Lessons dars={8} matn="Neque, cursus sapien nullam id." />
                </div>
            </div>
            
            <div className='col-span-12 lg:col-span-6 flex items-center justify-center mt-8 lg:mt-0'>
                <img src="/Images/courseitem-1.png" alt="Course illustration" className='w-full h-auto object-contain' />
            </div>
        </div>
    )
}
