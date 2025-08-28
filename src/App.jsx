import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './Sections/HeroSection'
import AboutUs from './Sections/AboutUs'
import Services from './Sections/Services'
import News from './Sections/News'
import Faqs from './Sections/Faqs'
import ContactUs from './Sections/ContactUs'
import Footer from './Sections/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <div id="hero">
        <HeroSection />
      </div>
      <div id="about">
        <AboutUs />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="news">
        <News />
      </div>
      <div id="faqs">
        <Faqs />
      </div>
      <div id="contact">
        <ContactUs />
      </div>
      <Footer />
    </div>
  )
}

export default App