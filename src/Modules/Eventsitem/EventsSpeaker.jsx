import React from 'react'
import Title from "../../Components/Title";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa6";

export default function EventsSpeaker() {
    return (
        <section
            className='mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48
                 px-4 sm:px-6 md:px-10 lg:px-20
                 py-12 lg:py-20'
        >
            <div className='max-w-7xl mx-auto'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center'>

                    <div className='lg:col-span-6 flex justify-center'>
                        <img
                            src="/Images/teacher5.png"
                            alt="Course Curator"
                            className='w-full max-w-sm sm:max-w-md lg:max-w-none
                         aspect-[4/3] lg:aspect-auto
                         object-cover rounded-lg'
                        />
                    </div>

                    <div className='lg:col-span-6 flex flex-col gap-4 sm:gap-5 lg:gap-7'>
                        <div>
                            <Title title="Speaker" yozuv="Kathryn Murphy" />
                            <p className='text-[#787A80] text-sm sm:text-base lg:text-xl mt-3 sm:mt-4'>
                                Analyst and Marketing specialist in IT company
                            </p>
                        </div>

                        <p
                            className='text-[#424551] max-w-xl
                         text-sm sm:text-base lg:text-[17px]
                         leading-relaxed'
                        >
                            Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur venenatis,
                            vulputate venenatis fermentum ante. Nisl, amet id semper semper quis commodo, consequat.
                            Massa rhoncus sit morbi odio. Sit maecenas nibh consectetur vel diam. Sem vulputate molestie
                            laoreet at massa sed pharetra. Ac commodo platea id habitasse proin. Nullam sit nec ipsum
                            posuere non. Nam vel aliquam tristique sollicitudin interdum quam.
                        </p>

                        <div className='flex flex-wrap items-center gap-4 sm:gap-6'>
                            <img className='h-6 sm:h-7 object-contain' src="/Images/Del Mar.png" alt="Del Mar" />
                            <img className='h-6 sm:h-7 object-contain' src="/Images/Sentinall.png" alt="Sentinall" />
                            <img className='h-6 sm:h-7 object-contain' src="/Images/NationalHealth.png" alt="National Health" />
                        </div>

                        <div className='flex items-center gap-4 mt-2 sm:mt-4'>
                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                                <FaFacebookF className='text-lg sm:text-xl lg:text-2xl text-[#424551] hover:text-orange-500 transition-colors' />
                            </a>
                            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                                <FaInstagram className='text-lg sm:text-xl lg:text-2xl text-[#424551] hover:text-orange-500 transition-colors' />
                            </a>
                            <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                                <FaTwitter className='text-lg sm:text-xl lg:text-2xl text-[#424551] hover:text-orange-500 transition-colors' />
                            </a>
                            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                                <FaLinkedinIn className='text-lg sm:text-xl lg:text-2xl text-[#424551] hover:text-orange-500 transition-colors' />
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
