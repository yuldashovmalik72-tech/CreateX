import React from "react";
import Title from "../../Components/Title";
import { CiStar, CiUser } from "react-icons/ci";
import { FaBehance, FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { IoPlayCircleOutline } from "react-icons/io5";

export default function Curator() {
    return (
        <div className="mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48 px-4 sm:px-8 md:px-12 lg:px-20 py-12 lg:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-0">
                <div className="md:col-span-6 p-3 sm:p-4 md:p-8 lg:p-14 flex items-center justify-center order-1 md:order-1">
                    <img
                        className="w-full h-auto aspect-[4/3] md:aspect-auto object-cover bg-yellow-400 rounded-lg"
                        src="/Images/teacher8.png"
                        alt="Course Curator"
                    />
                </div>
                <div className="md:col-span-6 p-3 sm:p-4 md:p-8 lg:p-14 flex flex-col justify-center gap-4 md:gap-6 lg:gap-8 order-2 md:order-2">
                    <div>
                        <Title title="course curator" yozuv="CODY FISHER" />
                        <p className="text-[#787A80] text-lg sm:text-xl mt-3 sm:mt-4">
                            Senior UX designer in IT Product Company
                        </p>
                    </div>
                    <div className="flex flex-col gap-1 sm:gap-2">
                        <div className="flex items-center gap-2">
                            <CiStar className="text-orange-500 text-2xl" />
                            <p className="text-[#424551] font-bold">4.9 rate</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <IoPlayCircleOutline className="text-orange-500 text-2xl" />
                            <p className="text-[#424551] font-bold">4 courses</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <CiUser className="text-orange-500 text-2xl" />
                            <p className="text-[#424551] font-bold">350 students</p>
                        </div>
                    </div>
                    <p className="text-[#424551] max-w-[500px] text-base sm:text-[17px] leading-relaxed">
                        Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur venenatis, vulputate venenatis fermentum ante. Nisl, amet id semper semper quis commodo, consequat. Massa rhoncus sit morbi odio. Sit maecenas nibh consectetur vel diam. Sem vulputate molestie laoreet at massa sed pharetra. Ac commodo platea id habitasse proin. Nullam sit nec ipsum posuere non. Nam vel aliquam tristique sollicitudin interdum quam.
                    </p>
                    <div className="flex items-center gap-3 mt-2 sm:mt-4">
                        <a target="_blank" href="https://www.facebook.com" rel="noopener noreferrer">
                            <FaFacebookF className="text-2xl text-[#424551] hover:text-orange-500 transition-colors" />
                        </a>
                        <a target="_blank" href="https://www.behance.com" rel="noopener noreferrer">
                            <FaBehance className="text-2xl text-[#424551] hover:text-orange-500 transition-colors" />
                        </a>
                        <a target="_blank" href="https://x.com" rel="noopener noreferrer">
                            <FaTwitter className="text-2xl text-[#424551] hover:text-orange-500 transition-colors" />
                        </a>
                        <a target="_blank" href="https://www.linkedin.com" rel="noopener noreferrer">
                            <FaLinkedinIn className="text-2xl text-[#424551] hover:text-orange-500 transition-colors" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
