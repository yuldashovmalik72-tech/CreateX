import React from 'react'
import Title from '../Components/Title'
import Buttonbtn from '../Components/Buttonbtn'
import Button from '../Components/Button'
import Aboutheader from '../Modules/About/Aboutheader'
import Aboutwatch from '../Modules/About/Aboutwatch'
import AboutValues from '../Modules/About/AboutValues'
import Aboutdirections from '../Modules/About/Aboutdirections'
import AboutTutors from '../Modules/About/AboutTutors'
import AboutTesmonial from '../Modules/About/AboutTesmonial'
import Homeblog from '../Modules/Home/Homeblog'
import Homesubribe from '../Modules/Home/Homesubribe'

export default function About() {
  return (
    <div>
      <Aboutheader/>
      <Aboutwatch/>
      <AboutValues/>
      <Aboutdirections/>
      <AboutTutors/>
      <AboutTesmonial/>
      <Homeblog/>
      <Homesubribe/>
    </div>
  )
}
