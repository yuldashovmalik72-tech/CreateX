import React, { useState } from 'react'
import Titlecenter from '../Components/Titlecenter'
import { useForm } from 'react-hook-form'
import { FaFacebookF, FaGoogle, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { GoEye, GoEyeClosed } from 'react-icons/go'

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()
  const onSubmit = (data) => { console.log(data), reset() }
  const [showPassword, setShowPassword] = useState(true)
  const [IsPassword, setIsPassword] = useState(true)
  return (
    <div>
      <div className='flex justify-center items-center py-5'>
        {/* o'rab turuvchi quti */}
        <div className='border rounded-lg p-5 border-gray-400 gap-5 flex flex-col'>
          {/* sign up yozuvi */}
          <div className=' flex flex-col gap-6 items-center text-center justify-center'>
            <h1 className='text-[#1E212C] font-bold text-3xl text-center'>Sign up</h1>
            <p className='text-sm text-[#787A80] text-center max-w-[350px]'>Registration takes less than a minute but gives you full control over your studying.</p>
          </div>

          {/* inputlar joylashgan */}
          <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
            {/* name uchun input */}
            <div className='flex flex-col gap-2'>
              <label className='text-[#424551] text-lg' htmlFor="Email">Full Name</label>
              <input className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Your full name' name='text' {...register("name", { required: "Full Name kiritish kerak", })} />
              {errors.name && <span className='text-red-600 text-xs'>{errors.name.message}</span>}
            </div>

            {/* email uchun input */}
            <div className='flex flex-col gap-2'>
              <label className='text-[#424551] text-lg' htmlFor="Email">Email</label>
              <input className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Your working email' name='Email' {...register("email", { required: "Email kiritish kerak", pattern: { value: /^[^\s@]+@gmail\.com$/, message: "Faqat @gmail.com bilan tugaydigan email kiriting" } })} />
              {errors.email && <span className='text-red-600 text-xs'>{errors.email.message}</span>}
            </div>

            {/* password uchin input */}
            <div className='flex flex-col gap-2 relative'>
              <label className='text-[#424551] text-lg' htmlFor="Password">Password</label>
              <input type={showPassword ? "password" : "text"} className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Password' {...register("password", { required: "Parol kiritng" })} />
              {errors.password && <span className='text-red-600 text-xs'>Parol kiritishingiz kerak</span>}
              <button type='button' onClick={() => setShowPassword(!showPassword)} className='absolute right-4 top-12 text-gray-500'>
                {showPassword ? <GoEyeClosed className='text-xl text-orange-500' /> : <GoEye className='text-xl text-orange-500' />}
              </button>
            </div>

            {/*confirm password uchin input */}
            <div className='flex flex-col gap-2 relative'>
              <label className='text-[#424551] text-lg' htmlFor="Password">Confirm password</label>
              <input type={IsPassword ? "password" : "text"} className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Confirm Password' {...register("Password", { required: "Parolni qaytadan kiriting" })} />
              {errors.Password && <span className='text-red-600 text-xs'>{errors.Password.message}</span>}
              <button type='button' onClick={() => setIsPassword(!IsPassword)} className='absolute right-4 top-12 text-gray-500'>
                {IsPassword ? <GoEyeClosed className='text-xl text-orange-500' /> : <GoEye className='text-xl text-orange-500' />}
              </button>
            </div>

            {/* chekbox qism */}
              <div className='flex items-center gap-1 justify-start'>
                <input className='accent-red-500' type="checkbox" name='keeping' />
                <label className='text-[#424551] text-sm' htmlFor="keeping">Remember me</label>
              </div>
            {/* submit buttoni */}
            <div className='w-[400px]'>
              <button type='submit' className='w-full hover:cursor-pointer border-2 border-orange-500 hover:bg-none hover:text-orange-500 transition-transform duration-700 text-white lg:font-bold md:font-medium font-normal flex justify-center items-center lg:px-9 md:px-7 sm:px-6 px-5 lg:py-3 md:py-2.5 sm:py-2 py-2 rounded-md bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] lg:text-lg md:text-base sm:text-sm text-xs'>
                <a>Sign up</a>
              </button>
            </div>
          </form>

          {/* pastki qismlar */}
          <div className='flex items-center w-5/6 gap-1'>
            <p className='text-sm'>Already have an account?</p>
            <a className='text-sm text-red-500' href="/signin">Sign in</a>
          </div>
          <div className='w-full bg-[#E5E8ED] h-1 mb-5'></div>
          {/* ijtimoiy tarmoq */}
          <div className='flex flex-col items-center'>
            <p className='text-[#787A80] text-sm mb-1'>Or sign in with</p>
            <div className='flex items-center justify-center gap-4'>
              <a target='_blank' href="https://www.facebook.com"><FaFacebookF className='text-xl text-gray-400 hover:text-red-500 hover:cursor-pointer' /></a>
              <a target='_blank' href="https://www.google.com"><FaGoogle className='text-xl text-gray-400 hover:text-red-500 hover:cursor-pointer' /></a>
              <a target='_blank' href="https://x.com/"><FaTwitter className='text-xl text-gray-400 hover:text-red-500 hover:cursor-pointer' /></a>
              <a target='_blank' href="https://www.linkedin.com"><FaLinkedinIn className='text-xl text-gray-400 hover:text-red-500 hover:cursor-pointer' /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
