import React from 'react'
import { useForm } from 'react-hook-form'

export default function NewBlogs() {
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
        <section className='w-full pt-12 sm:pt-16 lg:pt-20 px-4 sm:px-6 md:px-10 lg:px-20'>
            <div className='max-w-7xl mx-auto mb-20 lg:mb-40'>
                <div className='bg-[url(/Images/Backg-gray.png)] bg-cover bg-center rounded-xl p-6 sm:p-8 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12'>

                    <div className='lg:col-span-5 flex justify-center items-center'>
                        <img
                            src="/Images/blog-bg.png"
                            alt="Newsletter"
                            className='w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain'
                        />
                    </div>

                    <div className='lg:col-span-7 flex flex-col justify-between gap-6'>
                        <p className='text-[#1E212C] font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug'>
                            Don’t want to miss the best events?
                            <br className='hidden sm:block' />
                            Subscribe to our newsletter!
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
                            <div className='grid grid-cols-1 sm:grid-cols-12 gap-3'>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Your working email"
                                    className='h-12 sm:col-span-8 rounded border border-[#D7DADD] px-4 text-sm sm:text-base outline-none focus:border-[#FF3F3A]'
                                    {...register('email', { required: 'Email kiriting' })}
                                />

                                <button
                                    type="submit"
                                    className='h-12 sm:col-span-4 rounded bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-semibold text-sm sm:text-base lg:text-lg hover:opacity-90 transition'
                                >
                                    Subscribe
                                </button>
                            </div>

                            {errors.email && (
                                <span className='text-red-500 text-xs mt-1 block'>
                                    {errors.email.message}
                                </span>
                            )}

                            <div className='flex items-start gap-2 mt-5'>
                                <input
                                    type="checkbox"
                                    className='w-4 h-4 sm:w-5 sm:h-5 cursor-pointer accent-[#FF3F3A]'
                                />
                                <p className='text-[#424551] text-xs sm:text-sm md:text-base'>
                                    I agree to receive communications from Createx Online School
                                </p>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}
