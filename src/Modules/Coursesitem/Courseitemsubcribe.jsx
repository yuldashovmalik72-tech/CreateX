import React from 'react'
import { useForm } from 'react-hook-form'

export default function Courseitemsubcribe() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    reset()
  }

  return (
    <div className='bg-transparent grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12'>

      <div className='hidden lg:flex lg:col-span-6 justify-center'>
        <img
          className='w-full max-w-md xl:max-w-lg h-auto object-contain'
          src="/Images/home-kirish-rasm.png"
          alt="Course subscribe"
        />
      </div>

      <form
        className="lg:col-span-6 flex flex-col gap-5 w-full max-w-xl mx-auto"
        onSubmit={handleSubmit(onSubmit)}
      >

        <div className="flex flex-col gap-2">
          <label htmlFor="fullname" className="text-sm font-medium text-gray-800">
            Full Name
          </label>
          <input
            id="fullname"
            placeholder="Your full name"
            className="h-11 w-full rounded border border-[#D7DADD] px-4 outline-none focus:border-[#FF3F3A]"
            {...register("fullname", { required: "Full name kiriting" })}
          />
          {errors.fullname && <span className="text-red-500 text-xs">{errors.fullname.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-800">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Your working email"
            className="h-11 w-full rounded border border-[#D7DADD] px-4 outline-none focus:border-[#FF3F3A]"
            {...register("email", { required: "Email kiriting" })}
          />
          {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium text-gray-800">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="Your phone number"
            className="h-11 w-full rounded border border-[#D7DADD] px-4 outline-none focus:border-[#FF3F3A]"
            {...register("phone", { required: "Telefon raqam kiriting" })}
          />
          {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
        </div>

        <button
          type="submit"
          className="mt-4 h-12 w-full rounded bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-semibold text-base sm:text-lg hover:opacity-90 transition"
        >
          Join the course
        </button>

      </form>
    </div>
  )
}
