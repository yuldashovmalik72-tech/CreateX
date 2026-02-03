import React from 'react'
import Kirish from '../Modules/Home/Kirish'
import AboutHome from '../Modules/Home/AboutHome'
import Homecourses from '../Modules/Home/Homecourses'
import Homebenefit from '../Modules/Home/Homebenefit'
import Homevent from '../Modules/Home/Homevent'
import HomeCertificate from '../Modules/Home/HomeCertificate'
import Teacherslider from '../Modules/Home/Teacherslider'
import Homeblog from '../Modules/Home/Homeblog'
import Homesubribe from '../Modules/Home/Homesubribe'
import Footer from '../Components/Footer'

export default function Home() {
  return (
    <div>
      <Kirish/>
      <AboutHome/>
      <Homecourses/>
      <Homebenefit/>
      <Homevent/>
      <HomeCertificate/>
      <Teacherslider/>
      <Homeblog/>
      <Homesubribe/>
    </div>
  )
}
