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

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <Driving />
        <Navigating />
        <Unlock />
        <Conversion />
        <Testimonial />
        <CtaBanner />
      </main>
    </>
  )
}

export default App
