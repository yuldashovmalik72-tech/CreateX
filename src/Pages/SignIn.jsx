import React, { useState } from 'react'
import Titlecenter from '../Components/Titlecenter'
import { useForm } from 'react-hook-form'
import { FaFacebookF, FaGoogle, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { GoEye, GoEyeClosed } from 'react-icons/go'

export default function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()
  const onSubmit = (data) => { console.log(data), reset() }
  const [showPassword, setShowpassword] = useState(true)
  return (
    <div>
      <div className='flex justify-center items-center py-5'>
      {/* o'rab turuvchi quti */}
      <div className='border rounded-lg px-8 py-6 border-gray-400 gap-8 flex flex-col'>
        {/* sign in yozuvi */}
        <div className='mb-7 flex flex-col gap-7 items-center'>
          <h1 className='text-[#1E212C] font-bold text-3xl'>Sign in</h1>
          <p className='text-sm text-[#787A80] max-w-[350px] text-center'>Sign in to your account using email and password provided during registration.</p>
        </div>

        {/* inputlar joylashgan */}
        <form className='flex flex-col gap-5 items-center' onSubmit={handleSubmit(onSubmit)}>
          {/* email uchun input */}
          <div className='flex flex-col gap-2'>
            <label className='text-[#424551] text-lg' htmlFor="Email">Email</label>
            <input className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Your working email' name='Email' {...register("email", { required: "Email kiritish kerak", pattern: { value: /^[^\s@]+@gmail\.com$/, message: "Faqat @gmail.com bilan tugaydigan email kiriting" } })} />
            {errors.email && <span className='text-red-600 text-xs'>{errors.email.message}</span>}
          </div>

          {/* password uchin input */}
          <div className='flex flex-col gap-2 relative'>
            <label className='text-[#424551] text-lg' htmlFor="Password">Password</label>
            <input type={showPassword ? "password" : "text"} className='border border-gray-400 p-2 w-[400px] focus:outline-none rounded' placeholder='Password' {...register("password", { required: true })} />
            {errors.password && <span className='text-red-600 text-xs'>Parol kiritishingiz kerak</span>}
            <button type='button' onClick={() => setShowpassword(!showPassword)} className='absolute right-4 top-12 text-gray-500'>
              {showPassword ? <GoEyeClosed  className='text-xl text-orange-500'/> : <GoEye className='text-xl text-orange-500'/>}
            </button>
          </div>
          {/* chekbox qism */}
          <div className='flex items-center justify-between w-full p-1'>
            <div className='flex items-center gap-1'>
              <input className='accent-red-500' type="checkbox" name='keeping' />
              <label className='text-[#424551] text-sm' htmlFor="keeping">Keep me signed in</label>
            </div>
            <a href="#" className='text-[#FF3F3A] text-sm'>Forgot password</a>
          </div>
          {/* submit buttoni */}
          <div className='w-[400px]'>
            <button type='submit' className='w-full hover:cursor-pointer border-2 border-orange-500 hover:bg-none hover:text-orange-500 transition-transform duration-700 text-white lg:font-bold md:font-medium font-normal flex justify-center items-center lg:px-9 md:px-7 sm:px-6 px-5 lg:py-3 md:py-2.5 sm:py-2 py-2 rounded-md bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] lg:text-lg md:text-base sm:text-sm text-xs'>
              <a>Sign in</a>
            </button>
          </div>
        </form>

        {/* pastki qismlar */}
        <div className='flex items-center w-4/5 gap-1 ml-10'>
          <p className='text-sm'>Don't have an account?</p>
          <a className='text-sm text-red-500' href="/signup">Sign up</a>
        </div>
        <div className='w-full bg-[#E5E8ED] h-1 mb-5'></div>
        <div className='flex flex-col items-center'>
          {/* ijtimoi tarmoq */}
          <p className='text-[#787A80] text-sm mb-1'>Or sign up with</p>
          <div className='flex items-center justify-center gap-4'>
            <a target='_blank' href="https://www.facebook.com"><FaFacebookF  className='text-xl text-gray-400 hover:text-red-500 hover:cursor-pointer' /></a>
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
