import React from 'react'
import Titlecenter from '../../Components/Titlecenter'
import { CoursesData } from '../../data/Coursesdata'
import { Link } from 'react-router-dom'

export default function Royhat() {
    return (
        <div>
            <div className='mb-16'>
                <Titlecenter title="Enjoy your studying!" yozuv="Our online courses" />
            </div>
            <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {CoursesData.map((course) => (
                        <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                            <div className="relative h-80 bg-gradient-to-br from-yellow-400 to-orange-300">
                                <img src={course.image} alt={course.instructor} className="relative z-10 w-full h-full object-contain object-top" />
                            </div>
                            <div className="p-8 -mt-8 relative z-20 bg-white rounded-b-2xl">
                                <span className="inline-block px-4 py-2 bg-[#FF3F3A] text-white text-sm font-semibold rounded-full mb-4"> {course.category}
                                </span>
                                <h3 className="text-2xl font-bold text-[#1E212C] mb-3 line-clamp-2">
                                    {course.title}
                                </h3>
                                <div className="flex justify-between items-end mb-6">
                                    <div>
                                        <p className="text-[#787A80] text-lg">By {course.instructor}</p>
                                        <p className="text-3xl font-bold text-[#1E212C] mt-1">
                                            ${course.price}
                                        </p>
                                    </div>
                                    <Link to={`/courses/${course.id}`} className="bg-[#FF3F3A] text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-600 transition shadow-md">
                                        View Course
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
