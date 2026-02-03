import React from 'react'
import Titlecenter from '../../Components/Titlecenter'
import Button from '../../Components/Button'
import { useForm } from 'react-hook-form'

export default function Homesubribe() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm()
    const onSubmit = (data) => {
        console.log(data)
        reset()
    }
    return (
        <div className="bg-[url('/Images/Subscribe.png')] bg-center bg-no-repeat bg-cover flex items-center justify-center px-4 sm:px-8 md:px-20 lg:px-32 xl:px-40 py-12 sm:py-20 md:py-32 lg:py-40 xl:py-60 w-full">
            <div className='flex items-center justify-center flex-col w-full max-w-5xl'>
                <div className='mb-8 sm:mb-12 lg:mb-16 text-center'>
                    <Titlecenter title="Don't miss anything" yozuv="Subscribe to the Createx School announcements" />
                </div>
                <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4 sm:px-0'>
                    <form className='flex items-center gap-5' onSubmit={handleSubmit(onSubmit)}>
                        <input
                            {...register("Email", { required: "Email is required", pattern: { value: /^[^\s@]+@gmail\.com$/, message: "Email is required" } })}
                            type="email"
                            placeholder='Your working email'
                            className='border border-white rounded w-full sm:w-80 md:w-96 h-11 sm:h-12 px-4 text-white placeholder:text-white/70 bg-transparent focus:outline-none'
                        />
                        <Button manzil="/signup" matn="Subscribe" />
                    </form>
                </div>
            </div>
        </div>
    )
}