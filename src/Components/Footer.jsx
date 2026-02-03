import React from 'react'
import { useForm } from 'react-hook-form'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaLongArrowAltRight, FaRegHeart, FaTelegramPlane, FaTwitter, FaYoutube } from 'react-icons/fa'
import { FiSmartphone } from 'react-icons/fi'
import { MdOutlineEmail } from 'react-icons/md'

export default function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => { console.log(data), reset() }
  return (
    <div className='w-full bg-[#1E212C] flex flex-col justify-between'>
      <div className='px-6 sm:px-10 md:px-16 lg:px-20 flex flex-col lg:flex-row lg:flex-wrap justify-between items-start w-full py-12 md:py-16 lg:py-20 gap-12 lg:gap-20'>
        <div className='flex flex-col gap-6 max-w-md lg:max-w-none'>
          <img className='w-40 lg:w-32 h-5' src="/Images/white.png" alt="" />
          <p className='text-white opacity-60 text-sm md:text-base'>Createx Online School is a leader in online studying. <br className='hidden sm:block' />We have lots of courses and programs from the main <br className='hidden sm:block' />market experts. We provide relevant approaches <br className='hidden sm:block' />to online learning, internships and employment in the <br className='hidden sm:block' />largest companies in the country. </p>
          <div className='flex items-center gap-5'>
            <a target='_blank' href="https://www.facebook.com"><FaFacebookF className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
            <a target='_blank' href="https://x.com"><FaTwitter className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
            <a target='_blank' href="https://www.youtube.com"><FaYoutube className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
            <a target='_blank' href="https://www.telegram.com"><FaTelegramPlane className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
            <a target='_blank' href="https://www.instagram.com"><FaInstagram className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
            <a target='_blank' href="https://www.linkedin.com"><FaLinkedinIn className='text-2xl text-white opacity-60 hover:opacity-100' /></a>
          </div>
        </div>
        <div className='min-w-[160px]'>
          <p className='text-white font-bold uppercase mb-3 text-lg md:text-xl'>SITE MAP</p>
          <ul className='flex flex-col gap-2 text-white text-sm md:text-base'>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/about">About Us</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">Courses</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/events">Events</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/blog">Blog</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/contacts">Contacts</a></li>
          </ul>
        </div>
        <div className='min-w-[160px]'>
          <p className='text-white font-bold uppercase mb-3 text-lg md:text-xl'>COURSES</p>
          <ul className='flex flex-col gap-2 text-white text-sm md:text-base'>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">Marketing</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">Management</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">HR & Recruting</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">Design</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100' href="/courses">Development</a></li>
          </ul>
        </div>
        <div className='min-w-[160px]'>
          <p className='text-white font-bold uppercase mb-3 text-lg md:text-xl'>CONTACT US</p>
          <ul className='flex flex-col gap-3 text-white text-sm md:text-base'>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100 flex gap-2 items-center' href="/contacts"><FiSmartphone className='text-lg' /> (405) 555-0128</a></li>
            <li><a className='text-white opacity-60 hover:cursor-pointer hover:opacity-100 flex gap-2 items-center' href="/contacts"><MdOutlineEmail className='text-lg' /> hello@createx.com</a></li>
          </ul>
        </div>
        <div className='w-full lg:w-[280px] xl:w-[360px] flex-shrink-0'>
          <p className='text-white font-bold uppercase mb-4 text-lg md:text-xl'>SIGN UP TO OUR NEWSLETTER</p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative mb-4 w-full">
            <input type="email" placeholder="Email address" {...register("Email")} className="  w-full  rounded  bg-white bg-opacity-15  outline-none px-4 py-3 pr-12 text-white placeholder-white placeholder-opacity-60" />
            <button type="submit" className=" absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-white hover:opacity-80">
              <FaLongArrowAltRight className="text-2xl" />
            </button>
          </form>

          <p className='text-xs md:text-sm text-white opacity-60'>*Subscribe to our newsletter to receive communications and early updates from Createx SEO Agency.</p>
        </div>
      </div>
      <div className='w-full flex flex-col sm:flex-row items-center justify-between px-6 sm:px-10 md:px-16 lg:px-32 bg-white bg-opacity-5 py-6 gap-4'>
        <p className='text-white text-xs sm:text-sm font-medium text-center sm:text-left flex items-center'>© All rights reserved. Made with <FaRegHeart className='text-red-700 mx-1 text-lg' /> by Createx Studio</p>
        <div><button><a className='font-bold text-white text-sm sm:text-base' href="/">GO TO TOP</a></button></div>
      </div>
    </div>
  )
}