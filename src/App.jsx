import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Expertise from './components/Expertise'
import Driving from './components/Driving'
import Navigating from './components/Navigating'
import Unlock from './components/Unlock'
import Conversion from './components/Conversion'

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
      </main>
    </>
  )
}

export default App
