import React from 'react'
import { useForm } from 'react-hook-form'
import Title from '../../Components/Title'

export default function Eventsubcribe() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm()

    const onSubmit = (data) => {
        console.log(data)
        reset()
    }

    return (
        <section
            className='px-4 sm:px-6 md:px-10 lg:px-20
                 py-10 sm:py-14 lg:py-20
                 mb-24 sm:mb-32 lg:mb-36'
        >
            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
                <div className='lg:col-span-6 flex justify-center'>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className='w-full max-w-xl flex flex-col gap-5'
                    >
                        <Title title="Don’t miss the event" yozuv="Leave a request" />

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="fullname" className='text-sm font-medium text-gray-800'>
                                Full Name
                            </label>
                            <input
                                id="fullname"
                                placeholder="Your full name"
                                className='h-11 w-full rounded border border-[#D7DADD] px-4
                           outline-none focus:border-[#FF3F3A]'
                                {...register('fullname', { required: 'Full name kiriting' })}
                            />
                            {errors.fullname && (
                                <span className='text-red-500 text-xs'>
                                    {errors.fullname.message}
                                </span>
                            )}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="email" className='text-sm font-medium text-gray-800'>
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Your working email"
                                className='h-11 w-full rounded border border-[#D7DADD] px-4
                           outline-none focus:border-[#FF3F3A]'
                                {...register('email', { required: 'Email kiriting' })}
                            />
                            {errors.email && (
                                <span className='text-red-500 text-xs'>
                                    {errors.email.message}
                                </span>
                            )}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="phone" className='text-sm font-medium text-gray-800'>
                                Phone
                            </label>
                            <input
                                id="phone"
                                type="tel"
                                placeholder="Your phone number"
                                className='h-11 w-full rounded border border-[#D7DADD] px-4
                           outline-none focus:border-[#FF3F3A]'
                                {...register('phone', { required: 'Telefon raqam kiriting' })}
                            />
                            {errors.phone && (
                                <span className='text-red-500 text-xs'>
                                    {errors.phone.message}
                                </span>
                            )}
                        </div>

                        <button
                            type="submit"
                            className='mt-4 h-12 w-full rounded
                         bg-gradient-to-r from-[#FF3F3A] to-[#F75E05]
                         text-white font-semibold
                         text-sm sm:text-base lg:text-lg
                         hover:opacity-90 transition'
                        >
                            Join the course
                        </button>

                        <p className='text-[#424551] text-xs sm:text-sm md:text-base'>
                            * You will receive a link to the online lecture in an email after registration.
                        </p>
                    </form>
                </div>
                <div className='lg:col-span-6 flex justify-center'>
                    <img
                        src="/Images/subcribe-bola.png"
                        alt="Subscribe illustration"
                        className='w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full
                       h-auto object-contain'
                    />
                </div>

            </div>
        </section>
    )
}
