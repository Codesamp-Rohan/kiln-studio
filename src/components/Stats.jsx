import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { stats } from '../data'

export default function Stats() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%' } })
        tl.from('.stat', { y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.1 })
        // Count up from 0 to the value already in the markup.
        tl.from(
          '.stat__num',
          { textContent: 0, duration: 2, ease: 'power2.out', snap: { textContent: 1 }, stagger: 0.1 },
          0,
        )
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="stats section" ref={root}>
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <p className="stat__value">
            <span className="stat__num">{s.value}</span>
            {s.suffix}
          </p>
          <p className="stat__label">{s.label}</p>
        </div>
      ))}
    </section>
  )
}
