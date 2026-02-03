import React from 'react'
import Title from '../../Components/Title'
import { useForm } from 'react-hook-form'

export default function Drop() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()
    const onSubmit = (data) => { console.log(data), reset() }
    return (
        <div className='mx-20 grid grid-cols-12 gap-14 mb-40'>
            <div className='col-span-5 flex justify-center items-center'><img className='w-full h-full' src="/Images/course-image.png" alt="" /></div>
            <div className='col-span-7 flex flex-col gap-11 justify-between'>
                <Title title="Any questions?" yozuv="Drop us a line" />
                <form className='grid grid-cols-12 gap-5' onSubmit={handleSubmit(onSubmit)}>
                    <div className='col-span-6 grid grid-cols-6'>
                        <label htmlFor="FirstName" className='text-[#424551] text-lg col-span-6 mb-2'>First Name*</label>
                        <input className='col-span-6 h-12 rounded outline-none border border-[#D7DADD] px-3 py-1' placeholder='Your first name' type="text" {...register("FistName" , { requied: "First Name is required"})} />
                        {errors.FirstName && <span className='text-red-500 text-xs'>{errors.FirstName.message}</span> }
                    </div>
                    <div className='col-span-6 grid grid-cols-6'>
                        <label htmlFor="LastName" className='text-[#424551] text-lg col-span-6 mb-2'>Last Name*</label>
                        <input className='col-span-6 h-12 rounded outline-none border border-[#D7DADD] px-3 py-1' placeholder='Your last name' type="text" {...register("LastName" , {required: "Last Name is required"})}/>
                        {errors.LastName && <span className='text-red-500 text-xs'>{errors.LastName.message}</span> }
                    </div>
                    <div className='col-span-6 grid grid-cols-6'>
                        <label htmlFor="Email" className='text-[#424551] text-lg col-span-6 mb-2'>Email*</label>
                        <input className='col-span-6 h-12 rounded outline-none border border-[#D7DADD] px-3 py-1' placeholder='Your working email' type="email" {...register("Email" ,{required:"Email is required" , pattern: {value: /^[^\s@]+@gmail\.com$/ , message: "Email is required"} } )}/>
                        {errors.Email && <span className='text-red-500 text-xs'>{errors.Email.message}</span> }
                    </div>
                    <div className='col-span-6 grid grid-cols-6'>
                        <label htmlFor="Phone" className='text-[#424551] text-lg col-span-6 mb-2'>Phone*</label>
                        <input className='col-span-6 h-12 rounded outline-none border border-[#D7DADD] px-3 py-1' placeholder='Your phone number' type="tel" {...register("Phone" , {required: "Phone is required"})}/>
                        {errors.Phone && <span className='text-red-500 text-xs'>{errors.Phone.message}</span> }
                    </div>
                    <div className='col-span-12 grid grid-cols-6 mb-12'>
                        <label htmlFor="Message" className='text-[#424551] text-lg col-span-6 mb-2'>Message</label>
                        <textarea className='h-36 col-span-6 border border-[#D7DADD] rounded px-3 py-1 focus:outline-none' placeholder='Your message' {...register("Message")}></textarea>
                    </div>
                    <div className='col-span-12 grid grid-cols-6 gap-5 items-center'>
                        <div className='flex items-center gap-2 col-span-3'>
                            <input className='w-5 h-5 text-[#FF3F3A] bg-[#FF3F3A] border-2 border-[#FF3F3A] rounded focus:ring-0 focus:ring-[#FF3F3A] cursor-pointer accent-[#FF3F3A]' type="checkbox" />
                            <p className='text-[#424551] '>I agree to receive communications from <br />Createx Online School</p>
                        </div>
                        <div className='col-span-3'>
                            <button
                                type='submit'
                                className='w-full h-12 bg-gradient-to-tr from-[#FF3F3A] to-[#F75E05] text-white font-bold text-xl rounded-sm border border-[#F75E05] hover:bg-none hover:text-[#F75E05] transition-opacity flex items-center justify-center'>Send message
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
