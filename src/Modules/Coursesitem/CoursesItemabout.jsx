import React from 'react'
import Homecorrect from '../../Components/Homecorrect'
import Button from '../../Components/Button'

export default function CoursesItemabout() {
  return (
    <div className="mb-16 sm:mb-20 md:mb-28 lg:mb-40 xl:mb-48 px-4 sm:px-8 md:px-12 lg:px-20 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 w-full">

      <div className="flex flex-col gap-10 lg:gap-12 lg:col-span-7 order-2 lg:order-1">
        <div>
          <h1 className="text-[#1E212C] font-black text-4xl sm:text-4xl md:text-5xl lg:text-5xl mb-6 lg:mb-10">
            About the course
          </h1>
          <p className="text-[#424551] max-w-[600px] text-base sm:text-lg">
            Bibendum vulputate adipiscing venenatis at est, a eu tincidunt. Leo aenean congue in sagittis, felis maecenas amet varius at. Pellentesque euismod in faucibus at elementum. Tellus maecenas libero est tempus sit cras at malesuada diam. Consequat senectus dictumst non hac dignissim montes, pretium, egestas molestie. Sed magna aliquet ornare nibh vel lectus diam eget pretium. Lorem risus nunc tincidunt tortor, mi nulla pellentesque
          </p>
        </div>

        <div>
          <h1 className="font-bold text-[#1E212C] text-2xl sm:text-3xl mb-5 lg:mb-6">
            You will learn:
          </h1>
          <div className="flex flex-col gap-2 sm:gap-1">
            <Homecorrect yoz="A fermentum in morbi pretium aliquam adipiscing donec tempus." />
            <Homecorrect yoz="Vulputate placerat amet pulvinar lorem nisl." />
            <Homecorrect yoz="Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed." />
            <Homecorrect yoz="Etiam duis lobortis in fames ultrices commodo nibh." />
            <Homecorrect yoz="Fringilla in nec risus congue venenatis pretium posuere nec." />
            <Homecorrect yoz="Cursus eu pretium, vulputate tempus quam massa sed at." />
          </div>
        </div>
      </div>

      <div className="border p-5 sm:p-6 md:p-6 lg:p-8 lg:col-span-5 flex flex-col gap-6 sm:gap-7 justify-between rounded-lg bg-white shadow-sm order-1 lg:order-2">
        <div className="flex flex-col gap-1">
          <p className="text-[#1E212C] text-sm sm:text-base">Dates</p>
          <p className="text-[#FF3F3A] font-bold text-xl sm:text-2xl">Sept 7 – Nov 2</p>
          <p className="text-[#787A80] text-sm sm:text-base">
            Metus turpis sit lorem lacus, in elit tellus lacus.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-[#1E212C] text-sm sm:text-base">Duration</p>
          <p className="text-[#FF3F3A] font-bold text-xl sm:text-2xl">2 months – 8 lessons</p>
          <p className="text-[#787A80] text-sm sm:text-base">
            Rhoncus pellentesque auctor auctor orci vulputate faucibus quis ut.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-[#1E212C] text-sm sm:text-base">Price</p>
          <p className="text-[#FF3F3A] font-bold text-xl sm:text-2xl">$120 per month</p>
          <p className="text-[#787A80] text-sm sm:text-base">
            Nulla sem adipiscing adipiscing felis fringilla. Adipiscing mauris quam ac elit tristique dis.
          </p>
        </div>

        <div className="w-full mt-2 sm:mt-4">
          <button className="hover:cursor-pointer border-2 w-full border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all duration-300 text-white font-medium sm:font-bold flex justify-center items-center px-6 sm:px-8 md:px-10 lg:px-9 py-3 sm:py-3.5 rounded-md bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-sm sm:text-base md:text-lg">
            <a href="courses/" className="w-full text-center">Join the course</a>
          </button>
        </div>
      </div>
    </div>
  )
}
