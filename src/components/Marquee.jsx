import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap'

const words = ['Branding', 'Websites', 'Motion', 'Product', 'Strategy', 'Interaction']

// Infinite loop whose speed and direction follow scroll velocity.
export default function Marquee() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const loop = gsap.to('.marquee__track', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
      loop.totalTime(loop.duration() * 50) // headroom so it can also run in reverse

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 7, Math.abs(self.getVelocity() / 220))
          gsap.fromTo(
            loop,
            { timeScale: boost * self.direction },
            { timeScale: self.direction, duration: 1.2, ease: 'power2.out', overwrite: true },
          )
        },
      })
    },
    { scope: root },
  )

  const row = words.map((w, i) => (
    <span className="marquee__item" key={i}>
      {w} <span className="marquee__star">✺</span>
    </span>
  ))

  return (
    <div className="marquee" ref={root} aria-label={words.join(', ')}>
      <div className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
