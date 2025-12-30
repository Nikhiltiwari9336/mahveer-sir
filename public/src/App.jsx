import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './Componenet/Navbar'
import Hero from './Componenet/Hero'
import Company from './Componenet/Company'
import Service from './Componenet/Service'
import Work from './Componenet/Work'
import Contact from './Componenet/Contact'
import Footer from './Componenet/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Hero />
      <Company />
      <Service />
      <Work />
      <Contact />
      <Footer />



    </div>
  )
}

export default App