import React from 'react'
import Statistics from '../Modules/Blogitem/Statistics'
import NewBlogs from '../Modules/Blog/NewBlogs'
import Homeblog from '../Modules/Home/Homeblog'

export default function Blogitem() {
  return (
    <div>
      <Statistics/>
      <NewBlogs/>
      <Homeblog/>
    </div>
  )
}
