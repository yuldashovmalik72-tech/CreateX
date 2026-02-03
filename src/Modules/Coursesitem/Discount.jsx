import React from 'react'
import { useForm } from 'react-hook-form'

export default function Discount() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm()

    const onSubmit = (data) => {
        console.log(data)
        reset()
    }

    return (
        <div className='mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-12 md:py-16 lg:py-20'>
            <div className='backg w-full rounded-xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-md hover:shadow-lg transition'>
                <div className='w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-0 mb-6 sm:mb-8 md:mb-10'>
                    <p className='text-[#1E212C] font-black text-2xl sm:text-3xl md:text-4xl'>
                        20% discount for early birds!
                    </p>
                    <div className='flex items-center justify-center sm:justify-end gap-4 sm:gap-6 md:gap-8'>
                        <div className='text-center'>
                            <p className='text-[#1E212C] font-bold text-xl sm:text-2xl'>06</p>
                            <p className='text-[#1E212C] text-xs sm:text-sm'>Days</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-[#1E212C] font-bold text-xl sm:text-2xl'>18</p>
                            <p className='text-[#1E212C] text-xs sm:text-sm'>Hours</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-[#1E212C] font-bold text-xl sm:text-2xl'>24</p>
                            <p className='text-[#1E212C] text-xs sm:text-sm'>Mins</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-[#1E212C] font-bold text-xl sm:text-2xl'>12</p>
                            <p className='text-[#1E212C] text-xs sm:text-sm'>Sec</p>
                        </div>
                    </div>
                </div>

                <form className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-end' onSubmit={handleSubmit(onSubmit)}>
                    <div className='flex flex-col gap-1.5 sm:gap-2'>
                        <label className='text-[#424551] text-sm sm:text-base' htmlFor="Name">Full name</label>
                        <input className='pl-3 pr-4 py-2.5 sm:py-3 rounded-md focus:outline-none text-sm sm:text-base' placeholder='Your full name' {...register("Name", { required: "Name is required" })} />
                        {errors.Name && <span className='text-red-500 text-xs sm:text-sm mt-1'>{errors.Name.message}</span>}
                    </div>
                    <div className='flex flex-col gap-1.5 sm:gap-2'>
                        <label className='text-[#424551] text-sm sm:text-base' htmlFor="Email">Email</label>
                        <input className='pl-3 pr-4 py-2.5 sm:py-3 rounded-md focus:outline-none text-sm sm:text-base' placeholder='Your working email' {...register("Email", { required: "Email is required", pattern: { value: /^[^\s@]+@gmail\.com$/, message: "Email is invalid" } })} />
                        {errors.Email && <span className='text-red-500 text-xs sm:text-sm mt-1'>{errors.Email.message}</span>}
                    </div>
                    <div className='flex flex-col gap-1.5 sm:gap-2'>
                        <label className='text-[#424551] text-sm sm:text-base' htmlFor="Phone">Phone</label>
                        <input type="tel" className='pl-3 pr-4 py-2.5 sm:py-3 rounded-md focus:outline-none text-sm sm:text-base' placeholder='Your phone number' {...register("Phone", { required: "Phone is required" })} />
                        {errors.Phone && <span className='text-red-500 text-xs sm:text-sm mt-1'>{errors.Phone.message}</span>}
                    </div>
                    <div className='flex items-end sm:items-center'>
                        <button className='w-full sm:w-auto text-sm sm:text-base md:text-lg font-medium sm:font-semibold md:font-bold px-5 sm:px-6 md:px-8 lg:px-10 py-2.5 sm:py-3 rounded-md bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white hover:bg-transparent hover:text-orange-500 border-2 border-orange-500 transition-all duration-300 cursor-pointer'>
                            Join the course
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
