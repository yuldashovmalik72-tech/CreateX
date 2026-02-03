import React from 'react'
import Title from '../../Components/Title'
import { useForm } from "react-hook-form"

export default function NewEvents() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    const onSubmit = (data) => {
        console.log(data)
        reset()
    }

    return (
        <div className='
            mb-16 sm:mb-20 md:mb-28 lg:mb-36 xl:mb-44
            px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20
            py-12 md:py-16 lg:py-20
        '>
            <div className='
                backg w-full rounded-xl
                p-6 sm:p-8 md:p-10 lg:p-12
                grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12
                shadow-md hover:shadow-lg transition
            '>
                <div className='lg:col-span-5 flex justify-center items-center'>
                    <img
                        className='w-full max-w-md h-auto object-contain rounded-lg'
                        src="/Images/yangiliklar.png"
                        alt="Newsletter"
                    />
                </div>

                <div className='lg:col-span-7 flex flex-col justify-between gap-6'>

                    <p className='text-[#1E212C] font-black
                                  text-2xl sm:text-3xl md:text-4xl lg:text-5xl
                                  leading-snug'>
                        Don’t want to miss the best events? <br className='hidden sm:block' />
                        Subscribe to our newsletter!
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <input
                                id="email"
                                type="email"
                                placeholder="Your working email"
                                className="h-12 sm:col-span-8 rounded-lg border border-[#D7DADD] px-4 outline-none focus:border-[#FF3F3A] focus:ring-1 focus:ring-[#FF3F3A] transition"
                                {...register("email", { required: "Email kiriting" })}
                            />

                            <button
                                type="submit"
                                className="h-12 sm:col-span-4 rounded-lg
                                           bg-gradient-to-r from-[#FF3F3A] to-[#F75E05]
                                           text-white font-semibold text-base sm:text-lg
                                           hover:opacity-90 transition">
                                Subscribe
                            </button>
                        </div>

                        {errors.email && (
                            <span className="text-red-500 text-xs sm:text-sm block mt-1">
                                {errors.email.message}
                            </span>
                        )}

                        <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 mt-5'>
                            <input
                                type="checkbox"
                                className='w-5 h-5 cursor-pointer accent-[#FF3F3A]'
                            />
                            <p className='text-[#424551] text-sm sm:text-base'>
                                I agree to receive communications from Createx Online School
                            </p>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    )
}
