import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { QueEs } from '@/components/QueEs'
import { Metodologia } from '@/components/Metodologia'
import { Gallery } from '@/components/Gallery'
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
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
