import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Expertise from './components/Expertise'
import Driving from './components/Driving'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <Driving />
      </main>
    </>
  )
}

export default App
