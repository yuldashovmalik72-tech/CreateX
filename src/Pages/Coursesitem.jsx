import React from 'react'
import CoursesItemHeader from '../Modules/Coursesitem/CoursesItemHeader'
import CoursesItemabout from '../Modules/Coursesitem/CoursesItemabout'
import Curator from '../Modules/Coursesitem/Curator'
import MainSteps from '../Modules/Coursesitem/MainSteps'
import Discount from '../Modules/Coursesitem/Discount'
import ForWhom from '../Modules/Coursesitem/ForWhom'
import CourseProgram from '../Modules/Coursesitem/CourseProgram'
import CourseItemTesmonial from '../Modules/Coursesitem/CourseItemTesmonial'
import Othercourses from '../Modules/Coursesitem/OtherCourses'

export default function Coursesitem() {
  return (
    <div>
      <CoursesItemHeader/>
      <CoursesItemabout/>
      <Curator/>
      <MainSteps/>
      <Discount/>
      <ForWhom/>
      <CourseProgram/>
      <CourseItemTesmonial/>
      <Othercourses/>
    </div>
  )
}
