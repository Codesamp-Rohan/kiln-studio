import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

export default function Preloader({ onReveal, onComplete }) {
  const root = useRef(null)
  const num = useRef(null)

  useGSAP(
    () => {
      const fast = prefersReducedMotion()
      const counter = { v: 0 }
      const tl = gsap.timeline({ onComplete })

      tl.to(counter, {
        v: 100,
        duration: fast ? 0.3 : 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          num.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .to('.preloader__bar-fill', { scaleX: 1, duration: fast ? 0.3 : 2.2, ease: 'power2.inOut' }, 0)
        .to('.preloader__meta > *, .preloader__num', {
          yPercent: -120,
          duration: 0.6,
          ease: 'power3.in',
          stagger: 0.05,
        })
        .add(onReveal, '+=0.1')
        .to(
          '.preloader__panel',
          { yPercent: -100, duration: 1.1, ease: 'expo.inOut', stagger: 0.07 },
          '<-0.35',
        )
    },
    { scope: root },
  )

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <div className="preloader__panel" key={i} />
      ))}
      <div className="preloader__content">
        <div className="preloader__meta">
          <span>Kiln Studio</span>
          <span>Warming up</span>
        </div>
        <div className="preloader__num-wrap">
          <span className="preloader__num" ref={num}>
            000
          </span>
        </div>
        <div className="preloader__bar">
          <div className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  )
}
