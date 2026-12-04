import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { services } from '../data'

export default function Services() {
  const root = useRef(null)
  const preview = useRef(null)

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.service').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%' } })
          tl.from(row.querySelector('.service__line'), {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 1.1,
            ease: 'expo.out',
          }).from(
            row.querySelectorAll('.service__num, .service__name, .service__desc'),
            { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
            0.1,
          )
        })
      })
      gsap.set(preview.current, { xPercent: -50, yPercent: -50, scale: 0 })
      return () => mm.revert()
    },
    { scope: root },
  )

  // Floating preview follows the pointer over the list.
  const xTo = useRef(null)
  const yTo = useRef(null)

  const onMove = contextSafe((e) => {
    if (!xTo.current) {
      xTo.current = gsap.quickTo(preview.current, 'x', { duration: 0.6, ease: 'power3' })
      yTo.current = gsap.quickTo(preview.current, 'y', { duration: 0.6, ease: 'power3' })
    }
    const r = root.current.querySelector('.services__body').getBoundingClientRect()
    xTo.current(e.clientX - r.left)
    yTo.current(e.clientY - r.top)
  })

  const onEnter = contextSafe((s) => {
    gsap.to(preview.current, { scale: 1, backgroundColor: s.color, duration: 0.5, ease: 'back.out(1.7)' })
    preview.current.querySelector('span').textContent = s.tags.join(' · ')
  })

  const onLeaveList = contextSafe(() => gsap.to(preview.current, { scale: 0, duration: 0.4 }))

  return (
    <section className="services section" id="services" ref={root}>
      <div className="services__head">
        <p className="label">(03) — Services</p>
        <h2 className="section__title">
          What we <em>make</em>
        </h2>
      </div>

      <div className="services__body" onMouseMove={onMove} onMouseLeave={onLeaveList}>
        <ul className="services__list">
          {services.map((s, i) => (
            <li className="service" key={s.name} onMouseEnter={() => onEnter(s)}>
              <span className="service__line" />
              <span className="service__num">0{i + 1}</span>
              <h3 className="service__name">{s.name}</h3>
              <p className="service__desc">{s.desc}</p>
            </li>
          ))}
        </ul>
        <div className="services__preview" ref={preview} aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
