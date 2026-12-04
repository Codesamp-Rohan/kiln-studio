import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, scroller, prefersReducedMotion } from '../lib/gsap'

// Smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function useLenis(paused) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    scroller.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      scroller.lenis = null
    }
  }, [])

  // Lock scrolling while the preloader runs.
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', paused)
    if (paused) scroller.lenis?.stop()
    else {
      scroller.lenis?.start()
      ScrollTrigger.refresh()
    }
  }, [paused])
}
