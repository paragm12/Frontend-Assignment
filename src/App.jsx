import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Expertise from './components/Expertise'
import Driving from './components/Driving'
import Navigating from './components/Navigating'
import Unlock from './components/Unlock'
import Conversion from './components/Conversion'
import Testimonial from './components/Testimonial'
import CtaBanner from './components/CtaBanner'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Unlock />
        <Services />
        <Navigating />
        <Driving />
        <Expertise />
        <Conversion />
        <Testimonial />
        <CtaBanner />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default App
