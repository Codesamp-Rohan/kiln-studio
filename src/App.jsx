import { useState } from 'react'
import useLenis from './hooks/useLenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Services from './components/Services'
import Stats from './components/Stats'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [revealed, setRevealed] = useState(false)

  useLenis(loading)

  return (
    <>
      {loading && <Preloader onReveal={() => setRevealed(true)} onComplete={() => setLoading(false)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero play={revealed} />
        <Marquee />
        <About />
        <Work />
        <Services />
        <Stats />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
