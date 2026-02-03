import React from 'react'
import { FiSmartphone } from 'react-icons/fi'
import { PiChatsCircle } from 'react-icons/pi'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaTwitter, FaYoutube } from 'react-icons/fa'
import Title from '../../Components/Title'

export default function Info() {
    return (
        <div className='px-20 mb-44'>
            <div className='grid grid-cols-12 gap-14 mt-28'>
                <div className='col-span-5 flex flex-col gap-16'>
                    <Title title="Contact info" yozuv="Get in touch" />
                    <div className='flex flex-col gap-7'>
                        <div className='flex items-center gap-3'>
                            <PiChatsCircle className='text-xl text-[#FF3F3A]' />
                            <div>
                                <h4 className='text-[#787A80] font-bold text-sm'>Talk to us:</h4>
                                <p className='text-lg text-[#1E212C]'>hello@createx.com</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-3'>
                            <FiSmartphone className='text-xl text-[#FF3F3A]' />
                            <div>
                                <h4 className='text-[#787A80] font-bold text-sm'>Call us:</h4>
                                <p className='text-lg text-[#1E212C]'>(405) 555-0128</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-3'>
                            <FiSmartphone className='text-xl text-[#FF3F3A]' />
                            <div>
                                <h4 className='text-[#787A80] font-bold text-sm'>Address:</h4>
                                <p className='text-lg text-[#1E212C]'>2464 Royal Ln. Mesa, New Jersey 45463, USA</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-[#1E212C] font-bold mb-7'>Follow us:</p>
                        <div className='flex items-center gap-8 justify-start'>
                            <FaFacebookF className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                            <FaTwitter className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                            <FaYoutube className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                            <FaTelegramPlane className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                            <FaInstagram className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                            <FaLinkedinIn className='text-2xl text-[#787A80] opacity-60 hover:opacity-100' />
                        </div>
                    </div>
                </div>
                <div className="col-span-7 w-full h-full aspect-video mt-8 rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-74.006!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a1234567890%3A0xabcde1234567890!2s2464%20Royal%20Ln%2C%20Mesa%2C%20NJ%2008642!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus"
                        className="w-full h-full border-0"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Bizning joylashuvimiz"
                    ></iframe>
                </div>
            </div>
        </div>
    )
}
