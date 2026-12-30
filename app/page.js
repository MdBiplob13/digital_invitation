import React from 'react'
import Navbar from './components/Navbar/Navbar'
import HomePage from './pages/home/page'
import Footer from './components/Footer/Footer'

const page = () => {
  return (
    <div>
      <Navbar/>
      <HomePage/>
      <Footer/>
    </div>
  )
}

export default page