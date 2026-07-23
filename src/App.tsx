import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { QueEs } from '@/components/QueEs'
import { Metodologia } from '@/components/Metodologia'
import { Gallery } from '@/components/Gallery'
import { Cita } from '@/components/Cita'
import { Contacto } from '@/components/Contacto'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <QueEs />
        <Metodologia />
        <Gallery />
        <Cita />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
