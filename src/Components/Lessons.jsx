import React, { useState } from 'react'

export default function Lessons({ dars, matn , content}) {
    const [open, setOpen] = useState(false)
    const [item, setItem] = useState(true)
    return (
        <div className='flex items-center '>
            <button onClick={() => setItem(!item)} className='text-orange-500 text-4xl'>{item ? "-" : "+"}</button>
            <p className='font-bold text-[#1E212C] text-xl'><span className='text-[#FF3F3A]'>Lesson {dars}.</span> {matn}</p>
            {open && (
                <p className='mt-4 ml-12 text-gray-600 leading-relaxed'>{content}</p>
            )}
        </div>
    )
}
