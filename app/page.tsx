import React from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Works from './components/Works'
import Skills from './components/Skills'

const page = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <Skills/>
      <Works/>
      <Contact/>

      
    </div>
  )
}

export default page
